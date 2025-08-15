import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { useMutation } from '@tanstack/react-query';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';
import {
  ArrowLeft,
  Shield,
  CheckCircle,
  CreditCard,
  MapPin,
  Package,
  Truck,
  Lock,
  AlertCircle,
  Clock
} from 'lucide-react';

interface OrderSummary {
  items: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
    brand?: string;
  }>;
  subtotal: number;
  shipping: number;
  tax: number;
  discount?: number;
  total: number;
}

export default function OrderReviewPage() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  
  // Get order data from session storage
  const [orderData, setOrderData] = useState<{
    cart: any[];
    address: any;
    paymentMethod: any;
    shippingMethod: string;
    orderSummary: OrderSummary;
  } | null>(null);

  useEffect(() => {
    // Load all checkout data from session storage
    const cart = JSON.parse(sessionStorage.getItem('checkoutCart') || '[]');
    const address = JSON.parse(sessionStorage.getItem('selectedAddress') || 'null');
    const paymentMethod = JSON.parse(sessionStorage.getItem('selectedPaymentMethod') || 'null');
    const shippingMethod = sessionStorage.getItem('selectedShippingMethod') || 'standard';

    if (!cart.length || !address || !paymentMethod) {
      toast({
        title: "Incomplete Checkout",
        description: "Please complete all checkout steps.",
        variant: "destructive",
      });
      navigate('/cart');
      return;
    }

    // Calculate order summary
    const subtotal = cart.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0);
    const shippingCost = shippingMethod === 'standard' && subtotal > 50 ? 0 : 
                        shippingMethod === 'express' ? 19.99 : 
                        shippingMethod === 'overnight' ? 29.99 : 9.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shippingCost + tax;

    const orderSummary: OrderSummary = {
      items: cart,
      subtotal,
      shipping: shippingCost,
      tax,
      total
    };

    setOrderData({
      cart,
      address,
      paymentMethod,
      shippingMethod,
      orderSummary
    });
  }, [navigate, toast]);

  // Create order mutation
  const createOrderMutation = useMutation({
    mutationFn: async (finalOrderData: any) => {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(finalOrderData)
      });
      if (!response.ok) {
        throw new Error('Failed to create order');
      }
      return response.json();
    },
    onSuccess: (data: any) => {
      // Clear checkout session data
      sessionStorage.removeItem('checkoutCart');
      sessionStorage.removeItem('selectedAddress');
      sessionStorage.removeItem('selectedPaymentMethod');
      sessionStorage.removeItem('selectedShippingMethod');
      
      navigate(`/order/confirmation/${data.orderId}`);
    },
    onError: (error) => {
      toast({
        title: "Order Failed",
        description: "Failed to place your order. Please try again.",
        variant: "destructive",
      });
      setIsProcessing(false);
    }
  });

  const handlePlaceOrder = async () => {
    if (!agreeToTerms) {
      toast({
        title: "Terms Agreement Required",
        description: "Please agree to the terms and conditions to continue.",
        variant: "destructive",
      });
      return;
    }

    if (!orderData) {
      toast({
        title: "Order Data Missing",
        description: "Please restart the checkout process.",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);

    const finalOrderData = {
      items: orderData.cart.map((item: any) => ({
        productId: item.productId || item.id,
        quantity: item.quantity,
        price: item.price,
        name: item.name
      })),
      customer: {
        email: orderData.address.email || 'guest@example.com'
      },
      shipping: {
        address: orderData.address,
        method: orderData.shippingMethod,
        cost: orderData.orderSummary.shipping
      },
      payment: {
        method: orderData.paymentMethod.type,
        last4: orderData.paymentMethod.last4
      },
      totals: {
        subtotal: orderData.orderSummary.subtotal,
        shipping: orderData.orderSummary.shipping,
        tax: orderData.orderSummary.tax,
        total: orderData.orderSummary.total
      },
      metadata: {
        source: 'web_checkout',
        platform: 'aveenix',
        timestamp: new Date().toISOString()
      }
    };

    createOrderMutation.mutate(finalOrderData);
  };

  const getShippingMethodName = (method: string) => {
    switch (method) {
      case 'standard': return 'Standard Shipping (5-7 business days)';
      case 'express': return 'Express Shipping (2-3 business days)';
      case 'overnight': return 'Overnight Shipping (1 business day)';
      default: return 'Standard Shipping';
    }
  };

  if (!orderData) {
    return (
      <MainEcommerceLayout>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading order details...</p>
          </div>
        </div>
      </MainEcommerceLayout>
    );
  }

  return (
    <MainEcommerceLayout>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-6xl mx-auto px-4">
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <Button variant="outline" size="sm" onClick={() => navigate('/checkout/payment')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Review Your Order</h1>
            <Badge className="bg-blue-100 text-blue-800">Final Step</Badge>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Order Details */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Order Items */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="w-5 h-5" />
                    Order Items ({orderData.cart.length} {orderData.cart.length === 1 ? 'item' : 'items'})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {orderData.cart.map((item: any, index: number) => (
                      <div key={index} className="flex gap-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium text-sm line-clamp-2">{item.name}</h4>
                          {item.brand && <p className="text-xs text-gray-500">{item.brand}</p>}
                          <div className="flex justify-between items-center mt-2">
                            <span className="text-sm">Qty: {item.quantity}</span>
                            <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Shipping Address */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Shipping Address
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <p className="font-medium">{orderData.address.fullName}</p>
                    {orderData.address.company && <p>{orderData.address.company}</p>}
                    <p>{orderData.address.address}</p>
                    <p>{orderData.address.city}, {orderData.address.state} {orderData.address.zipCode}</p>
                    {orderData.address.phone && <p>Phone: {orderData.address.phone}</p>}
                  </div>
                </CardContent>
              </Card>

              {/* Shipping Method */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Truck className="w-5 h-5" />
                    Shipping Method
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium">{getShippingMethodName(orderData.shippingMethod)}</p>
                        <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                          <Clock className="w-3 h-3" />
                          <span>Estimated delivery: 
                            {orderData.shippingMethod === 'overnight' ? ' Tomorrow' :
                             orderData.shippingMethod === 'express' ? ' 2-3 days' : ' 5-7 days'}
                          </span>
                        </div>
                      </div>
                      <span className="font-semibold">
                        {orderData.orderSummary.shipping > 0 
                          ? `$${orderData.orderSummary.shipping.toFixed(2)}` 
                          : 'FREE'
                        }
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Payment Method
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="flex items-center gap-3">
                      {orderData.paymentMethod.type === 'card' ? (
                        <CreditCard className="w-5 h-5" />
                      ) : (
                        <span className="text-xl">
                          {orderData.paymentMethod.type === 'paypal' ? '💳' : 
                           orderData.paymentMethod.type === 'apple' ? '🍎' : '🌐'}
                        </span>
                      )}
                      <div>
                        <p className="font-medium">
                          {orderData.paymentMethod.type === 'card' 
                            ? `${orderData.paymentMethod.brand} •••• ${orderData.paymentMethod.last4}`
                            : orderData.paymentMethod.type === 'paypal' ? 'PayPal' :
                              orderData.paymentMethod.type === 'apple' ? 'Apple Pay' : 'Google Pay'
                          }
                        </p>
                        {orderData.paymentMethod.type === 'card' && (
                          <p className="text-sm text-gray-500">
                            Expires {String(orderData.paymentMethod.expiryMonth).padStart(2, '0')}/{orderData.paymentMethod.expiryYear}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Terms and Conditions */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="terms"
                      checked={agreeToTerms}
                      onCheckedChange={(checked) => setAgreeToTerms(!!checked)}
                    />
                    <div className="grid gap-1.5 leading-none">
                      <Label
                        htmlFor="terms"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        I agree to the terms and conditions
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        By placing this order, you agree to our{' '}
                        <a href="/terms" className="text-yellow-600 hover:underline">Terms of Service</a>,{' '}
                        <a href="/privacy" className="text-yellow-600 hover:underline">Privacy Policy</a>, and{' '}
                        <a href="/returns" className="text-yellow-600 hover:underline">Return Policy</a>.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-4">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Order totals */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Subtotal</span>
                      <span>${orderData.orderSummary.subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Shipping</span>
                      <span>
                        {orderData.orderSummary.shipping > 0 
                          ? `$${orderData.orderSummary.shipping.toFixed(2)}` 
                          : 'FREE'
                        }
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Tax</span>
                      <span>${orderData.orderSummary.tax.toFixed(2)}</span>
                    </div>
                    {orderData.orderSummary.discount && (
                      <div className="flex justify-between text-sm text-green-600">
                        <span>Discount</span>
                        <span>-${orderData.orderSummary.discount.toFixed(2)}</span>
                      </div>
                    )}
                    <Separator />
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span>${orderData.orderSummary.total.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Security badges */}
                  <div className="space-y-2">
                    <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                      <div className="flex items-center gap-2 text-green-700 dark:text-green-300">
                        <Shield className="w-4 h-4" />
                        <span className="text-xs font-medium">Secure SSL Checkout</span>
                      </div>
                    </div>
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                      <div className="flex items-center gap-2 text-blue-700 dark:text-blue-300">
                        <Lock className="w-4 h-4" />
                        <span className="text-xs font-medium">Payment Protected</span>
                      </div>
                    </div>
                  </div>

                  {/* Place Order Button */}
                  <Button 
                    onClick={handlePlaceOrder}
                    disabled={!agreeToTerms || isProcessing || createOrderMutation.isPending}
                    className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-3"
                  >
                    {isProcessing || createOrderMutation.isPending ? (
                      <div className="flex items-center gap-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-black"></div>
                        Processing Order...
                      </div>
                    ) : (
                      `Place Order - $${orderData.orderSummary.total.toFixed(2)}`
                    )}
                  </Button>

                  {/* Security notice */}
                  <p className="text-xs text-gray-500 text-center">
                    Your order will be processed securely and you'll receive an email confirmation shortly.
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