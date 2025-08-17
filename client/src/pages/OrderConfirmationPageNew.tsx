import { useEffect, useState } from 'react';
import { useLocation, useParams } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';
import {
  CheckCircle,
  Package,
  Truck,
  CreditCard,
  MapPin,
  Mail,
  Download,
  ArrowLeft,
  Clock,
  Share2,
  MessageSquare
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface OrderDetails {
  id: string;
  status: string;
  items: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
    brand?: string;
  }>;
  customer: {
    email: string;
    name?: string;
  };
  shipping: {
    address: {
      fullName: string;
      address: string;
      city: string;
      state: string;
      zipCode: string;
      phone?: string;
    };
    method: string;
    cost: number;
    estimatedDelivery?: string;
    trackingNumber?: string;
  };
  payment: {
    method: string;
    last4?: string;
    brand?: string;
  };
  totals: {
    subtotal: number;
    shipping: number;
    tax: number;
    total: number;
  };
  createdAt: string;
  orderNumber: string;
}

export default function OrderConfirmationPageNew() {
  const params = useParams();
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const orderId = params.orderId;

  // Fetch order details
  const { data: order, isLoading, error } = useQuery<OrderDetails>({
    queryKey: [`/api/orders/${orderId}`],
    enabled: !!orderId
  });

  const getShippingMethodName = (method: string) => {
    switch (method) {
      case 'standard': return 'Standard Shipping';
      case 'express': return 'Express Shipping';
      case 'overnight': return 'Overnight Shipping';
      default: return 'Standard Shipping';
    }
  };

  const getStatusColor = (status: string) => {
    if (!status) return 'bg-gray-100 text-gray-800';
    
    switch (status.toLowerCase()) {
      case 'confirmed':
      case 'processing':
        return 'bg-green-100 text-green-800';
      case 'shipped':
        return 'bg-blue-100 text-blue-800';
      case 'delivered':
        return 'bg-purple-100 text-purple-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleDownloadReceipt = () => {
    // Generate and download receipt as PDF
    const receiptContent = `
AVEENIX EXPRESS - ORDER RECEIPT
==============================

Order Number: ${order.orderNumber}
Date: ${new Date(order.createdAt).toLocaleDateString()}
Status: ${order.status || 'Confirmed'}

CUSTOMER INFORMATION:
${order.guestInfo?.email || 'N/A'}

SHIPPING ADDRESS:
${order.shippingAddress?.fullName || 'N/A'}
${order.shippingAddress?.address || 'N/A'}
${order.shippingAddress?.city || 'N/A'}, ${order.shippingAddress?.state || 'N/A'} ${order.shippingAddress?.zipCode || 'N/A'}

ORDER ITEMS:
${order.items?.map((item: any, index: number) => 
  `${index + 1}. ${item.name || `Product ${item.productId}`} - Qty: ${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`
).join('\n') || 'No items found'}

ORDER SUMMARY:
Subtotal: $${(order.subtotal || 0).toFixed(2)}
Shipping: ${(order.shippingCost || 0) > 0 ? `$${order.shippingCost.toFixed(2)}` : 'FREE'}
Tax: $${(order.tax || 0).toFixed(2)}
Total: $${(order.total || 0).toFixed(2)}

Thank you for shopping with AVEENIX!
`;

    // Create and download the receipt file
    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `aveenix-receipt-${order.orderNumber}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    
    toast({
      title: "Receipt Downloaded",
      description: "Your order receipt has been saved to your downloads.",
    });
  };

  const handleShareOrder = () => {
    if (navigator.share) {
      navigator.share({
        title: `Order ${order?.orderNumber} Confirmed`,
        text: `My order has been confirmed! Order #${order?.orderNumber}`,
        url: window.location.href
      });
    } else {
      // Fallback to clipboard copy
      navigator.clipboard.writeText(window.location.href);
    }
  };

  if (isLoading) {
    return (
      <MainEcommerceLayout>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading your order details...</p>
          </div>
        </div>
      </MainEcommerceLayout>
    );
  }

  if (error || !order) {
    return (
      <MainEcommerceLayout>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-8 h-8 text-red-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Order Not Found</h1>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              We couldn't find the order you're looking for.
            </p>
            <Button onClick={() => navigate('/')}>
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
        <div className="max-w-4xl mx-auto px-4">
          {/* Success Header */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Order Confirmed!
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-1">
              Thank you for your purchase
            </p>
            <p className="text-sm text-gray-500">
              Order #{order.orderNumber} • {new Date(order.createdAt).toLocaleDateString()}
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex justify-center gap-4 mb-8">
            <Button variant="outline" size="sm" onClick={() => navigate('/')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Continue Shopping
            </Button>
            <Button variant="outline" size="sm" onClick={handleDownloadReceipt}>
              <Download className="w-4 h-4 mr-2" />
              Download Receipt
            </Button>
            <Button variant="outline" size="sm" onClick={handleShareOrder}>
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Order Details */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Order Status */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Package className="w-5 h-5" />
                      Order Status
                    </span>
                    <Badge className={getStatusColor(order.status)}>
                      {order.status ? (order.status.charAt(0).toUpperCase() + order.status.slice(1)) : 'Processing'}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium text-green-800 dark:text-green-200">Order Confirmed</p>
                        <p className="text-sm text-green-600 dark:text-green-300">
                          We've received your order and payment
                        </p>
                      </div>
                    </div>
                    
                    {order.status && order.status === 'processing' && (
                      <div className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <Clock className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="font-medium text-blue-800 dark:text-blue-200">Processing Order</p>
                          <p className="text-sm text-blue-600 dark:text-blue-300">
                            Your order is being prepared for shipment
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        <strong>Confirmation sent to:</strong> {order.guestInfo?.email || order.customer?.email}
                      </p>
                      {order.estimatedDelivery && (
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          <strong>Estimated delivery:</strong> {order.estimatedDelivery}
                        </p>
                      )}
                      {order.trackingNumber && (
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          <strong>Tracking number:</strong> {order.trackingNumber}
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Order Items */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="w-5 h-5" />
                    Order Items ({order.items?.length || 0} {(order.items?.length || 0) === 1 ? 'item' : 'items'})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {order.items?.map((item, index) => (
                      <div key={index} className="flex gap-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <img 
                          src={item.image || '/placeholder-product.png'} 
                          alt={item.name || 'Product'}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium text-sm line-clamp-2">{item.name || 'Product'}</h4>
                          {item.brand && <p className="text-xs text-gray-500">{item.brand}</p>}
                          <div className="flex justify-between items-center mt-2">
                            <span className="text-sm">Qty: {item.quantity || 1}</span>
                            <span className="font-semibold">${((item.price || 0) * (item.quantity || 1)).toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Shipping Details */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Truck className="w-5 h-5" />
                    Shipping Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2 flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      Shipping Address
                    </h4>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg text-sm">
                      <p className="font-medium">{order.shippingAddress?.fullName || 'N/A'}</p>
                      <p>{order.shippingAddress?.address || 'N/A'}</p>
                      <p>{order.shippingAddress?.city || 'N/A'}, {order.shippingAddress?.state || 'N/A'} {order.shippingAddress?.zipCode || 'N/A'}</p>
                      {order.shippingAddress?.phone && <p>Phone: {order.shippingAddress.phone}</p>}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Shipping Method</h4>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg text-sm">
                      <p className="font-medium">{getShippingMethodName(order.shippingMethod)}</p>
                      <p className="text-gray-600 dark:text-gray-400">
                        Cost: {order.shippingCost > 0 ? `$${order.shippingCost.toFixed(2)}` : 'FREE'}
                      </p>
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
                      {order.paymentMethod === 'card' ? (
                        <CreditCard className="w-5 h-5" />
                      ) : (
                        <span className="text-xl">
                          {order.paymentMethod === 'paypal' ? '💳' : 
                           order.paymentMethod === 'apple' ? '🍎' : '🌐'}
                        </span>
                      )}
                      <div>
                        <p className="font-medium">
                          {order.paymentMethod === 'card' 
                            ? `Credit Card •••• ••••`
                            : order.paymentMethod === 'paypal' ? 'PayPal' :
                              order.paymentMethod === 'apple' ? 'Apple Pay' : 'Google Pay'
                          }
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Payment successful
                        </p>
                      </div>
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
                      <span>${(order.subtotal || 0).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Shipping</span>
                      <span>
                        {(order.shippingCost || 0) > 0 
                          ? `$${order.shippingCost.toFixed(2)}` 
                          : 'FREE'
                        }
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Tax</span>
                      <span>${(order.tax || 0).toFixed(2)}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total Paid</span>
                      <span>${(order.total || 0).toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Contact Support */}
                  <div className="pt-4 border-t">
                    <div className="text-center">
                      <h4 className="font-medium mb-2">Need Help?</h4>
                      <div className="space-y-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="w-full"
                          onClick={() => {
                            // Open Jarvis chat for order support
                            const event = new CustomEvent('openJarvisChat', {
                              detail: {
                                initialMessage: `I need help with my order ${order.orderNumber}. Can you assist me?`,
                                context: 'order_support'
                              }
                            });
                            window.dispatchEvent(event);
                          }}
                        >
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Ask a Question
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="w-full"
                          onClick={() => navigate(`/track-order?id=${order.orderNumber}`)}
                        >
                          <Package className="w-4 h-4 mr-2" />
                          Track Order
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Order Info */}
                  <div className="text-xs text-gray-500 text-center pt-4 border-t">
                    <p>Order #{order.orderNumber}</p>
                    <p>Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* What's Next */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>What's Next?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div className="p-4">
                  <Mail className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                  <h3 className="font-medium mb-1">Confirmation Email</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Check your email for order confirmation and tracking info
                  </p>
                </div>
                <div className="p-4">
                  <Package className="w-8 h-8 mx-auto mb-2 text-yellow-600" />
                  <h3 className="font-medium mb-1">Order Processing</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    We'll prepare and package your items with care
                  </p>
                </div>
                <div className="p-4">
                  <Truck className="w-8 h-8 mx-auto mb-2 text-green-600" />
                  <h3 className="font-medium mb-1">Fast Delivery</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Track your package and get ready to receive it
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}