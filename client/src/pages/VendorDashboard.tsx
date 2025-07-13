import { useAuth } from '@/hooks/useAuth';
import VendorSidebar from '@/components/VendorSidebar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  TrendingUp, 
  ShoppingCart, 
  Package, 
  Users, 
  DollarSign, 
  Eye,
  AlertCircle,
  Plus,
  BarChart3,
  Target,
  Star,
  Calendar,
  Bell,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

export default function VendorDashboard() {
  const { user } = useAuth();

  // Mock vendor data - in real app, this would come from API
  const vendorData = {
    businessName: "TechStyle Electronics",
    totalSales: 142350,
    monthlyGrowth: 12.5,
    totalOrders: 486,
    activeProducts: 124,
    totalCustomers: 2847,
    averageRating: 4.8,
    pendingOrders: 23,
    lowStockItems: 8,
    recentActivity: [
      { id: 1, type: 'order', message: 'New order #ORD-2024-001 received', time: '2 minutes ago' },
      { id: 2, type: 'review', message: 'New 5-star review on iPhone Case Pro', time: '15 minutes ago' },
      { id: 3, type: 'stock', message: 'Samsung Galaxy Watch stock running low', time: '1 hour ago' },
      { id: 4, type: 'sale', message: 'MacBook Pro sold for $1,299', time: '3 hours ago' },
    ],
    topProducts: [
      { id: 1, name: 'iPhone 15 Pro Case', sales: 156, revenue: 4680, trend: 'up' },
      { id: 2, name: 'Samsung Galaxy Buds', sales: 134, revenue: 6700, trend: 'up' },
      { id: 3, name: 'MacBook Pro Stand', sales: 89, revenue: 2670, trend: 'down' },
      { id: 4, name: 'Wireless Charger Pad', sales: 76, revenue: 1520, trend: 'up' },
    ],
    monthlyStats: {
      revenue: [25000, 28000, 32000, 35000, 31000, 38000, 42000, 39000, 44000, 41000, 47000, 52000],
      orders: [120, 135, 148, 162, 155, 178, 192, 186, 201, 195, 215, 228]
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <VendorSidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm border-b px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600">Welcome back, {user?.firstName || 'Vendor'}</p>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm">
                <Calendar className="w-4 h-4 mr-2" />
                Last 30 days
              </Button>
              <Button size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Product
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${vendorData.totalSales.toLocaleString()}</div>
                  <div className="flex items-center text-xs text-green-600 mt-1">
                    <ArrowUpRight className="w-3 h-3 mr-1" />
                    +{vendorData.monthlyGrowth}% from last month
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                  <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{vendorData.totalOrders}</div>
                  <div className="flex items-center text-xs text-green-600 mt-1">
                    <ArrowUpRight className="w-3 h-3 mr-1" />
                    +23 new this week
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Products</CardTitle>
                  <Package className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{vendorData.activeProducts}</div>
                  <div className="flex items-center text-xs text-yellow-600 mt-1">
                    <AlertCircle className="w-3 h-3 mr-1" />
                    {vendorData.lowStockItems} low stock
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Customer Rating</CardTitle>
                  <Star className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{vendorData.averageRating}</div>
                  <div className="flex items-center text-xs text-green-600 mt-1">
                    <Star className="w-3 h-3 mr-1 fill-current" />
                    From {vendorData.totalCustomers} customers
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts and Analytics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Revenue Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Revenue Overview</CardTitle>
                  <CardDescription>Monthly revenue for the past 12 months</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <BarChart3 className="w-12 h-12 text-blue-500 mx-auto mb-2" />
                      <p className="text-gray-600">Revenue Chart</p>
                      <p className="text-sm text-gray-500">Interactive chart would go here</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Performance Metrics */}
              <Card>
                <CardHeader>
                  <CardTitle>Performance Metrics</CardTitle>
                  <CardDescription>Key performance indicators</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Conversion Rate</span>
                      <span>3.2%</span>
                    </div>
                    <Progress value={32} className="h-2" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Customer Satisfaction</span>
                      <span>96%</span>
                    </div>
                    <Progress value={96} className="h-2" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Order Fulfillment</span>
                      <span>98%</span>
                    </div>
                    <Progress value={98} className="h-2" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Return Rate</span>
                      <span>2.1%</span>
                    </div>
                    <Progress value={21} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity & Top Products */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activity */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Recent Activity</CardTitle>
                  <Button variant="outline" size="sm">
                    <Bell className="w-4 h-4 mr-2" />
                    View All
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {vendorData.recentActivity.map((activity) => (
                      <div key={activity.id} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-gray-900">{activity.message}</p>
                          <p className="text-xs text-gray-500">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Top Products */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Top Performing Products</CardTitle>
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-2" />
                    View All
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {vendorData.topProducts.map((product, index) => (
                      <div key={product.id} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-xs font-medium text-blue-600">
                            {index + 1}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{product.name}</p>
                            <p className="text-xs text-gray-500">{product.sales} sales</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-gray-900">${product.revenue}</p>
                          <div className="flex items-center text-xs">
                            {product.trend === 'up' ? (
                              <ArrowUpRight className="w-3 h-3 text-green-500 mr-1" />
                            ) : (
                              <ArrowDownRight className="w-3 h-3 text-red-500 mr-1" />
                            )}
                            <span className={product.trend === 'up' ? 'text-green-600' : 'text-red-600'}>
                              {product.trend === 'up' ? '+' : '-'}12%
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common tasks and shortcuts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <Plus className="w-6 h-6" />
                    <span className="text-sm">Add Product</span>
                  </Button>
                  
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <ShoppingCart className="w-6 h-6" />
                    <span className="text-sm">Process Orders</span>
                  </Button>
                  
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <BarChart3 className="w-6 h-6" />
                    <span className="text-sm">View Analytics</span>
                  </Button>
                  
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <Users className="w-6 h-6" />
                    <span className="text-sm">Manage Customers</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}