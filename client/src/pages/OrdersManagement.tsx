import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { SalesAPI, formatCents, formatDateTime } from '../lib/salesApi';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { RefreshCw, Package, CreditCard, Truck, CheckCircle, DollarSign, FileText } from 'lucide-react';
import { queryClient } from '../lib/queryClient';

export default function OrdersManagement() {
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  const { data: orders, isLoading } = useQuery({
    queryKey: ['/api/orders'],
    queryFn: () => SalesAPI.listOrders(),
  });

  const { data: orderDetail } = useQuery({
    queryKey: ['/api/orders', selectedOrder?.id],
    queryFn: () => selectedOrder ? SalesAPI.orderDetail(selectedOrder.id) : null,
    enabled: !!selectedOrder,
  });

  const refreshData = () => {
    queryClient.invalidateQueries({ queryKey: ['/api/orders'] });
    if (selectedOrder) {
      queryClient.invalidateQueries({ queryKey: ['/api/orders', selectedOrder.id] });
    }
  };

  const handleOrderAction = async (action: string, orderId: string, params?: any) => {
    try {
      switch (action) {
        case 'capture':
          await SalesAPI.capture(orderId);
          break;
        case 'ship':
          const carrier = params?.carrier || prompt('Carrier?') || 'Manual';
          const tracking = params?.tracking || prompt('Tracking Number?') || '';
          await SalesAPI.ship(orderId, carrier, tracking);
          break;
        case 'complete':
          await SalesAPI.complete(orderId);
          break;
        case 'refund':
          const amount = params?.amount || parseInt(prompt('Refund amount (cents)?') || '0');
          if (amount > 0) await SalesAPI.refund(orderId, amount);
          break;
        case 'note':
          const text = params?.text || prompt('Add note:') || '';
          if (text) await SalesAPI.note(orderId, text);
          break;
      }
      refreshData();
    } catch (error) {
      console.error(`Error ${action}ing order:`, error);
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
      processing: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
      completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      cancelled: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
      shipped: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
      captured: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      unfulfilled: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300',
    };
    
    return (
      <Badge className={variants[status] || variants.pending}>
        {status}
      </Badge>
    );
  };

  if (isLoading) {
    return (
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Orders Management</h1>
          <div className="animate-pulse bg-gray-200 dark:bg-gray-700 h-10 w-20 rounded"></div>
        </div>
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-6 space-y-2">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="animate-pulse bg-gray-200 dark:bg-gray-700 h-16 rounded"></div>
            ))}
          </div>
          <div className="col-span-6">
            <div className="animate-pulse bg-gray-200 dark:bg-gray-700 h-64 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Orders Management</h1>
        <Button onClick={refreshData} variant="outline" size="sm">
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Orders List */}
        <div className="col-span-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Package className="h-5 w-5 mr-2" />
                Orders ({orders?.items?.length || 0})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {orders?.items?.map((order: any) => (
                  <div
                    key={order.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors hover:bg-gray-50 dark:hover:bg-gray-800 ${
                      selectedOrder?.id === order.id ? 'ring-2 ring-blue-500' : ''
                    }`}
                    onClick={() => setSelectedOrder(order)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-900 dark:text-white">
                        {order.id}
                      </span>
                      <span className="text-lg font-semibold text-gray-900 dark:text-white">
                        {formatCents(order.totals?.totalCents || 0)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">
                        {formatDateTime(order.createdAt)}
                      </span>
                      <div className="flex space-x-2">
                        {getStatusBadge(order.paymentStatus)}
                        {getStatusBadge(order.fulfillmentStatus)}
                      </div>
                    </div>
                  </div>
                )) || (
                  <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                    <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No orders yet</p>
                    <p className="text-sm">Orders will appear here once customers place them</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Order Details */}
        <div className="col-span-6">
          {selectedOrder && orderDetail ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Order {orderDetail.order.id}</span>
                  <span className="text-lg font-semibold">
                    {formatCents(orderDetail.order.totals?.totalCents || 0)}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Order Info */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-600 dark:text-gray-400">Customer:</span>
                    <p className="text-gray-900 dark:text-white">{orderDetail.order.userId}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600 dark:text-gray-400">Status:</span>
                    <div className="flex space-x-2 mt-1">
                      {getStatusBadge(orderDetail.order.paymentStatus)}
                      {getStatusBadge(orderDetail.order.fulfillmentStatus)}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    onClick={() => handleOrderAction('capture', orderDetail.order.id)}
                    size="sm"
                    variant="outline"
                    className="flex items-center"
                  >
                    <CreditCard className="h-4 w-4 mr-2" />
                    Capture
                  </Button>
                  <Button
                    onClick={() => handleOrderAction('ship', orderDetail.order.id)}
                    size="sm"
                    variant="outline"
                    className="flex items-center"
                  >
                    <Truck className="h-4 w-4 mr-2" />
                    Ship
                  </Button>
                  <Button
                    onClick={() => handleOrderAction('complete', orderDetail.order.id)}
                    size="sm"
                    variant="outline"
                    className="flex items-center"
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Complete
                  </Button>
                  <Button
                    onClick={() => handleOrderAction('refund', orderDetail.order.id)}
                    size="sm"
                    variant="outline"
                    className="flex items-center"
                  >
                    <DollarSign className="h-4 w-4 mr-2" />
                    Refund
                  </Button>
                </div>

                {/* Order Items */}
                <div>
                  <h4 className="font-medium mb-3 text-gray-900 dark:text-white flex items-center">
                    <Package className="h-4 w-4 mr-2" />
                    Items
                  </h4>
                  <div className="space-y-2">
                    {orderDetail.items?.map((item: any, index: number) => (
                      <div key={index} className="flex justify-between items-center py-2 px-3 bg-gray-50 dark:bg-gray-800 rounded">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{item.title}</p>
                          <p className="text-sm text-gray-500">Qty: {item.qty}</p>
                        </div>
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {formatCents(item.lineTotalCents || 0)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Add Note */}
                <Button
                  onClick={() => handleOrderAction('note', orderDetail.order.id)}
                  variant="outline"
                  size="sm"
                  className="w-full flex items-center"
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Add Internal Note
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center h-64 text-gray-500 dark:text-gray-400">
                <div className="text-center">
                  <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Select an order to view details</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}