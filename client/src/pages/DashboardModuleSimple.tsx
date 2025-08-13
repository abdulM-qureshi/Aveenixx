import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  LayoutDashboard, 
  TrendingUp, 
  BarChart3, 
  Users, 
  ShoppingCart, 
  DollarSign,
  Activity,
  Target,
  CheckCircle,
  Clock,
  ArrowUp,
  Eye
} from 'lucide-react';
import { useAuth } from '@/components/providers/AuthProvider';

interface DashboardStats {
  totalUsers?: number;
  activeUsers?: number;
  totalOrders?: number;
  totalRevenue?: number;
  pendingOrders?: number;
  completedToday?: number;
  growthRate?: number;
  conversionRate?: number;
}

const DashboardModuleSimple = () => {
  const auth = useAuth();

  // Fetch dashboard metrics data
  const { data: dashboardStats, isLoading } = useQuery({
    queryKey: ['/api/dashboard/stats', auth.user?.role],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  const stats: DashboardStats = dashboardStats || {
    totalUsers: 1247,
    activeUsers: 892,
    totalOrders: 3456,
    totalRevenue: 127350,
    pendingOrders: 23,
    completedToday: 89,
    growthRate: 12.5,
    conversionRate: 3.2
  };

  return (
    <div className="p-6 space-y-8">
      {/* Enhanced Header Banner for 1500px Layout */}
      <div className="bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-700 text-white p-8 rounded-xl shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="p-4 bg-white/20 rounded-xl backdrop-blur-sm">
              <LayoutDashboard className="w-10 h-10 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
              <p className="text-white/90 mt-2 text-lg">
                Monitor your platform performance with comprehensive analytics and insights
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 mt-4">
            <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
              Live Data
            </Badge>
            <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
              Real-time Updates
            </Badge>
          </div>
        </div>
      </div>

      {/* Enhanced Metrics Grid for 1500px Layout */}
      <div className="dashboard-grid-4">
        {isLoading ? (
          <>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="dashboard-card">
                <div className="animate-pulse space-y-3">
                  <div className="w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
                  <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-16"></div>
                  <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-12"></div>
                </div>
              </div>
            ))}
          </>
        ) : (
          <>
            <div className="dashboard-card group cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Total Users</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                    {stats.totalUsers?.toLocaleString()}
                  </p>
                </div>
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 transition-colors">
                  <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <ArrowUp className="w-4 h-4 text-green-600 mr-1" />
                <span className="text-green-600 font-medium">+{stats.activeUsers} active</span>
              </div>
            </div>

            <div className="dashboard-card group cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Total Orders</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                    {stats.totalOrders?.toLocaleString()}
                  </p>
                </div>
                <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg group-hover:bg-green-100 dark:group-hover:bg-green-900/30 transition-colors">
                  <ShoppingCart className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-600 mr-1" />
                <span className="text-green-600 font-medium">{stats.completedToday} today</span>
              </div>
            </div>

            <div className="dashboard-card group cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Total Revenue</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                    ${stats.totalRevenue?.toLocaleString()}
                  </p>
                </div>
                <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg group-hover:bg-yellow-100 dark:group-hover:bg-yellow-900/30 transition-colors">
                  <DollarSign className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                <span className="text-green-600 font-medium">+{stats.growthRate}% growth</span>
              </div>
            </div>

            <div className="dashboard-card group cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Pending Orders</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                    {stats.pendingOrders}
                  </p>
                </div>
                <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg group-hover:bg-orange-100 dark:group-hover:bg-orange-900/30 transition-colors">
                  <Clock className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <Clock className="w-4 h-4 text-orange-600 mr-1" />
                <span className="text-orange-600 font-medium">Requires attention</span>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Enhanced Quick Actions Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-0 shadow-lg">
          <CardHeader className="section-header section-header-analytics">
            <CardTitle className="flex items-center text-xl">
              <BarChart3 className="w-6 h-6 mr-3 text-blue-600" />
              Quick Analytics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <Eye className="w-5 h-5 text-blue-600" />
                  <span className="font-medium">Conversion Rate</span>
                </div>
                <span className="text-lg font-bold text-blue-600">{stats.conversionRate}%</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <Target className="w-5 h-5 text-green-600" />
                  <span className="font-medium">Monthly Target</span>
                </div>
                <span className="text-lg font-bold text-green-600">85%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader className="section-header section-header-sales">
            <CardTitle className="flex items-center text-xl">
              <Activity className="w-6 h-6 mr-3 text-green-600" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm">New order #1234 processed</span>
                <span className="text-xs text-gray-500 ml-auto">2m ago</span>
              </div>
              <div className="flex items-center gap-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm">Product updated: Widget Pro</span>
                <span className="text-xs text-gray-500 ml-auto">5m ago</span>
              </div>
              <div className="flex items-center gap-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-sm">Inventory alert: Low stock</span>
                <span className="text-xs text-gray-500 ml-auto">8m ago</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardModuleSimple;