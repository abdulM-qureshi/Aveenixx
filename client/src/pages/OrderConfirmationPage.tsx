import { useEffect } from "react";
import { Link } from "wouter";
import { 
  CheckCircle, 
  Package, 
  Truck, 
  Calendar,
  MapPin,
  CreditCard,
  Mail,
  Phone,
  Home,
  ChevronRight,
  Download,
  Share2,
  MessageSquare,
  ShoppingBag
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import MainEcommerceLayout from "@/components/layout/MainEcommerceLayout";

// Mock order data
const mockOrder = {
  id: "AVX-2024-001234",
  date: "January 13, 2025",
  status: "confirmed",
  total: 949.97,
  items: [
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
  ],
  shipping: {
    method: "Standard Shipping",
    cost: 0,
    estimatedDelivery: "January 18-20, 2025",
    address: {
      name: "John Doe",
      street: "123 Main Street",
      city: "Anytown",
      state: "CA",
      zipCode: "12345",
      phone: "(555) 123-4567"
    }
  },
  payment: {
    method: "Credit Card",
    last4: "4321",
    brand: "Visa"
  },
  timeline: [
    { status: "Order Placed", time: "12:34 PM", date: "Jan 13", completed: true },
    { status: "Payment Confirmed", time: "12:35 PM", date: "Jan 13", completed: true },
    { status: "Processing", time: "Expected by 2:00 PM", date: "Jan 13", completed: false },
    { status: "Shipped", time: "Expected", date: "Jan 14", completed: false },
    { status: "Delivered", time: "Expected", date: "Jan 18-20", completed: false }
  ]
};

function OrderConfirmationContent() {
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  const subtotal = mockOrder.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const tax = subtotal * 0.08;

  return (
    <div className="max-w-full md:max-w-[1500px] mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-6">
        <Link href="/" className="hover:text-yellow-500 flex items-center">
          <Home className="w-4 h-4 mr-1" />
          Home
        </Link>
        <ChevronRight className="w-4 h-4" />
        <Link href="/cart" className="hover:text-yellow-500">Cart</Link>
        <ChevronRight className="w-4 h-4" />
        <Link href="/checkout" className="hover:text-yellow-500">Checkout</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900 dark:text-white font-medium">Order Confirmation</span>
      </nav>

      {/* Success Header */}
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Order Confirmed!</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          Thank you for your purchase. Your order has been successfully placed.
        </p>
        <div className="flex items-center justify-center gap-4 text-sm">
          <div className="flex items-center">
            <Package className="w-4 h-4 mr-1" />
            Order #{mockOrder.id}
          </div>
          <div className="flex items-center">
            <Calendar className="w-4 h-4 mr-1" />
            {mockOrder.date}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Truck className="w-5 h-5 mr-2" />
                Order Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockOrder.timeline.map((step, index) => (
                  <div key={index} className="flex items-center">
                    <div className={`w-4 h-4 rounded-full mr-4 flex-shrink-0 ${
                      step.completed ? 'bg-green-500' : 'bg-gray-300'
                    }`}></div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className={`font-medium ${
                          step.completed ? 'text-green-600' : 'text-gray-600 dark:text-gray-400'
                        }`}>
                          {step.status}
                        </span>
                        <span className="text-sm text-gray-500">
                          {step.time} • {step.date}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-blue-600 mr-3" />
                  <div>
                    <p className="font-medium text-blue-800 dark:text-blue-300">
                      Confirmation Email Sent
                    </p>
                    <p className="text-sm text-blue-600 dark:text-blue-400">
                      Check your email for order details and tracking information.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Items */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <ShoppingBag className="w-5 h-5 mr-2" />
                Order Items
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockOrder.items.map(item => (
                  <div key={item.id} className="flex items-center gap-4 p-4 border rounded-lg">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-16 h-16 object-cover rounded-lg" 
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 dark:text-white">{item.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{item.brand}</p>
                      <div className="flex gap-4 text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {item.color && <span>Color: {item.color}</span>}
                        {item.size && <span>Size: {item.size}</span>}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">${item.price.toFixed(2)} × {item.quantity}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Shipping & Payment Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="w-5 h-5 mr-2" />
                  Shipping Address
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="font-medium">{mockOrder.shipping.address.name}</p>
                  <p>{mockOrder.shipping.address.street}</p>
                  <p>
                    {mockOrder.shipping.address.city}, {mockOrder.shipping.address.state} {mockOrder.shipping.address.zipCode}
                  </p>
                  <p className="flex items-center mt-2">
                    <Phone className="w-4 h-4 mr-1" />
                    {mockOrder.shipping.address.phone}
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Shipping Method:</span>
                    <span className="font-medium">{mockOrder.shipping.method}</span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Expected Delivery:</span>
                    <span className="font-medium">{mockOrder.shipping.estimatedDelivery}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Payment Method
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="font-medium">{mockOrder.payment.method}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {mockOrder.payment.brand} ending in {mockOrder.payment.last4}
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Payment Status:</span>
                    <Badge className="bg-green-100 text-green-800">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Confirmed
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-4 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Subtotal ({mockOrder.items.length} items):</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping:</span>
                    <span>{mockOrder.shipping.cost === 0 ? 'FREE' : `$${mockOrder.shipping.cost.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax:</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span>${mockOrder.total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <Button className="w-full" variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Download Receipt
                  </Button>
                  <Button className="w-full" variant="outline">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share Order
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Next Steps</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <h3 className="font-semibold text-green-800 dark:text-green-300 mb-2">
                    What happens next?
                  </h3>
                  <ul className="text-sm text-green-700 dark:text-green-400 space-y-1">
                    <li>• Order processing begins within 2 hours</li>
                    <li>• You'll receive tracking info via email</li>
                    <li>• Items will ship within 1-2 business days</li>
                    <li>• Expected delivery: {mockOrder.shipping.estimatedDelivery}</li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <Link href="/" className="block">
                    <Button className="w-full bg-yellow-500 hover:bg-yellow-600 text-black">
                      Continue Shopping
                    </Button>
                  </Link>
                  <Link href="/orders" className="block">
                    <Button className="w-full" variant="outline">
                      View All Orders
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MessageSquare className="w-5 h-5 mr-2" />
                  Need Help?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Have questions about your order? We're here to help!
                </p>
                <div className="space-y-2">
                  <Link href="/support" className="block">
                    <Button className="w-full" variant="outline" size="sm">
                      Contact Support
                    </Button>
                  </Link>
                  <Link href="/faq" className="block">
                    <Button className="w-full" variant="outline" size="sm">
                      View FAQ
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <MainEcommerceLayout>
      <OrderConfirmationContent />
    </MainEcommerceLayout>
  );
}