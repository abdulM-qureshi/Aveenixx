import { useEffect } from "react";
import { Link, useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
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
  ShoppingBag,
  AlertCircle,
  Clock,
  User,
  FileText,
  ExternalLink
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import MainEcommerceLayout from "@/components/layout/MainEcommerceLayout";

function OrderConfirmationContent({ orderId }: { orderId: string }) {
  const { data: order, isLoading, error } = useQuery({
    queryKey: [`/api/orders/${orderId}`],
    enabled: !!orderId,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading order details...</p>
        </div>
      </div>
    );
  }

  if (error || !order?.success) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Order Not Found</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            We couldn't find the order you're looking for.
          </p>
          <Link href="/">
            <Button>Return to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const orderData = order.order;
  
  // Enhanced timeline with more detailed tracking
  const timeline = [
    { status: "Order Placed", time: "12:34 PM", date: "Jan 13", completed: true, icon: ShoppingBag },
    { status: "Payment Confirmed", time: "12:35 PM", date: "Jan 13", completed: true, icon: CreditCard },
    { status: "Processing", time: "Expected by 2:00 PM", date: "Jan 13", completed: false, icon: Package },
    { status: "Shipped", time: "Expected", date: "Jan 14", completed: false, icon: Truck },
    { status: "Out for Delivery", time: "Expected", date: "Jan 18", completed: false, icon: MapPin },
    { status: "Delivered", time: "Expected", date: "Jan 18-20", completed: false, icon: CheckCircle }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8">
        {/* Header Success Message */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="w-12 h-12 sm:w-16 sm:h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
            <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 dark:text-green-400" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Order Confirmed!
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 px-4">
            Thank you for your purchase. Your order has been successfully placed.
          </p>
        </div>

        {/* Order Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <Card className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                Order Details
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-2 sm:space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Order Number:</span>
                  <span className="font-semibold text-sm sm:text-base">{orderData.orderNumber}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Date:</span>
                  <span className="font-semibold text-sm sm:text-base">{orderData.date}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Status:</span>
                  <Badge variant="default" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 text-xs">
                    {orderData.status}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Total:</span>
                  <span className="font-bold text-base sm:text-lg">${orderData.total.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                <Truck className="w-4 h-4 sm:w-5 sm:h-5" />
                Shipping Info
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-2 sm:space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Method:</span>
                  <span className="font-semibold text-sm sm:text-base">{orderData.shippingMethod}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Estimated Delivery:</span>
                  <span className="font-semibold text-sm sm:text-base">{orderData.estimatedDelivery}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Tracking:</span>
                  <span className="text-blue-600 dark:text-blue-400 cursor-pointer hover:underline text-sm sm:text-base">
                    Track Package
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                <CreditCard className="w-4 h-4 sm:w-5 sm:h-5" />
                Payment
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-2 sm:space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Method:</span>
                  <span className="font-semibold text-sm sm:text-base">{orderData.paymentMethod.type}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Card:</span>
                  <span className="font-semibold text-sm sm:text-base">**** {orderData.paymentMethod.last4}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Status:</span>
                  <Badge variant="default" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 text-xs">
                    Paid
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Order Timeline */}
        <Card className="mb-6 sm:mb-8 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
              <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
              Order Timeline
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3 sm:space-y-4">
              {timeline.map((step, index) => {
                const IconComponent = step.icon;
                return (
                  <div key={index} className="flex items-center gap-3 sm:gap-4">
                    <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                      step.completed 
                        ? 'bg-green-100 dark:bg-green-900' 
                        : 'bg-gray-100 dark:bg-gray-800'
                    }`}>
                      <IconComponent className={`w-4 h-4 sm:w-5 sm:h-5 ${
                        step.completed 
                          ? 'text-green-600 dark:text-green-400' 
                          : 'text-gray-400'
                      }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-0">
                        <span className={`font-semibold text-sm sm:text-base ${
                          step.completed 
                            ? 'text-gray-900 dark:text-white' 
                            : 'text-gray-600 dark:text-gray-400'
                        }`}>
                          {step.status}
                        </span>
                        <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                          {step.date} • {step.time}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Order Items */}
        <Card className="mb-6 sm:mb-8 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              Order Items ({orderData.items.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3 sm:space-y-4">
              {orderData.items.map((item, index) => (
                <div key={index} className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white line-clamp-1">{item.name}</h3>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                      {item.brand} • {item.color} {item.size && `• ${item.size}`}
                    </p>
                    <div className="flex items-center justify-between mt-1 sm:mt-2">
                      <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Qty: {item.quantity}</span>
                      <span className="font-semibold text-sm sm:text-base">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Shipping Address */}
        <Card className="mb-6 sm:mb-8 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
              <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
              Shipping Address
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-2">
              <p className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white">{orderData.shippingAddress.name}</p>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{orderData.shippingAddress.street}</p>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                {orderData.shippingAddress.city}, {orderData.shippingAddress.state} {orderData.shippingAddress.zipCode}
              </p>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{orderData.shippingAddress.phone}</p>
            </div>
          </CardContent>
        </Card>

        {/* Order Summary */}
        <Card className="mb-6 sm:mb-8 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base sm:text-lg">Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-2 sm:space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Subtotal:</span>
                <span className="text-sm sm:text-base font-medium">${orderData.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Shipping:</span>
                <span className="text-sm sm:text-base font-medium">{orderData.shippingCost === 0 ? 'FREE' : `$${orderData.shippingCost.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Tax:</span>
                <span className="text-sm sm:text-base font-medium">${orderData.tax.toFixed(2)}</span>
              </div>
              {orderData.discountAmount > 0 && (
                <div className="flex justify-between items-center text-green-600 dark:text-green-400">
                  <span className="text-xs sm:text-sm">Discount:</span>
                  <span className="text-sm sm:text-base font-medium">-${orderData.discountAmount.toFixed(2)}</span>
                </div>
              )}
              <Separator />
              <div className="flex justify-between items-center font-bold text-base sm:text-lg">
                <span>Total:</span>
                <span className="text-lg sm:text-xl">${orderData.total.toFixed(2)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <Button variant="outline" className="flex items-center justify-center gap-2 h-11 sm:h-12 text-sm sm:text-base">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Download Invoice</span>
            <span className="sm:hidden">Invoice</span>
          </Button>
          <Button variant="outline" className="flex items-center justify-center gap-2 h-11 sm:h-12 text-sm sm:text-base">
            <Share2 className="w-4 h-4" />
            <span className="hidden sm:inline">Share Order</span>
            <span className="sm:hidden">Share</span>
          </Button>
          <Button variant="outline" className="flex items-center justify-center gap-2 h-11 sm:h-12 text-sm sm:text-base">
            <MessageSquare className="w-4 h-4" />
            <span className="hidden sm:inline">Contact Support</span>
            <span className="sm:hidden">Support</span>
          </Button>
          <Link href="/">
            <Button className="flex items-center justify-center gap-2 h-11 sm:h-12 text-sm sm:text-base bg-yellow-500 hover:bg-yellow-600 text-black font-medium">
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Continue Shopping</span>
              <span className="sm:hidden">Shop</span>
            </Button>
          </Link>
        </div>

        {/* Next Steps */}
        <Card className="mt-4 sm:mt-8 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
              <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5" />
              What's Next?
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-start gap-3 sm:gap-4">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <h4 className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white">Order Confirmation Email</h4>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">
                    You'll receive an email confirmation with your order details and tracking information.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 sm:gap-4">
                <Package className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <h4 className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white">Order Processing</h4>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Your order is being prepared for shipment. You'll receive updates as it progresses.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 sm:gap-4">
                <Truck className="w-4 h-4 sm:w-5 sm:h-5 text-purple-500 mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <h4 className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white">Shipping Notification</h4>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Once shipped, you'll receive tracking information to monitor your delivery.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function OrderConfirmationPage() {
  const params = useParams();
  const orderId = params.orderId;

  if (!orderId) {
    return (
      <MainEcommerceLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Invalid Order</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              No order ID provided in the URL.
            </p>
            <Link href="/">
              <Button>Return to Home</Button>
            </Link>
          </div>
        </div>
      </MainEcommerceLayout>
    );
  }

  return (
    <MainEcommerceLayout>
      <OrderConfirmationContent orderId={orderId} />
    </MainEcommerceLayout>
  );
}