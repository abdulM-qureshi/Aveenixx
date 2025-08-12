import { useQuery } from '@tanstack/react-query';
import { SalesAPI, formatCents } from '../lib/salesApi';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, Package, Users, DollarSign, ShoppingCart, Target } from 'lucide-react';

export default function SalesDashboard() {
  const { data: metrics, isLoading: metricsLoading } = useQuery({
    queryKey: ['/api/sales/metrics'],
    queryFn: () => SalesAPI.metrics(),
  });

  const { data: dailyData, isLoading: dailyLoading } = useQuery({
    queryKey: ['/api/sales/report/daily'],
    queryFn: () => SalesAPI.daily(),
  });

  if (metricsLoading || dailyLoading) {
    return (
      <div className="p-6 space-y-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Sales Dashboard</h1>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="rounded-2xl border p-5 bg-gray-200 dark:bg-gray-700 h-24"></div>
            </div>
          ))}
        </div>
        <div className="animate-pulse">
          <div className="rounded-2xl border p-5 bg-gray-200 dark:bg-gray-700 h-48"></div>
        </div>
      </div>
    );
  }

  const statsCards = [
    {
      title: 'Revenue (30d)',
      value: metrics ? formatCents(metrics.totalRevenueCents) : '$0.00',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Total Orders',
      value: metrics?.totalOrders?.toString() || '0',
      icon: ShoppingCart,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Avg Order Value',
      value: metrics ? formatCents(metrics.avgOrderCents) : '$0.00',
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Active Customers',
      value: metrics?.activeCustomers?.toString() || '0',
      icon: Users,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      title: 'Conversion Rate',
      value: `${metrics?.conversionRate || 0}%`,
      icon: Target,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50 dark:bg-pink-900/20'
    }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Sales Dashboard</h1>
        <div className="flex items-center text-sm text-gray-500">
          <Package className="h-4 w-4 mr-2" />
          Last 30 days
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {statsCards.map((stat, index) => (
          <Card key={index} className="relative overflow-hidden">
            <CardContent className="p-5">
              <div className={`absolute top-2 right-2 p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-gray-500 dark:text-gray-400">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Daily Revenue Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium text-gray-900 dark:text-white">
            Daily Revenue Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {dailyData?.rows?.length > 0 ? (
              dailyData.rows.slice(-14).map((row: any, index: number) => (
                <div
                  key={index}
                  className="flex justify-between items-center py-2 border-t first:border-t-0 border-gray-200 dark:border-gray-700"
                >
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    {new Date(row.date).toLocaleDateString()}
                  </span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {formatCents(row.cents)}
                  </span>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No sales data available yet</p>
                <p className="text-sm">Revenue will appear here once orders are processed</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}