import { useQuery } from '@tanstack/react-query';
import { SalesAPI, formatDate } from '../lib/salesApi';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { RefreshCw, RotateCcw, CheckCircle, X, Clock } from 'lucide-react';
import { queryClient } from '../lib/queryClient';

export default function ReturnsManagement() {
  const { data: returns, isLoading } = useQuery({
    queryKey: ['/api/returns'],
    queryFn: () => SalesAPI.returnsList(),
  });

  const refreshData = () => {
    queryClient.invalidateQueries({ queryKey: ['/api/returns'] });
  };

  const handleReturnAction = async (action: string, returnId: string) => {
    try {
      switch (action) {
        case 'approve':
          await SalesAPI.returnsApprove(returnId);
          break;
        case 'reject':
          await SalesAPI.returnsReject(returnId);
          break;
        case 'complete':
          await SalesAPI.returnsComplete(returnId);
          break;
      }
      refreshData();
    } catch (error) {
      console.error(`Error ${action}ing return:`, error);
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { color: string; icon: any }> = {
      requested: { color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300', icon: Clock },
      approved: { color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300', icon: CheckCircle },
      rejected: { color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300', icon: X },
      completed: { color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300', icon: CheckCircle },
    };
    
    const variant = variants[status] || variants.requested;
    const Icon = variant.icon;
    
    return (
      <Badge className={variant.color}>
        <Icon className="h-3 w-3 mr-1" />
        {status}
      </Badge>
    );
  };

  if (isLoading) {
    return (
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Returns & RMA</h1>
          <div className="animate-pulse bg-gray-200 dark:bg-gray-700 h-10 w-20 rounded"></div>
        </div>
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="animate-pulse bg-gray-200 dark:bg-gray-700 h-20 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Returns & RMA</h1>
        <Button onClick={refreshData} variant="outline" size="sm">
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <RotateCcw className="h-5 w-5 mr-2" />
            Return Requests ({returns?.items?.length || 0})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {returns?.items?.length > 0 ? (
            <div className="space-y-4">
              {returns.items.map((returnItem: any) => (
                <div
                  key={returnItem.id}
                  className="p-4 border rounded-lg bg-white dark:bg-gray-800 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-medium text-gray-900 dark:text-white">
                        RMA {returnItem.id}
                      </h3>
                      <p className="text-sm text-gray-500">
                        Order: {returnItem.orderId} • {formatDate(returnItem.createdAt)}
                      </p>
                    </div>
                    {getStatusBadge(returnItem.status)}
                  </div>

                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                      Reason:
                    </p>
                    <p className="text-sm text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-700 p-2 rounded">
                      {returnItem.reason || 'No reason provided'}
                    </p>
                  </div>

                  {returnItem.status === 'requested' && (
                    <div className="flex space-x-2">
                      <Button
                        onClick={() => handleReturnAction('approve', returnItem.id)}
                        size="sm"
                        variant="outline"
                        className="flex items-center text-green-600 border-green-300 hover:bg-green-50"
                      >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Approve
                      </Button>
                      <Button
                        onClick={() => handleReturnAction('reject', returnItem.id)}
                        size="sm"
                        variant="outline"
                        className="flex items-center text-red-600 border-red-300 hover:bg-red-50"
                      >
                        <X className="h-4 w-4 mr-2" />
                        Reject
                      </Button>
                    </div>
                  )}

                  {returnItem.status === 'approved' && (
                    <Button
                      onClick={() => handleReturnAction('complete', returnItem.id)}
                      size="sm"
                      variant="outline"
                      className="flex items-center text-blue-600 border-blue-300 hover:bg-blue-50"
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Mark Complete
                    </Button>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              <RotateCcw className="h-16 w-16 mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-2">No Returns Yet</h3>
              <p className="text-sm">Return requests will appear here when customers request them</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}