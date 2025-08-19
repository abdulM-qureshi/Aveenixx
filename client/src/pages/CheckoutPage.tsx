import { useState } from "react";
import { useLocation, Link } from "wouter";
import { 
  User, 
  MapPin, 
  CreditCard, 
  Eye, 
  ShoppingCart, 
  Check, 
  ChevronRight, 
  Home, 
  Lock, 
  Truck, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Plus,
  Edit
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import MainEcommerceLayout from "@/components/layout/MainEcommerceLayout";

// Mock data for demonstration
const mockCartItems = [
  {
    id: "1",
    name: "Apple Watch Series 9",
    price: 399.99,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&h=500&fit=crop",
    brand: "Apple",
    color: "Midnight",
    size: "45mm"
  },
  {
    id: "2",
    name: "Sony WH-1000XM4 Wireless Headphones",
    price: 149.99,
    quantity: 2,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop",
    brand: "Sony",
    color: "Black"
  }
];

const shippingOptions = [
  { id: "standard", name: "Standard Shipping", price: 9.99, time: "5-7 business days", description: "Free on orders over $50" },
  { id: "express", name: "Express Shipping", price: 19.99, time: "2-3 business days", description: "Faster delivery" },
  { id: "overnight", name: "Overnight Shipping", price: 29.99, time: "1 business day", description: "Next day delivery" }
];

const paymentMethods = [
  { id: "card", name: "Credit/Debit Card", icon: CreditCard, description: "Visa, Mastercard, American Express" },
  { id: "paypal", name: "PayPal", icon: "💳", description: "Pay with your PayPal account" },
  { id: "apple", name: "Apple Pay", icon: "🍎", description: "Touch ID or Face ID" },
  { id: "google", name: "Google Pay", icon: "🌐", description: "Pay with Google" }
];

function CheckoutContent() {
  const [, navigate] = useLocation();
  const [currentStep, setCurrentStep] = useState(1);
  const [isGuest, setIsGuest] = useState(true);
  const [selectedShipping, setSelectedShipping] = useState("standard");
  const [selectedPayment, setSelectedPayment] = useState("card");
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  // Form states
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [guestForm, setGuestForm] = useState({ email: "", firstName: "", lastName: "" });
  const [shippingForm, setShippingForm] = useState({
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    zipCode: "",
    country: "United States",
    phone: ""
  });
  const [paymentForm, setPaymentForm] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    nameOnCard: "",
    billingAddress: "same"
  });

  const subtotal = mockCartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const selectedShippingOption = shippingOptions.find(opt => opt.id === selectedShipping);
  const shippingCost = subtotal > 50 && selectedShipping === "standard" ? 0 : selectedShippingOption?.price || 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shippingCost + tax;

  const handleStepComplete = (step: number) => {
    if (step < 4) {
      setCurrentStep(step + 1);
    }
  };

  const placeOrderMutation = useMutation({
    mutationFn: async (orderData: any) => {
      return await apiRequest("POST", "/api/orders", orderData);
    },
    onSuccess: (data) => {
      setIsProcessing(false);
      toast({
        title: "Order placed successfully!",
        description: "You will receive a confirmation email shortly.",
      });
      // Redirect to order confirmation page with order ID
      navigate(`/order/confirmation/${data.orderId}`);
    },
    onError: (error) => {
      setIsProcessing(false);
      toast({
        title: "Order failed",
        description: "There was an error processing your order. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    
    // Prepare order data
    const orderData = {
      items: mockCartItems,
      shippingAddress: shippingForm,
      paymentMethod: {
        type: selectedPayment,
        ...paymentForm
      },
      shippingMethod: selectedShipping,
      pricing: {
        subtotal,
        shippingCost,
        tax,
        total
      },
      ...(isGuest ? { guest: guestForm } : {})
    };

    placeOrderMutation.mutate(orderData);
  };

  const steps = [
    { id: 1, title: "Account", icon: User, completed: currentStep > 1 },
    { id: 2, title: "Shipping", icon: MapPin, completed: currentStep > 2 },
    { id: 3, title: "Payment", icon: CreditCard, completed: currentStep > 3 },
    { id: 4, title: "Review", icon: Eye, completed: false }
  ];

  return (
    <div className="max-w-full md:max-w-[1500px] mx-auto px-3 sm:px-4 py-4 sm:py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-4 sm:mb-6">
        <Link href="/" className="hover:text-yellow-500 flex items-center">
          <Home className="w-4 h-4 mr-1" />
          Home
        </Link>
        <ChevronRight className="w-4 h-4" />
        <Link href="/cart" className="hover:text-yellow-500">Cart</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900 dark:text-white font-medium">Checkout</span>
      </nav>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-0">Checkout</h1>
        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
          <Lock className="w-4 h-4 mr-1" />
          Secure Checkout
        </div>
      </div>

      {/* Progress Steps - Mobile Optimized */}
      <div className="mb-6 sm:mb-8">
        <div className="flex items-center justify-between px-1">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center flex-1 min-w-0">
              <div className={`flex items-center justify-center w-6 sm:w-8 h-6 sm:h-8 rounded-full border-2 flex-shrink-0 ${
                currentStep === step.id
                  ? "border-yellow-500 bg-yellow-500 text-white"
                  : step.completed
                  ? "border-green-500 bg-green-500 text-white"
                  : "border-gray-300 bg-white text-gray-400"
              }`}>
                {step.completed ? (
                  <Check className="w-3 h-3 sm:w-4 sm:h-4" />
                ) : (
                  <step.icon className="w-3 h-3 sm:w-4 sm:h-4" />
                )}
              </div>
              <span className={`ml-1 text-xs font-medium truncate ${
                currentStep === step.id
                  ? "text-yellow-600"
                  : step.completed
                  ? "text-green-600"
                  : "text-gray-400"
              }`}>
                {step.title}
              </span>
              {index < steps.length - 1 && (
                <div className={`flex-1 h-0.5 ml-1 mr-1 ${
                  step.completed ? "bg-green-500" : "bg-gray-300"
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-4 sm:space-y-6">
          {/* Step 1: Account */}
          {currentStep === 1 && (
            <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg rounded-xl">
              <CardHeader className="pb-3 sm:pb-6">
                <CardTitle className="flex items-center text-lg font-semibold">
                  <User className="w-5 h-5 mr-3" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 pt-0">
                {/* Guest vs Registered Toggle */}
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
                  <Button
                    variant={isGuest ? "default" : "outline"}
                    onClick={() => setIsGuest(true)}
                    className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-black font-medium"
                  >
                    Checkout as Guest
                  </Button>
                  <Button
                    variant={!isGuest ? "default" : "outline"}
                    onClick={() => setIsGuest(false)}
                    className="flex-1"
                  >
                    Sign In
                  </Button>
                </div>

                {isGuest ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Email Address</label>
                      <Input
                        type="email"
                        placeholder="Enter your email"
                        value={guestForm.email}
                        onChange={(e) => setGuestForm({...guestForm, email: e.target.value})}
                        className="h-11 sm:h-12"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">First Name</label>
                        <Input
                          placeholder="First name"
                          value={guestForm.firstName}
                          onChange={(e) => setGuestForm({...guestForm, firstName: e.target.value})}
                          className="h-11 sm:h-12"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Last Name</label>
                        <Input
                          placeholder="Last name"
                          value={guestForm.lastName}
                          onChange={(e) => setGuestForm({...guestForm, lastName: e.target.value})}
                          className="h-11 sm:h-12"
                        />
                      </div>
                    </div>
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-200 dark:border-blue-700">
                      <p className="text-sm text-blue-800 dark:text-blue-300 flex items-center">
                        <AlertCircle className="w-4 h-4 mr-2" />
                        Create an account to save your information and track orders easily.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Email Address</label>
                      <Input
                        type="email"
                        placeholder="Enter your email"
                        value={loginForm.email}
                        onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
                        className="h-11 sm:h-12"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Password</label>
                      <Input
                        type="password"
                        placeholder="Enter your password"
                        value={loginForm.password}
                        onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                        className="h-11 sm:h-12"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="flex items-center">
                        <input type="checkbox" className="mr-2" />
                        <span className="text-sm text-gray-700 dark:text-gray-300">Remember me</span>
                      </label>
                      <Link href="/forgot-password" className="text-sm text-yellow-600 hover:text-yellow-700">
                        Forgot password?
                      </Link>
                    </div>
                  </div>
                )}

                <Button
                  onClick={() => handleStepComplete(1)}
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-medium h-11 sm:h-12"
                >
                  Continue to Shipping
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Shipping */}
          {currentStep === 2 && (
            <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg rounded-xl">
              <CardHeader className="pb-6">
                <CardTitle className="flex items-center text-lg font-semibold">
                  <MapPin className="w-5 h-5 mr-3" />
                  Shipping Address
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 pt-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">First Name</label>
                    <Input
                      placeholder="First name"
                      value={shippingForm.firstName}
                      onChange={(e) => setShippingForm({...shippingForm, firstName: e.target.value})}
                      className="h-11 sm:h-12"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Last Name</label>
                    <Input
                      placeholder="Last name"
                      value={shippingForm.lastName}
                      onChange={(e) => setShippingForm({...shippingForm, lastName: e.target.value})}
                      className="h-11 sm:h-12"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Address</label>
                  <Input
                    placeholder="Street address"
                    value={shippingForm.address}
                    onChange={(e) => setShippingForm({...shippingForm, address: e.target.value})}
                    className="h-11 sm:h-12"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Apartment, suite, etc. (optional)</label>
                  <Input
                    placeholder="Apartment, suite, etc."
                    value={shippingForm.apartment}
                    onChange={(e) => setShippingForm({...shippingForm, apartment: e.target.value})}
                    className="h-11 sm:h-12"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">City</label>
                    <Input
                      placeholder="City"
                      value={shippingForm.city}
                      onChange={(e) => setShippingForm({...shippingForm, city: e.target.value})}
                      className="h-11 sm:h-12"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">State</label>
                    <Input
                      placeholder="State"
                      value={shippingForm.state}
                      onChange={(e) => setShippingForm({...shippingForm, state: e.target.value})}
                      className="h-11 sm:h-12"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">ZIP Code</label>
                    <Input
                      placeholder="ZIP code"
                      value={shippingForm.zipCode}
                      onChange={(e) => setShippingForm({...shippingForm, zipCode: e.target.value})}
                      className="h-11 sm:h-12"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Phone Number</label>
                    <Input
                      placeholder="Phone number"
                      value={shippingForm.phone}
                      onChange={(e) => setShippingForm({...shippingForm, phone: e.target.value})}
                      className="h-11 sm:h-12"
                    />
                  </div>
                </div>

                {/* Shipping Options */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-200 dark:border-gray-600">
                    <Truck className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Shipping Method</h3>
                  </div>
                  {shippingOptions.map(option => (
                    <div key={option.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-primary transition-all duration-200 cursor-pointer">
                      <div className="flex items-center gap-2 sm:gap-3 flex-1">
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
                          <div className="font-medium text-sm sm:text-base text-gray-900 dark:text-white">{option.name}</div>
                          <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{option.time}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">{option.description}</div>
                        </label>
                      </div>
                      <div className="text-right ml-2">
                        <div className="font-medium text-sm sm:text-base text-gray-900 dark:text-white">
                          {(subtotal > 50 && option.id === "standard") ? 'FREE' : `$${option.price.toFixed(2)}`}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3 sm:gap-4 pt-2">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentStep(1)}
                    className="flex-1 h-11 sm:h-12 text-sm sm:text-base border-gray-300 hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-800"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={() => handleStepComplete(2)}
                    className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-black font-medium h-11 sm:h-12 text-sm sm:text-base"
                  >
                    Continue to Payment
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Payment */}
          {currentStep === 3 && (
            <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg rounded-xl">
              <CardHeader className="pb-6">
                <CardTitle className="flex items-center text-lg font-semibold">
                  <CreditCard className="w-5 h-5 mr-3" />
                  Payment Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 pt-0">
                {/* Payment Methods */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Payment Method</h3>
                  {paymentMethods.map(method => (
                    <div key={method.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-primary transition-all duration-200 cursor-pointer">
                      <div className="flex items-center gap-2 sm:gap-3 flex-1">
                        <input
                          type="radio"
                          id={method.id}
                          name="payment"
                          value={method.id}
                          checked={selectedPayment === method.id}
                          onChange={(e) => setSelectedPayment(e.target.value)}
                          className="w-4 h-4 text-yellow-600"
                        />
                        <label htmlFor={method.id} className="flex-1 cursor-pointer">
                          <div className="font-medium flex items-center text-sm sm:text-base text-gray-900 dark:text-white">
                            {typeof method.icon === 'string' ? (
                              <span className="text-base sm:text-lg mr-2">{method.icon}</span>
                            ) : (
                              <method.icon className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                            )}
                            {method.name}
                          </div>
                          <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{method.description}</div>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Credit Card Form */}
                {selectedPayment === 'card' && (
                  <div className="space-y-4 sm:space-y-6">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Card Number</label>
                      <Input
                        placeholder="1234 5678 9012 3456"
                        value={paymentForm.cardNumber}
                        onChange={(e) => setPaymentForm({...paymentForm, cardNumber: e.target.value})}
                        className="h-11 sm:h-12"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Expiry Date</label>
                        <Input
                          placeholder="MM/YY"
                          value={paymentForm.expiryDate}
                          onChange={(e) => setPaymentForm({...paymentForm, expiryDate: e.target.value})}
                          className="h-11 sm:h-12"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">CVV</label>
                        <Input
                          placeholder="123"
                          value={paymentForm.cvv}
                          onChange={(e) => setPaymentForm({...paymentForm, cvv: e.target.value})}
                          className="h-11 sm:h-12"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Name on Card</label>
                      <Input
                        placeholder="Full name as shown on card"
                        value={paymentForm.nameOnCard}
                        onChange={(e) => setPaymentForm({...paymentForm, nameOnCard: e.target.value})}
                        className="h-11 sm:h-12"
                      />
                    </div>
                  </div>
                )}

                <div className="flex gap-3 sm:gap-4 pt-2">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentStep(2)}
                    className="flex-1 h-11 sm:h-12 text-sm sm:text-base border-gray-300 hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-800"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={() => handleStepComplete(3)}
                    className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-black font-medium h-11 sm:h-12 text-sm sm:text-base"
                  >
                    Review Order
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 4: Review */}
          {currentStep === 4 && (
            <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg rounded-xl">
              <CardHeader className="pb-6">
                <CardTitle className="flex items-center text-lg font-semibold">
                  <Eye className="w-5 h-5 mr-3" />
                  Review Your Order
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 pt-0">
                {/* Order Summary */}
                <div className="space-y-3 sm:space-y-4">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Order Items</h3>
                  {mockCartItems.map(item => (
                    <div key={item.id} className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <img src={item.image} alt={item.name} className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white line-clamp-1">{item.name}</h4>
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{item.brand}</p>
                        <div className="flex gap-2 sm:gap-4 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                          {item.color && <span>Color: {item.color}</span>}
                          {item.size && <span>Size: {item.size}</span>}
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="font-medium text-sm sm:text-base text-gray-900 dark:text-white">${item.price.toFixed(2)} × {item.quantity}</p>
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Shipping & Payment Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold mb-2 sm:mb-3 text-gray-900 dark:text-white">Shipping Address</h3>
                    <div className="p-3 sm:p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <p className="font-medium text-sm sm:text-base text-gray-900 dark:text-white">{shippingForm.firstName} {shippingForm.lastName}</p>
                      <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300">{shippingForm.address}</p>
                      {shippingForm.apartment && <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300">{shippingForm.apartment}</p>}
                      <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300">{shippingForm.city}, {shippingForm.state} {shippingForm.zipCode}</p>
                      <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300">{shippingForm.phone}</p>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold mb-2 sm:mb-3 text-gray-900 dark:text-white">Payment Method</h3>
                    <div className="p-3 sm:p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <p className="font-medium text-sm sm:text-base text-gray-900 dark:text-white">{paymentMethods.find(m => m.id === selectedPayment)?.name}</p>
                      {selectedPayment === 'card' && (
                        <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300">**** **** **** {paymentForm.cardNumber.slice(-4)}</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 sm:gap-4 pt-2">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentStep(3)}
                    className="flex-1 h-11 sm:h-12 text-sm sm:text-base border-gray-300 hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-800"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={handlePlaceOrder}
                    disabled={isProcessing}
                    className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-black font-medium h-11 sm:h-12 text-sm sm:text-base"
                  >
                    {isProcessing ? (
                      <>
                        <div className="animate-spin rounded-full h-3 w-3 sm:h-4 sm:w-4 border-b-2 border-white mr-2"></div>
                        <span className="hidden sm:inline">Processing...</span>
                        <span className="sm:hidden">Processing</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                        <span className="hidden sm:inline">Place Order</span>
                        <span className="sm:hidden">Place Order</span>
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-4">
            <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg rounded-xl">
              <CardHeader className="pb-6">
                <CardTitle className="text-lg font-semibold">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-4">
                  <div className="flex justify-between text-base">
                    <span className="text-gray-700 dark:text-gray-300">Subtotal ({mockCartItems.length} items):</span>
                    <span className="font-semibold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-base">
                    <span className="text-gray-700 dark:text-gray-300">Shipping:</span>
                    <span className="font-semibold">{shippingCost === 0 ? (
                      <span className="text-green-600 dark:text-green-400 font-bold">FREE</span>
                    ) : (
                      `$${shippingCost.toFixed(2)}`
                    )}</span>
                  </div>
                  <div className="flex justify-between text-base">
                    <span className="text-gray-700 dark:text-gray-300">Tax:</span>
                    <span className="font-semibold">${tax.toFixed(2)}</span>
                  </div>
                  <Separator className="my-4" />
                  <div className="flex justify-between font-bold text-xl text-gray-900 dark:text-white">
                    <span>Total:</span>
                    <span className="text-2xl text-primary">${total.toFixed(2)}</span>
                  </div>
                </div>

                {subtotal > 50 && selectedShipping === "standard" && (
                  <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-700">
                    <p className="text-sm text-green-800 dark:text-green-300 flex items-center font-medium">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      You qualify for free shipping!
                    </p>
                  </div>
                )}

                <div className="mt-6 space-y-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                  <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                    <Truck className="w-4 h-4 mr-3 text-primary" />
                    <span>Estimated delivery: </span>
                    <span className="ml-1 font-semibold text-gray-900 dark:text-white">
                      {selectedShippingOption?.time}
                    </span>
                  </div>
                  <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                    <Calendar className="w-4 h-4 mr-3 text-primary" />
                    <span>Order by 2 PM for same day processing</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <MainEcommerceLayout>
      <CheckoutContent />
    </MainEcommerceLayout>
  );
}