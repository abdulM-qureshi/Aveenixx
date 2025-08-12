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
      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Users</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">{stats.totalUsers?.toLocaleString()}</span>
                  <Badge variant="secondary" className="text-green-600 bg-green-50">
                    <ArrowUp className="w-3 h-3 mr-1" />
                    +12%
                  </Badge>
                </div>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Orders</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">{stats.totalOrders?.toLocaleString()}</span>
                  <Badge variant="secondary" className="text-green-600 bg-green-50">
                    <ArrowUp className="w-3 h-3 mr-1" />
                    +8%
                  </Badge>
                </div>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <ShoppingCart className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Revenue</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">${stats.totalRevenue?.toLocaleString()}</span>
                  <Badge variant="secondary" className="text-green-600 bg-green-50">
                    <ArrowUp className="w-3 h-3 mr-1" />
                    +15%
                  </Badge>
                </div>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Users</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">{stats.activeUsers?.toLocaleString()}</span>
                  <Badge variant="secondary" className="text-orange-600 bg-orange-50">
                    <Clock className="w-3 h-3 mr-1" />
                    Live
                  </Badge>
                </div>
              </div>
              <div className="p-3 bg-teal-50 rounded-lg">
                <Activity className="w-6 h-6 text-teal-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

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
    <div className="flex-1 space-y-6 p-6">
      {/* Header Section - Matching Inventory Management Style */}
      <div className="bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-900/20 dark:to-emerald-900/20 rounded-lg p-8">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-teal-100 dark:bg-teal-800/50 rounded-lg">
            <LayoutDashboard className="w-8 h-8 text-teal-600 dark:text-teal-400" />
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Monitor and analyze your platform performance and key metrics
            </p>

            {/* Key Stats Row - Horizontal Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="flex items-center gap-3 bg-white dark:bg-gray-800 p-4 rounded-lg border">
                <div className="p-2 bg-teal-100 dark:bg-teal-800/50 rounded-lg">
                  <Users className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-gray-900 dark:text-white">
                      {stats.totalUsers?.toLocaleString()}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">Total Users</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white dark:bg-gray-800 p-4 rounded-lg border">
                <div className="p-2 bg-red-100 dark:bg-red-800/50 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-gray-900 dark:text-white">
                      {stats.pendingOrders}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">Pending</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white dark:bg-gray-800 p-4 rounded-lg border">
                <div className="p-2 bg-purple-100 dark:bg-purple-800/50 rounded-lg">
                  <Building2 className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-gray-900 dark:text-white">
                      ${stats.totalRevenue?.toLocaleString()}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">Total Revenue</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white dark:bg-gray-800 p-4 rounded-lg border">
                <div className="p-2 bg-green-100 dark:bg-green-800/50 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-gray-900 dark:text-white">
                      {stats.growthRate}%
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">Growth</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs - Matching Inventory Management Style */}
      <div className="bg-white dark:bg-gray-900 rounded-lg border">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="h-12 p-1 bg-gray-50 dark:bg-gray-800 rounded-t-lg border-b">
            <TabsTrigger 
              value="overview" 
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium"
            >
              <LayoutDashboard className="w-4 h-4" />
              Overview ({stats.totalUsers})
            </TabsTrigger>
            <TabsTrigger 
              value="analytics" 
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium"
            >
              <BarChart3 className="w-4 h-4" />
              Analytics
            </TabsTrigger>
            <TabsTrigger 
              value="performance" 
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium"
            >
              <TrendingUp className="w-4 h-4" />
              Performance
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="p-0">
            <div className="p-6">
              {renderOverviewTab()}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="p-0">
            <div className="p-6">
              {renderAnalyticsTab()}
            </div>
          </TabsContent>

          <TabsContent value="performance" className="p-0">
            <div className="p-6">
              {renderPerformanceTab()}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default DashboardModule;