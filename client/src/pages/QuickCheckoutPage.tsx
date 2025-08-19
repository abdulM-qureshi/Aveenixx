import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { useQuery, useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';
import {
  ArrowLeft,
  Shield,
  Truck,
  CreditCard,
  MapPin,
  Clock,
  CheckCircle,
  AlertCircle,
  Trash2
} from 'lucide-react';

interface QuickCheckoutFormData {
  email: string;
  shippingAddress: {
    fullName: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    phone: string;
  };
  billingAddress: {
    fullName: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    phone: string;
  };
  shippingMethod: string;
  paymentMethod: string;
  saveAddress: boolean;
  sameAsBilling: boolean;
}

// Shipping options would typically be fetched from API in a real application
const shippingOptions = [
  { id: "standard", name: "Standard Shipping", price: 9.99, time: "5-7 business days", description: "Free on orders over $50" },
  { id: "express", name: "Express Shipping", price: 19.99, time: "2-3 business days", description: "Faster delivery" },
  { id: "overnight", name: "Overnight Shipping", price: 29.99, time: "1 business day", description: "Next day delivery" }
];

// Payment methods would typically be fetched from API based on merchant configuration
const paymentMethods = [
  { id: "card", name: "Credit/Debit Card", icon: CreditCard, description: "Visa, Mastercard, American Express" },
  { id: "paypal", name: "PayPal", icon: CreditCard, description: "Pay with your PayPal account" },
  { id: "apple", name: "Apple Pay", icon: CreditCard, description: "Touch ID or Face ID" },
  { id: "google", name: "Google Pay", icon: CreditCard, description: "Pay with Google" }
];

export default function QuickCheckoutPage() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const { cartItems, updateQuantity: updateCartQuantity, removeFromCart } = useCart();

  // Get product and quantity from session storage (set by Buy Now Modal)
  const [productData, setProductData] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [useFullCart, setUseFullCart] = useState(false);

  useEffect(() => {
    // Check if there are existing cart items
    if (cartItems.length > 0) {
      setUseFullCart(true);
      return;
    }

    // Get buy now product data from session storage
    const buyNowProduct = JSON.parse(sessionStorage.getItem('buyNowProduct') || 'null');
    if (buyNowProduct) {
      setProductData(buyNowProduct);
      setQuantity(buyNowProduct.quantity || 1);
      setUseFullCart(false);
    } else {
      // Redirect back to home if no product data and no cart items
      navigate('/');
    }
  }, [navigate, cartItems]);

  const [formData, setFormData] = useState<QuickCheckoutFormData>({
    email: '',
    shippingAddress: {
      fullName: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      phone: ''
    },
    billingAddress: {
      fullName: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      phone: ''
    },
    shippingMethod: 'standard',
    paymentMethod: 'card',
    saveAddress: false,
    sameAsBilling: true
  });

  // Use product data from session storage instead of API call
  const product = productData;
  const productLoading = !useFullCart && !productData;

  const createOrderMutation = useMutation({
    mutationFn: async (orderData: any) => {
      const response = await apiRequest('POST', '/api/orders', orderData);
      return await response.json();
    },
    onSuccess: (data) => {
      setIsProcessing(false);
      navigate(`/order/confirmation/${data.orderId}`);
    },
    onError: (error: any) => {
      console.error('Order submission error:', error);
      toast({
        title: "Order Error",
        description: error?.message || "Failed to create order. Please try again.",
        variant: "destructive",
      });
      setIsProcessing(false);
    }
  });

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const updateShippingAddress = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      shippingAddress: {
        ...prev.shippingAddress,
        [field]: value
      }
    }));
    
    // Auto-sync billing address if same as shipping
    if (formData.sameAsBilling) {
      setFormData(prev => ({
        ...prev,
        billingAddress: {
          ...prev.shippingAddress,
          [field]: value
        }
      }));
    }
  };

  const handleSameAsBilling = (checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      sameAsBilling: checked,
      billingAddress: checked ? prev.shippingAddress : prev.billingAddress
    }));
  };

  const handleSubmit = async () => {
    // Validate required fields
    if (!formData.email || !formData.shippingAddress.fullName || !formData.shippingAddress.address || 
        !formData.shippingAddress.city || !formData.shippingAddress.state || !formData.shippingAddress.zipCode) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);

    const orderData = {
      items: useFullCart 
        ? cartItems.map(item => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price
          }))
        : [{
            productId: product.id,
            quantity: quantity,
            price: product.price
          }],
      shippingAddress: formData.shippingAddress,
      shippingMethod: formData.shippingMethod,
      paymentMethod: formData.paymentMethod,
      pricing: {
        subtotal: calculateSubtotal(),
        shippingCost: calculateShippingCost(),
        tax: calculateTax(),
        total: calculateTotal()
      },
      guestInfo: {
        email: formData.email
      }
    };

    console.log('Submitting order data:', orderData); // Debug log

    createOrderMutation.mutate(orderData);
  };

  const calculateSubtotal = () => {
    if (useFullCart) {
      return cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }
    return product ? product.price * quantity : 0;
  };
  
  const calculateShippingCost = () => {
    const option = shippingOptions.find(opt => opt.id === formData.shippingMethod);
    const subtotal = calculateSubtotal();
    return option && !(option.id === 'standard' && subtotal > 50) ? option.price : 0;
  };
  
  const calculateTax = () => calculateSubtotal() * 0.08;
  const calculateTotal = () => calculateSubtotal() + calculateShippingCost() + calculateTax();

  const updateSingleProductQuantity = (newQuantity: number) => {
    setQuantity(Math.max(1, newQuantity));
  };

  const removeSingleProduct = () => {
    sessionStorage.removeItem('buyNowProduct');
    navigate('/');
  };

  if (productLoading) {
    return (
      <MainEcommerceLayout>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading product details...</p>
          </div>
        </div>
      </MainEcommerceLayout>
    );
  }

  if (!useFullCart && !product) {
    return (
      <MainEcommerceLayout>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
          <div className="text-center">
            <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">Product not found</p>
            <Button onClick={() => navigate('/')} className="mt-4">
              Return Home
            </Button>
          </div>
        </div>
      </MainEcommerceLayout>
    );
  }

  return (
    <MainEcommerceLayout>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-full md:max-w-[1500px] mx-auto px-3 sm:px-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm" onClick={() => navigate(-1)}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Quick Checkout</h1>
              <Badge className="bg-blue-100 text-blue-800">Express Purchase</Badge>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => navigate('/cart')}
                className="text-blue-600 border-blue-600 hover:bg-blue-50"
              >
                Edit Full Cart
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Forms */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Contact Information */}
              <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg rounded-xl">
                <CardHeader className="pb-6">
                  <CardTitle className="flex items-center gap-3 text-lg font-semibold">
                    <MapPin className="w-5 h-5" />
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateFormData('email', e.target.value)}
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Shipping Address */}
              <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg rounded-xl">
                <CardHeader className="pb-6">
                  <CardTitle className="flex items-center gap-3 text-lg font-semibold">
                    <Truck className="w-5 h-5" />
                    Shipping Address
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="fullName">Full Name *</Label>
                      <Input
                        id="fullName"
                        value={formData.shippingAddress.fullName}
                        onChange={(e) => updateShippingAddress('fullName', e.target.value)}
                        placeholder="Enter full name"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        value={formData.shippingAddress.phone}
                        onChange={(e) => updateShippingAddress('phone', e.target.value)}
                        placeholder="Phone number"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="address">Street Address *</Label>
                    <Input
                      id="address"
                      value={formData.shippingAddress.address}
                      onChange={(e) => updateShippingAddress('address', e.target.value)}
                      placeholder="Street address"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="city">City *</Label>
                      <Input
                        id="city"
                        value={formData.shippingAddress.city}
                        onChange={(e) => updateShippingAddress('city', e.target.value)}
                        placeholder="City"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="state">State *</Label>
                      <Input
                        id="state"
                        value={formData.shippingAddress.state}
                        onChange={(e) => updateShippingAddress('state', e.target.value)}
                        placeholder="State"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="zipCode">ZIP Code *</Label>
                      <Input
                        id="zipCode"
                        value={formData.shippingAddress.zipCode}
                        onChange={(e) => updateShippingAddress('zipCode', e.target.value)}
                        placeholder="ZIP code"
                        required
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Shipping Method */}
              <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg rounded-xl">
                <CardHeader className="pb-6">
                  <CardTitle className="flex items-center gap-3 text-lg font-semibold">
                    <Clock className="w-5 h-5" />
                    Shipping Method
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup 
                    value={formData.shippingMethod} 
                    onValueChange={(value) => updateFormData('shippingMethod', value)}
                  >
                    {shippingOptions.map((option) => (
                      <div key={option.id} className="flex items-center space-x-3 p-4 border border-gray-200 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-primary transition-all duration-200">
                        <RadioGroupItem value={option.id} id={option.id} />
                        <div className="flex-1 flex justify-between items-center">
                          <div>
                            <Label htmlFor={option.id} className="font-medium text-base">{option.name}</Label>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{option.time}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-500">{option.description}</p>
                          </div>
                          <div className="text-right">
                            {option.id === 'standard' && calculateSubtotal() > 50 ? (
                              <span className="text-green-600 dark:text-green-400 font-bold text-lg">FREE</span>
                            ) : (
                              <span className="font-semibold text-lg">${option.price.toFixed(2)}</span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </RadioGroup>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg rounded-xl">
                <CardHeader className="pb-6">
                  <CardTitle className="flex items-center gap-3 text-lg font-semibold">
                    <CreditCard className="w-5 h-5" />
                    Payment Method
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <RadioGroup 
                    value={formData.paymentMethod} 
                    onValueChange={(value) => updateFormData('paymentMethod', value)}
                  >
                    {paymentMethods.map((method) => (
                      <div key={method.id} className="flex items-center space-x-3 p-4 border border-gray-200 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-primary transition-all duration-200">
                        <RadioGroupItem value={method.id} id={method.id} />
                        <div className="flex items-center gap-4">
                          {typeof method.icon === 'string' ? (
                            <span className="text-2xl">{method.icon}</span>
                          ) : (
                            <method.icon className="w-6 h-6" />
                          )}
                          <div>
                            <Label htmlFor={method.id} className="font-medium text-base">{method.name}</Label>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{method.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </RadioGroup>

                  {formData.paymentMethod === 'card' && (
                    <div className="space-y-6 p-6 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-600">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                          <Label htmlFor="cardNumber">Card Number</Label>
                          <Input
                            id="cardNumber"
                            placeholder="Card number"
                          />
                        </div>
                        <div>
                          <Label htmlFor="expiry">Expiry Date</Label>
                          <Input
                            id="expiry"
                            placeholder="MM/YY"
                          />
                        </div>
                        <div>
                          <Label htmlFor="cvv">CVV</Label>
                          <Input
                            id="cvv"
                            placeholder="CVV"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-4 bg-white dark:bg-gray-800 border-0 shadow-lg rounded-xl">
                <CardHeader className="pb-6">
                  <CardTitle className="text-lg font-semibold">Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Products */}
                  {useFullCart ? (
                    /* Full Cart Display */
                    cartItems.map((item) => (
                      <div key={item.id} className="flex gap-3 border-b pb-3 last:border-b-0">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="font-medium text-sm line-clamp-2">{item.name}</h3>
                          <p className="text-xs text-gray-500">{item.brand}</p>
                          <div className="flex items-center justify-between mt-1">
                            <p className="text-sm font-semibold">${item.price.toFixed(2)} × {item.quantity}</p>
                            <div className="flex items-center gap-1">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => updateCartQuantity(item.id, Math.max(1, item.quantity - 1))}
                                className="h-6 w-6 p-0"
                              >
                                -
                              </Button>
                              <span className="w-8 text-center text-sm">{item.quantity}</span>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                                className="h-6 w-6 p-0"
                              >
                                +
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => removeFromCart(item.id)}
                                className="h-6 w-6 p-0 text-red-500 hover:bg-red-50"
                              >
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    /* Single Product Display */
                    product && (
                      <div className="flex gap-3">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="font-medium text-sm line-clamp-2">{product.name}</h3>
                          <p className="text-xs text-gray-500">{product.brand}</p>
                          <div className="flex items-center justify-between mt-1">
                            <p className="text-sm font-semibold">${product.price.toFixed(2)} × {quantity}</p>
                            <div className="flex items-center gap-1">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => updateSingleProductQuantity(quantity - 1)}
                                className="h-6 w-6 p-0"
                              >
                                -
                              </Button>
                              <span className="w-8 text-center text-sm">{quantity}</span>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => updateSingleProductQuantity(quantity + 1)}
                                className="h-6 w-6 p-0"
                              >
                                +
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={removeSingleProduct}
                                className="h-6 w-6 p-0 text-red-500 hover:bg-red-50"
                              >
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  )}

                  <Separator />

                  {/* Order totals */}
                  <div className="space-y-4">
                    <div className="flex justify-between text-base">
                      <span className="text-gray-700 dark:text-gray-300">Subtotal</span>
                      <span className="font-semibold">${calculateSubtotal().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-base">
                      <span className="text-gray-700 dark:text-gray-300">Shipping</span>
                      <span className="font-semibold">{calculateShippingCost() > 0 ? `$${calculateShippingCost().toFixed(2)}` : (
                        <span className="text-green-600 dark:text-green-400 font-bold">FREE</span>
                      )}</span>
                    </div>
                    <div className="flex justify-between text-base">
                      <span className="text-gray-700 dark:text-gray-300">Tax</span>
                      <span className="font-semibold">${calculateTax().toFixed(2)}</span>
                    </div>
                    <Separator className="my-4" />
                    <div className="flex justify-between font-bold text-xl text-gray-900 dark:text-white">
                      <span>Total</span>
                      <span className="text-2xl" style={{ color: 'var(--primary-color)' }}>${calculateTotal().toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Security badge */}
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-200 dark:border-blue-700">
                    <div className="flex items-center gap-3 text-blue-700 dark:text-blue-300">
                      <Shield className="w-5 h-5" />
                      <span className="text-sm font-medium">Secure checkout protected by SSL</span>
                    </div>
                  </div>

                  {/* Submit button */}
                  <Button 
                    onClick={handleSubmit}
                    disabled={isProcessing || createOrderMutation.isPending}
                    className="w-full font-semibold h-12 text-base rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
                    style={{ 
                      backgroundColor: 'var(--primary-color)', 
                      color: 'var(--primary-foreground)',
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--primary-color-dark)'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = 'var(--primary-color)'}
                  >
                    {isProcessing || createOrderMutation.isPending ? (
                      'Processing...'
                    ) : (
                      `Complete Purchase - $${calculateTotal().toFixed(2)}`
                    )}
                  </Button>

                  <p className="text-xs text-gray-500 text-center">
                    By placing this order, you agree to our Terms of Service and Privacy Policy
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}