import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { 
  LayoutDashboard, 
  TrendingUp, 
  BarChart3, 
  Users, 
  ShoppingCart, 
  DollarSign,
  Activity,
  Target,
  Package,
  AlertTriangle,
  CheckCircle,
  Clock,
  Star,
  Eye,
  Download,
  RefreshCw,
  Calendar,
  ArrowUp,
  ArrowDown,
  Building2,
  Zap
} from 'lucide-react';
import { useAuth } from '@/components/providers/AuthProvider';
import RoleBasedDashboard from '@/components/dashboard/RoleBasedDashboard';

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

const DashboardModule = () => {
  const [activeTab, setActiveTab] = useState('overview');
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

  const renderOverviewTab = () => (
    <div className="space-y-6">
      {/* Header Banner - Matching Product Management Style */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-700 rounded-lg p-5 border border-blue-200 dark:border-gray-600 mb-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-sm">
              <LayoutDashboard className="w-8 h-8" style={{ color: 'var(--primary-color)' }} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h2>
              <p className="text-gray-600 dark:text-gray-300 mt-1">
                Monitor your platform performance with comprehensive analytics and insights
              </p>
            </div>
          </div>
        </div>

        {/* Metric Cards - Matching Product Management Style */}
        <div className="mt-5 pt-4 border-t border-blue-200 dark:border-gray-600">
          {isLoading ? (
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md px-3 py-2 min-w-[120px]">
                  <div className="animate-pulse flex items-center gap-2">
                    <div className="w-4 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
                    <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-12"></div>
                    <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-6 ml-auto"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2 sm:gap-3">
              <div 
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md px-2 sm:px-3 py-2 cursor-pointer transition-colors duration-200 min-w-[100px] sm:min-w-[120px]"
                onClick={() => setActiveTab('users')}
              >
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <Users className="w-4 h-4" style={{ color: 'var(--primary-color)' }} />
                  <span className="text-sm font-medium" style={{ color: 'var(--primary-color)' }}>{stats.totalUsers?.toLocaleString()}</span>
                  <span className="text-xs text-gray-600 dark:text-gray-400 ml-0.5 sm:ml-1">Users</span>
                </div>
              </div>

              <div 
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md px-2 sm:px-3 py-2 cursor-pointer transition-colors duration-200 min-w-[100px] sm:min-w-[120px]"
                onClick={() => setActiveTab('orders')}
              >
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <ShoppingCart className="w-4 h-4" style={{ color: 'var(--primary-color)' }} />
                  <span className="text-sm font-medium" style={{ color: 'var(--primary-color)' }}>{stats.totalOrders?.toLocaleString()}</span>
                  <span className="text-xs text-gray-600 dark:text-gray-400 ml-0.5 sm:ml-1">Orders</span>
                </div>
              </div>

              <div 
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md px-2 sm:px-3 py-2 cursor-pointer transition-colors duration-200 min-w-[100px] sm:min-w-[120px]"
                onClick={() => setActiveTab('revenue')}
              >
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <DollarSign className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium text-green-600 dark:text-green-400">${stats.totalRevenue?.toLocaleString()}</span>
                  <span className="text-xs text-gray-600 dark:text-gray-400 ml-0.5 sm:ml-1">Revenue</span>
                </div>
              </div>

              <div 
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md px-2 sm:px-3 py-2 cursor-pointer transition-colors duration-200 min-w-[100px] sm:min-w-[120px]"
                onClick={() => setActiveTab('pending')}
              >
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <Clock className="w-4 h-4 text-orange-500" />
                  <span className="text-sm font-medium text-orange-600 dark:text-orange-400">{stats.pendingOrders}</span>
                  <span className="text-xs text-gray-600 dark:text-gray-400 ml-0.5 sm:ml-1">Pending</span>
                </div>
              </div>

              <div 
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md px-2 sm:px-3 py-2 cursor-pointer transition-colors duration-200 min-w-[100px] sm:min-w-[120px]"
                onClick={() => setActiveTab('today')}
              >
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <CheckCircle className="w-4 h-4" style={{ color: 'var(--primary-color)' }} />
                  <span className="text-sm font-medium" style={{ color: 'var(--primary-color)' }}>{stats.completedToday}</span>
                  <span className="text-xs text-gray-600 dark:text-gray-400 ml-0.5 sm:ml-1">Today</span>
                </div>
              </div>

              <div 
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md px-2 sm:px-3 py-2 cursor-pointer transition-colors duration-200 min-w-[100px] sm:min-w-[120px]"
                onClick={() => setActiveTab('active')}
              >
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <Activity className="w-4 h-4" style={{ color: 'var(--primary-color)' }} />
                  <span className="text-sm text-gray-900 dark:text-white font-medium">{stats.activeUsers?.toLocaleString()}</span>
                  <span className="text-xs text-gray-600 dark:text-gray-400 ml-0.5 sm:ml-1">Active Users</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Detailed Analytics Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Growth Rate</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">{stats.growthRate}%</span>
                  <Badge variant="secondary" className="text-green-600 bg-green-50">
                    <ArrowUp className="w-3 h-3 mr-1" />
                    +{stats.growthRate}%
                  </Badge>
                </div>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Conversion Rate</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">{stats.conversionRate}%</span>
                  <Badge variant="secondary" className="text-blue-600 bg-blue-50">
                    <Target className="w-3 h-3 mr-1" />
                    {stats.conversionRate}%
                  </Badge>
                </div>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Platform Activity</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">Live</span>
                  <Badge variant="secondary" className="text-green-600 bg-green-50">
                    <Activity className="w-3 h-3 mr-1" />
                    Active
                  </Badge>
                </div>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <Activity className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Zap className="w-5 h-5 mr-2" />
            Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="flex flex-col items-center p-4 h-auto">
              <Users className="w-6 h-6 mb-2 text-blue-600" />
              <span className="text-sm">Manage Users</span>
            </Button>
            <Button variant="outline" className="flex flex-col items-center p-4 h-auto">
              <ShoppingCart className="w-6 h-6 mb-2 text-green-600" />
              <span className="text-sm">View Orders</span>
            </Button>
            <Button variant="outline" className="flex flex-col items-center p-4 h-auto">
              <BarChart3 className="w-6 h-6 mb-2 text-purple-600" />
              <span className="text-sm">Analytics</span>
            </Button>
            <Button variant="outline" className="flex flex-col items-center p-4 h-auto">
              <Package className="w-6 h-6 mb-2 text-orange-600" />
              <span className="text-sm">Products</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Role-Based Dashboard Content */}
      <div className="mt-8">
        <RoleBasedDashboard />
      </div>
    </div>
  );

  const renderAnalyticsTab = () => (
    <div className="space-y-6">
      {/* Analytics Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Growth Rate</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">{stats.growthRate}%</span>
                  <Badge variant="secondary" className="text-green-600 bg-green-50">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    Growing
                  </Badge>
                </div>
              </div>
              <div className="p-3 bg-emerald-50 rounded-lg">
                <BarChart3 className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Conversion Rate</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">{stats.conversionRate}%</span>
                  <Badge variant="secondary" className="text-blue-600 bg-blue-50">
                    <Target className="w-3 h-3 mr-1" />
                    Target: 4%
                  </Badge>
                </div>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Page Views</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">24.5K</span>
                  <Badge variant="secondary" className="text-purple-600 bg-purple-50">
                    <Eye className="w-3 h-3 mr-1" />
                    Today
                  </Badge>
                </div>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <Eye className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Charts Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              Revenue Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center text-gray-500 bg-gray-50 dark:bg-gray-800 rounded-lg">
              Chart coming soon...
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-green-600" />
              User Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center text-gray-500 bg-gray-50 dark:bg-gray-800 rounded-lg">
              Chart coming soon...
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderPerformanceTab = () => (
    <div className="space-y-6">
      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending Orders</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">{stats.pendingOrders}</span>
                  <Badge variant="secondary" className="text-orange-600 bg-orange-50">
                    <Clock className="w-3 h-3 mr-1" />
                    Pending
                  </Badge>
                </div>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <Package className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Completed Today</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">{stats.completedToday}</span>
                  <Badge variant="secondary" className="text-green-600 bg-green-50">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Done
                  </Badge>
                </div>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">System Health</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">98.5%</span>
                  <Badge variant="secondary" className="text-green-600 bg-green-50">
                    <Zap className="w-3 h-3 mr-1" />
                    Healthy
                  </Badge>
                </div>
              </div>
              <div className="p-3 bg-emerald-50 rounded-lg">
                <Activity className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Response Time</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">125ms</span>
                  <Badge variant="secondary" className="text-blue-600 bg-blue-50">
                    <Zap className="w-3 h-3 mr-1" />
                    Fast
                  </Badge>
                </div>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <Zap className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Charts */}
      <div className="grid grid-cols-1 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-teal-600" />
              System Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center text-gray-500 bg-gray-50 dark:bg-gray-800 rounded-lg">
              Performance charts coming soon...
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-teal-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {renderOverviewTab()}
    </div>
  );
};

export default DashboardModule;