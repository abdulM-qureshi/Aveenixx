import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Bot, 
  Wrench, 
  User, 
  Settings,
  Building,
  FileText,
  Shield,
  Package,
  Heart,
  MapPin,
  CreditCard,
  Bell,
  Star,
  Users,
  BarChart3,
  Database,
  Globe,
  Activity,
  Zap,
  TrendingUp,
  Calendar,
  MessageSquare,
  DollarSign,
  Target,
  Briefcase,
  Home,
  Search,
  Filter,
  ChevronRight,
  ArrowUp,
  ArrowDown,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';

// Role definitions
type UserRole = 'customer' | 'vendor' | 'admin' | 'superadmin' | 'workshop' | 'manager' | 'support';

interface DashboardConfig {
  title: string;
  subtitle: string;
  primaryColor: string;
  sections: DashboardSection[];
  quickActions: QuickAction[];
  widgets: Widget[];
}

interface DashboardSection {
  id: string;
  title: string;
  icon: any;
  content: 'stats' | 'chart' | 'table' | 'grid' | 'list' | 'form';
  data: any[];
  permissions?: UserRole[];
}

interface QuickAction {
  id: string;
  title: string;
  icon: any;
  action: string;
  color: string;
  count?: number;
  roles: UserRole[];
}

interface Widget {
  id: string;
  title: string;
  type: 'metric' | 'chart' | 'list' | 'progress' | 'activity';
  data: any;
  size: 'small' | 'medium' | 'large';
  roles: UserRole[];
}

export default function EnterpriseDashboard() {
  const [, setLocation] = useLocation();
  const [currentRole, setCurrentRole] = useState<UserRole>('customer');
  const [activeTab, setActiveTab] = useState('overview');

  // Enterprise dashboard configuration based on role
  const getDashboardConfig = (role: UserRole): DashboardConfig => {
    switch (role) {
      case 'customer':
        return {
          title: 'Customer Portal',
          subtitle: 'Manage your orders, preferences, and account',
          primaryColor: 'blue',
          sections: [
            {
              id: 'account-overview',
              title: 'Account Overview',
              icon: User,
              content: 'stats',
              data: [
                { label: 'Total Orders', value: 24, change: '+12%', trend: 'up' },
                { label: 'Total Spent', value: '$1,247.89', change: '+8%', trend: 'up' },
                { label: 'Wishlist Items', value: 12, change: '+3', trend: 'up' },
                { label: 'Reward Points', value: 480, change: '+50', trend: 'up' }
              ]
            },
            {
              id: 'recent-orders',
              title: 'Recent Orders',
              icon: Package,
              content: 'table',
              data: [
                { id: 'ORD-001', date: '2024-01-15', total: 89.99, status: 'delivered', items: 2 },
                { id: 'ORD-002', date: '2024-01-12', total: 156.50, status: 'shipped', items: 1 },
                { id: 'ORD-003', date: '2024-01-10', total: 34.99, status: 'processing', items: 3 }
              ]
            }
          ],
          quickActions: [
            { id: 'orders', title: 'View Orders', icon: Package, action: '/orders', color: 'blue', count: 3, roles: ['customer'] },
            { id: 'wishlist', title: 'Wishlist', icon: Heart, action: '/wishlist', color: 'red', count: 12, roles: ['customer'] },
            { id: 'addresses', title: 'Addresses', icon: MapPin, action: '/addresses', color: 'green', count: 2, roles: ['customer'] },
            { id: 'settings', title: 'Settings', icon: Settings, action: '/settings', color: 'gray', roles: ['customer'] }
          ],
          widgets: [
            {
              id: 'order-status',
              title: 'Order Status',
              type: 'progress',
              data: { completed: 75, pending: 25 },
              size: 'medium',
              roles: ['customer']
            },
            {
              id: 'recent-activity',
              title: 'Recent Activity',
              type: 'activity',
              data: [
                { action: 'Order shipped', time: '2 hours ago', icon: Package },
                { action: 'Payment processed', time: '1 day ago', icon: CreditCard },
                { action: 'Item added to wishlist', time: '3 days ago', icon: Heart }
              ],
              size: 'large',
              roles: ['customer']
            }
          ]
        };

      case 'vendor':
        return {
          title: 'Vendor Dashboard',
          subtitle: 'Manage your products, orders, and business analytics',
          primaryColor: 'purple',
          sections: [
            {
              id: 'business-metrics',
              title: 'Business Metrics',
              icon: BarChart3,
              content: 'stats',
              data: [
                { label: 'Monthly Revenue', value: '$12,450', change: '+18%', trend: 'up' },
                { label: 'Total Products', value: 156, change: '+8', trend: 'up' },
                { label: 'Active Orders', value: 23, change: '+5', trend: 'up' },
                { label: 'Customer Rating', value: '4.8/5', change: '+0.2', trend: 'up' }
              ]
            },
            {
              id: 'product-performance',
              title: 'Top Products',
              icon: Package,
              content: 'table',
              data: [
                { name: 'Wireless Headphones', sales: 142, revenue: '$2,840', status: 'trending' },
                { name: 'Smart Watch', sales: 89, revenue: '$1,780', status: 'stable' },
                { name: 'Phone Case', sales: 67, revenue: '$670', status: 'declining' }
              ]
            }
          ],
          quickActions: [
            { id: 'products', title: 'Manage Products', icon: Package, action: '/vendor/products', color: 'purple', count: 156, roles: ['vendor'] },
            { id: 'orders', title: 'Process Orders', icon: ShoppingCart, action: '/vendor/orders', color: 'blue', count: 23, roles: ['vendor'] },
            { id: 'analytics', title: 'Analytics', icon: BarChart3, action: '/vendor/analytics', color: 'green', roles: ['vendor'] },
            { id: 'settings', title: 'Store Settings', icon: Settings, action: '/vendor/settings', color: 'gray', roles: ['vendor'] }
          ],
          widgets: [
            {
              id: 'sales-chart',
              title: 'Sales Trend',
              type: 'chart',
              data: { trend: 'up', percentage: 18 },
              size: 'large',
              roles: ['vendor']
            },
            {
              id: 'inventory-alerts',
              title: 'Inventory Alerts',
              type: 'list',
              data: [
                { item: 'Wireless Mouse', stock: 5, status: 'low' },
                { item: 'Keyboard', stock: 2, status: 'critical' },
                { item: 'Monitor', stock: 15, status: 'good' }
              ],
              size: 'medium',
              roles: ['vendor']
            }
          ]
        };

      case 'admin':
        return {
          title: 'Admin Dashboard',
          subtitle: 'Platform administration and user management',
          primaryColor: 'indigo',
          sections: [
            {
              id: 'platform-stats',
              title: 'Platform Statistics',
              icon: BarChart3,
              content: 'stats',
              data: [
                { label: 'Total Users', value: '15,847', change: '+12.5%', trend: 'up' },
                { label: 'Active Vendors', value: '2,341', change: '+8.2%', trend: 'up' },
                { label: 'Monthly Revenue', value: '$234,567', change: '+15.3%', trend: 'up' },
                { label: 'Support Tickets', value: '89', change: '-23%', trend: 'down' }
              ]
            },
            {
              id: 'user-management',
              title: 'Recent User Activity',
              icon: Users,
              content: 'table',
              data: [
                { user: 'John Doe', action: 'Account created', time: '2 min ago', status: 'active' },
                { user: 'Jane Smith', action: 'Product uploaded', time: '15 min ago', status: 'active' },
                { user: 'Mike Johnson', action: 'Order placed', time: '1 hour ago', status: 'active' }
              ]
            }
          ],
          quickActions: [
            { id: 'users', title: 'User Management', icon: Users, action: '/admin/users', color: 'indigo', count: 15847, roles: ['admin', 'superadmin'] },
            { id: 'analytics', title: 'Analytics', icon: BarChart3, action: '/admin/analytics', color: 'green', roles: ['admin', 'superadmin'] },
            { id: 'billing', title: 'Billing', icon: CreditCard, action: '/admin/billing', color: 'blue', roles: ['admin', 'superadmin'] },
            { id: 'settings', title: 'System Settings', icon: Settings, action: '/admin/settings', color: 'gray', roles: ['admin', 'superadmin'] }
          ],
          widgets: [
            {
              id: 'system-health',
              title: 'System Health',
              type: 'progress',
              data: { cpu: 45, memory: 62, disk: 78, network: 23 },
              size: 'large',
              roles: ['admin', 'superadmin']
            },
            {
              id: 'security-alerts',
              title: 'Security Alerts',
              type: 'activity',
              data: [
                { action: 'Failed login attempts', time: '5 min ago', icon: AlertCircle, severity: 'warning' },
                { action: 'Database backup completed', time: '1 hour ago', icon: CheckCircle, severity: 'success' },
                { action: 'System update available', time: '2 hours ago', icon: Bell, severity: 'info' }
              ],
              size: 'medium',
              roles: ['admin', 'superadmin']
            }
          ]
        };

      case 'superadmin':
        return {
          title: 'SuperAdmin Dashboard',
          subtitle: 'Complete platform control and system management',
          primaryColor: 'red',
          sections: [
            {
              id: 'enterprise-metrics',
              title: 'Enterprise Metrics',
              icon: BarChart3,
              content: 'stats',
              data: [
                { label: 'Platform Revenue', value: '$2.4M', change: '+22%', trend: 'up' },
                { label: 'Global Users', value: '125K', change: '+18%', trend: 'up' },
                { label: 'System Uptime', value: '99.9%', change: '+0.1%', trend: 'up' },
                { label: 'Data Storage', value: '15.2TB', change: '+2.1TB', trend: 'up' }
              ]
            },
            {
              id: 'module-status',
              title: 'Module Status',
              icon: Settings,
              content: 'grid',
              data: [
                { module: 'E-Commerce', status: 'active', uptime: '99.9%', users: 45000 },
                { module: 'Jarvis AI', status: 'beta', uptime: '98.5%', users: 1200 },
                { module: 'Workshop', status: 'maintenance', uptime: '95.2%', users: 800 },
                { module: 'Directory', status: 'development', uptime: '0%', users: 0 }
              ]
            }
          ],
          quickActions: [
            { id: 'modules', title: 'Module Management', icon: Settings, action: '/superadmin/modules', color: 'red', roles: ['superadmin'] },
            { id: 'database', title: 'Database', icon: Database, action: '/superadmin/database', color: 'blue', roles: ['superadmin'] },
            { id: 'monitoring', title: 'Monitoring', icon: Activity, action: '/superadmin/monitoring', color: 'green', roles: ['superadmin'] },
            { id: 'logs', title: 'Audit Logs', icon: FileText, action: '/superadmin/logs', color: 'yellow', roles: ['superadmin'] }
          ],
          widgets: [
            {
              id: 'global-performance',
              title: 'Global Performance',
              type: 'chart',
              data: { regions: ['US', 'EU', 'ASIA'], performance: [95, 98, 92] },
              size: 'large',
              roles: ['superadmin']
            },
            {
              id: 'critical-alerts',
              title: 'Critical Alerts',
              type: 'list',
              data: [
                { alert: 'High CPU usage in EU region', severity: 'critical', time: '5 min ago' },
                { alert: 'Database connection pool exhausted', severity: 'warning', time: '30 min ago' },
                { alert: 'SSL certificate expiring soon', severity: 'info', time: '2 hours ago' }
              ],
              size: 'medium',
              roles: ['superadmin']
            }
          ]
        };

      case 'workshop':
        return {
          title: 'Workshop Dashboard',
          subtitle: 'Vehicle management and service tracking',
          primaryColor: 'orange',
          sections: [
            {
              id: 'workshop-metrics',
              title: 'Workshop Metrics',
              icon: Wrench,
              content: 'stats',
              data: [
                { label: 'Active Jobs', value: 12, change: '+3', trend: 'up' },
                { label: 'Completed Today', value: 8, change: '+2', trend: 'up' },
                { label: 'Revenue Today', value: '$2,450', change: '+15%', trend: 'up' },
                { label: 'Customer Rating', value: '4.9/5', change: '+0.1', trend: 'up' }
              ]
            },
            {
              id: 'appointments',
              title: 'Today\'s Appointments',
              icon: Calendar,
              content: 'table',
              data: [
                { time: '09:00', customer: 'John Smith', service: 'Oil Change', vehicle: 'Toyota Camry 2020', status: 'in-progress' },
                { time: '10:30', customer: 'Sarah Johnson', service: 'Brake Repair', vehicle: 'Honda Civic 2019', status: 'waiting' },
                { time: '14:00', customer: 'Mike Brown', service: 'Engine Diagnostic', vehicle: 'Ford F-150 2021', status: 'scheduled' }
              ]
            }
          ],
          quickActions: [
            { id: 'appointments', title: 'Appointments', icon: Calendar, action: '/workshop/appointments', color: 'orange', count: 12, roles: ['workshop'] },
            { id: 'inventory', title: 'Parts Inventory', icon: Package, action: '/workshop/inventory', color: 'blue', roles: ['workshop'] },
            { id: 'customers', title: 'Customers', icon: Users, action: '/workshop/customers', color: 'green', roles: ['workshop'] },
            { id: 'reports', title: 'Reports', icon: FileText, action: '/workshop/reports', color: 'purple', roles: ['workshop'] }
          ],
          widgets: [
            {
              id: 'bay-status',
              title: 'Service Bay Status',
              type: 'progress',
              data: { occupied: 8, total: 12 },
              size: 'medium',
              roles: ['workshop']
            },
            {
              id: 'parts-alerts',
              title: 'Parts Inventory',
              type: 'list',
              data: [
                { part: 'Brake Pads', stock: 2, status: 'low' },
                { part: 'Oil Filter', stock: 25, status: 'good' },
                { part: 'Air Filter', stock: 0, status: 'out' }
              ],
              size: 'medium',
              roles: ['workshop']
            }
          ]
        };

      default:
        return {
          title: 'Enterprise Dashboard',
          subtitle: 'Welcome to your unified workspace',
          primaryColor: 'gray',
          sections: [],
          quickActions: [],
          widgets: []
        };
    }
  };

  const config = getDashboardConfig(currentRole);
  
  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-500 text-white hover:bg-blue-600',
      purple: 'bg-purple-500 text-white hover:bg-purple-600',
      indigo: 'bg-indigo-500 text-white hover:bg-indigo-600',
      red: 'bg-red-500 text-white hover:bg-red-600',
      orange: 'bg-orange-500 text-white hover:bg-orange-600',
      green: 'bg-green-500 text-white hover:bg-green-600',
      yellow: 'bg-yellow-500 text-white hover:bg-yellow-600',
      gray: 'bg-gray-500 text-white hover:bg-gray-600'
    };
    return colors[color] || colors.gray;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
      case 'delivered':
      case 'completed':
      case 'good':
      case 'success':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'pending':
      case 'processing':
      case 'shipped':
      case 'beta':
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'cancelled':
      case 'failed':
      case 'maintenance':
      case 'critical':
      case 'out':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      case 'low':
      case 'info':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const renderStatsSection = (section: DashboardSection) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {section.data.map((stat, index) => (
        <Card key={index}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {stat.label}
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </p>
              </div>
              <div className={`flex items-center ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {stat.trend === 'up' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
                <span className="text-sm ml-1">{stat.change}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  const renderTableSection = (section: DashboardSection) => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <section.icon className="w-5 h-5 mr-2" />
          {section.title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {section.data.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800">
              <div className="flex-1">
                {Object.entries(item).map(([key, value]) => (
                  key !== 'status' && (
                    <span key={key} className="block text-sm">
                      <span className="font-medium">{key}:</span> {value}
                    </span>
                  )
                ))}
              </div>
              {item.status && (
                <Badge className={getStatusColor(item.status)}>
                  {item.status}
                </Badge>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  const renderWidget = (widget: Widget) => {
    const sizeClasses = {
      small: 'col-span-1',
      medium: 'col-span-2',
      large: 'col-span-3'
    };

    return (
      <Card key={widget.id} className={sizeClasses[widget.size]}>
        <CardHeader>
          <CardTitle>{widget.title}</CardTitle>
        </CardHeader>
        <CardContent>
          {widget.type === 'progress' && (
            <div className="space-y-2">
              {Object.entries(widget.data).map(([key, value]) => (
                <div key={key}>
                  <div className="flex justify-between text-sm">
                    <span className="capitalize">{key}</span>
                    <span>{value}%</span>
                  </div>
                  <Progress value={value} className="mt-1" />
                </div>
              ))}
            </div>
          )}
          {widget.type === 'activity' && (
            <div className="space-y-3">
              {widget.data.map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${
                    item.severity === 'critical' ? 'bg-red-500' :
                    item.severity === 'warning' ? 'bg-yellow-500' :
                    item.severity === 'success' ? 'bg-green-500' : 'bg-blue-500'
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{item.action}</p>
                    <p className="text-xs text-gray-500">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
          {widget.type === 'list' && (
            <div className="space-y-2">
              {widget.data.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm">{item.item || item.part || item.alert}</span>
                  <Badge className={getStatusColor(item.status || item.severity)}>
                    {item.status || item.severity}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                A
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  {config.title}
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {config.subtitle}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <select 
                value={currentRole}
                onChange={(e) => setCurrentRole(e.target.value as UserRole)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              >
                <option value="customer">Customer</option>
                <option value="vendor">Vendor</option>
                <option value="admin">Admin</option>
                <option value="superadmin">SuperAdmin</option>
                <option value="workshop">Workshop</option>
              </select>
              <Button variant="outline" size="sm">
                <Bell className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="management">Management</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            {/* Quick Actions */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {config.quickActions.map((action) => (
                <Button
                  key={action.id}
                  variant="outline"
                  className="h-20 flex flex-col items-center justify-center space-y-2"
                  onClick={() => setLocation(action.action)}
                >
                  <action.icon className="w-6 h-6" />
                  <span className="text-sm">{action.title}</span>
                  {action.count && (
                    <Badge variant="secondary" className="text-xs">
                      {action.count}
                    </Badge>
                  )}
                </Button>
              ))}
            </div>

            {/* Main Sections */}
            <div className="space-y-8">
              {config.sections.map((section) => (
                <div key={section.id}>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    {section.title}
                  </h3>
                  {section.content === 'stats' && renderStatsSection(section)}
                  {section.content === 'table' && renderTableSection(section)}
                </div>
              ))}
            </div>

            {/* Widgets */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {config.widgets.map((widget) => renderWidget(widget))}
            </div>
          </TabsContent>

          <TabsContent value="analytics">
            <Card>
              <CardHeader>
                <CardTitle>Analytics & Reports</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-400">
                  Role-specific analytics and reporting tools would be displayed here.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="management">
            <Card>
              <CardHeader>
                <CardTitle>Management Tools</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-400">
                  Role-specific management interfaces would be displayed here.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Settings & Configuration</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-400">
                  Role-specific settings and configuration options would be displayed here.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}