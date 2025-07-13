import { useState } from "react";
import { useLocation, Link } from "wouter";
import { Plus, Minus, Trash2, ShoppingCart, Heart, Gift, Truck, Calculator, Tag, ArrowRight, Home, ChevronRight, Clock, CheckCircle, AlertCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import MainEcommerceLayout from "@/components/layout/MainEcommerceLayout";

const mockCart = [
  {
    id: "1",
    name: "Apple Watch Series 9",
    price: 399.99,
    originalPrice: 449.99,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&h=500&fit=crop",
    brand: "Apple",
    color: "Midnight",
    size: "45mm",
    inStock: true,
    stockCount: 15,
    estimatedDelivery: "2-3 business days",
    weight: 0.4,
    type: "internal"
  },
  {
    id: "2",
    name: "Sony WH-1000XM4 Wireless Headphones",
    price: 149.99,
    originalPrice: 199.99,
    quantity: 2,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop",
    brand: "Sony",
    color: "Black",
    inStock: true,
    stockCount: 8,
    estimatedDelivery: "1-2 business days",
    weight: 0.3,
    type: "internal"
  },
  {
    id: "3",
    name: "iPad Pro 12.9-inch",
    price: 899.99,
    originalPrice: 999.99,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&h=500&fit=crop",
    brand: "Apple",
    color: "Space Gray",
    size: "256GB",
    inStock: true,
    stockCount: 3,
    estimatedDelivery: "3-4 business days",
    weight: 0.7,
    type: "internal"
  }
];

const promoCodes = [
  { code: "SAVE20", discount: 0.20, description: "20% off your order" },
  { code: "FIRST10", discount: 0.10, description: "10% off for first-time buyers" },
  { code: "WELCOME15", discount: 0.15, description: "15% off welcome offer" },
  { code: "FREESHIP", discount: 0, description: "Free shipping on any order", freeShipping: true }
];

const shippingOptions = [
  { id: "standard", name: "Standard Shipping", price: 9.99, time: "5-7 business days", description: "Free on orders over $50" },
  { id: "express", name: "Express Shipping", price: 19.99, time: "2-3 business days", description: "Faster delivery" },
  { id: "overnight", name: "Overnight Shipping", price: 29.99, time: "1 business day", description: "Next day delivery" }
];

function CartContent() {
  const [cart, setCart] = useState(mockCart);
  const [, navigate] = useLocation();
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [selectedShipping, setSelectedShipping] = useState("standard");
  const [showShippingCalc, setShowShippingCalc] = useState(false);
  const [savedItems, setSavedItems] = useState([]);
  const { toast } = useToast();

  const updateQuantity = (id: string, delta: number) => {
    setCart(cart.map(item =>
      item.id === id
        ? { ...item, quantity: Math.max(1, item.quantity + delta) }
        : item
    ));
  };

  const removeItem = (id: string) => {
    setCart(cart.filter(item => item.id !== id));
    toast({
      title: "Item removed",
      description: "Item has been removed from your cart",
    });
  };

  const saveForLater = (id: string) => {
    const item = cart.find(item => item.id === id);
    if (item) {
      setSavedItems([...savedItems, item]);
      setCart(cart.filter(item => item.id !== id));
      toast({
        title: "Item saved",
        description: "Item has been saved for later",
      });
    }
  };

  const moveToCart = (id: string) => {
    const item = savedItems.find(item => item.id === id);
    if (item) {
      setCart([...cart, item]);
      setSavedItems(savedItems.filter(item => item.id !== id));
      toast({
        title: "Item moved to cart",
        description: "Item has been moved back to your cart",
      });
    }
  };

  const applyPromoCode = () => {
    const promo = promoCodes.find(p => p.code === promoCode.toUpperCase());
    if (promo) {
      setAppliedPromo(promo);
      setPromoCode("");
      toast({
        title: "Promo code applied!",
        description: promo.description,
      });
    } else {
      toast({
        title: "Invalid promo code",
        description: "Please check your promo code and try again",
        variant: "destructive",
      });
    }
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
    toast({
      title: "Promo code removed",
      description: "Promo code has been removed from your order",
    });
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const totalSavings = cart.reduce((acc, item) => 
    acc + (item.originalPrice ? (item.originalPrice - item.price) * item.quantity : 0), 0
  );
  const promoDiscount = appliedPromo ? subtotal * appliedPromo.discount : 0;
  const selectedShippingOption = shippingOptions.find(opt => opt.id === selectedShipping);
  const shippingCost = appliedPromo?.freeShipping || (subtotal > 50 && selectedShipping === "standard") ? 0 : selectedShippingOption?.price || 0;
  const tax = (subtotal - promoDiscount) * 0.08; // 8% tax
  const total = subtotal - promoDiscount + shippingCost + tax;
  const totalWeight = cart.reduce((acc, item) => acc + item.weight * item.quantity, 0);

  if (cart.length === 0 && savedItems.length === 0) {
    return (
      <div className="max-w-5xl mx-auto p-4 text-center py-16">
        <div className="mb-8">
          <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Your Cart is Empty</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">Discover amazing products and start shopping!</p>
          <Button 
            onClick={() => navigate("/")}
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-3"
          >
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-full md:max-w-[1500px] mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-6">
        <Link href="/" className="hover:text-yellow-500 flex items-center">
          <Home className="w-4 h-4 mr-1" />
          Home
        </Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900 dark:text-white font-medium">Shopping Cart</span>
      </nav>

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Shopping Cart ({cart.length} {cart.length === 1 ? 'item' : 'items'})
        </h1>
        {totalSavings > 0 && (
          <Badge className="bg-green-100 text-green-800 px-3 py-1">
            You're saving ${totalSavings.toFixed(2)}!
          </Badge>
        )}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map(item => (
            <Card key={item.id} className="overflow-hidden bg-white dark:bg-gray-800 rounded-lg shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Link href={`/product/${item.id}`} className="flex-shrink-0">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-24 h-24 object-cover rounded-lg hover:opacity-80 transition-opacity" 
                    />
                  </Link>
                  
                  <div className="flex-1 min-w-0">
                    <Link href={`/product/${item.id}`} className="block hover:text-yellow-600 transition-colors">
                      <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-1">{item.name}</h3>
                    </Link>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{item.brand}</p>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                      {item.color && <span>Color: {item.color}</span>}
                      {item.size && <span>Size: {item.size}</span>}
                    </div>
                    
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-lg font-bold text-gray-900 dark:text-white">
                        ${item.price.toFixed(2)}
                      </span>
                      {item.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">
                          ${item.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2 mb-3">
                      {item.inStock ? (
                        <Badge className="bg-green-100 text-green-800">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          In Stock ({item.stockCount} available)
                        </Badge>
                      ) : (
                        <Badge className="bg-red-100 text-red-800">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          Out of Stock
                        </Badge>
                      )}
                      <span className="text-sm text-gray-600 dark:text-gray-400 flex items-center">
                        <Truck className="w-3 h-3 mr-1" />
                        {item.estimatedDelivery}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(item.id, -1)}
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="w-12 text-center font-medium">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => saveForLater(item.id)}
                          className="text-gray-600 hover:text-gray-900"
                        >
                          <Heart className="w-4 h-4 mr-1" />
                          Save for Later
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeItem(item.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4 mr-1" />
                          Remove
                        </Button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900 dark:text-white">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    {item.originalPrice && (
                      <p className="text-sm text-green-600">
                        Save ${((item.originalPrice - item.price) * item.quantity).toFixed(2)}
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {/* Saved for Later */}
          {savedItems.length > 0 && (
            <Card className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Heart className="w-5 h-5 mr-2" />
                  Saved for Later ({savedItems.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {savedItems.map(item => (
                    <div key={item.id} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                      <div className="flex-1">
                        <h4 className="font-semibold">{item.name}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">${item.price.toFixed(2)}</p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => moveToCart(item.id)}
                      >
                        Move to Cart
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-4 space-y-6">
            {/* Promo Code */}
            <Card className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Tag className="w-5 h-5 mr-2" />
                  Promo Code
                </CardTitle>
              </CardHeader>
              <CardContent>
                {appliedPromo ? (
                  <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div>
                      <p className="font-semibold text-green-800 dark:text-green-300">{appliedPromo.code}</p>
                      <p className="text-sm text-green-600 dark:text-green-400">{appliedPromo.description}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={removePromoCode}
                      className="text-red-600 hover:text-red-700"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter promo code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1"
                    />
                    <Button onClick={applyPromoCode} disabled={!promoCode.trim()}>
                      Apply
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Shipping Calculator */}
            <Card className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Calculator className="w-5 h-5 mr-2" />
                    Shipping
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowShippingCalc(!showShippingCalc)}
                  >
                    {showShippingCalc ? 'Hide' : 'Calculate'}
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {showShippingCalc && (
                  <div className="space-y-3">
                    {shippingOptions.map(option => (
                      <div key={option.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            id={option.id}
                            name="shipping"
                            value={option.id}
                            checked={selectedShipping === option.id}
                            onChange={(e) => setSelectedShipping(e.target.value)}
                            className="w-4 h-4 text-yellow-600"
                          />
                          <label htmlFor={option.id} className="flex-1 cursor-pointer">
                            <div className="font-medium">{option.name}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">{option.time}</div>
                            <div className="text-xs text-gray-500">{option.description}</div>
                          </label>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">
                            {(appliedPromo?.freeShipping || (subtotal > 50 && option.id === "standard")) ? 'FREE' : `$${option.price.toFixed(2)}`}
                          </div>
                        </div>
                      </div>
                    ))}
                    <div className="text-sm text-gray-600 dark:text-gray-400 pt-2">
                      Total weight: {totalWeight.toFixed(1)} lbs
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Order Summary */}
            <Card className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Subtotal ({cart.length} items):</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  
                  {totalSavings > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Savings:</span>
                      <span>-${totalSavings.toFixed(2)}</span>
                    </div>
                  )}
                  
                  {appliedPromo && (
                    <div className="flex justify-between text-green-600">
                      <span>Promo ({appliedPromo.code}):</span>
                      <span>-${promoDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  
                  <div className="flex justify-between">
                    <span>Shipping:</span>
                    <span>{shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>Tax:</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
                
                <div className="mt-6 space-y-3">
                  <Button 
                    onClick={() => navigate("/checkout")}
                    className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-3"
                  >
                    Proceed to Checkout
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                  
                  <Button 
                    variant="outline"
                    onClick={() => navigate("/")}
                    className="w-full"
                  >
                    Continue Shopping
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CartPage() {
  return (
    <MainEcommerceLayout>
      <CartContent />
    </MainEcommerceLayout>
  );
}