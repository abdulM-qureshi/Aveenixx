import { useState } from 'react';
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
  XCircle,
  Grid3X3,
  List,
  PieChart,
  LineChart,
  Eye,
  Maximize2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';

export default function DashboardStyles() {
  const [, setLocation] = useLocation();
  const [selectedStyle, setSelectedStyle] = useState('cards');

  const dashboardStyles = [
    {
      id: 'cards',
      name: 'Card-Based Dashboard',
      description: 'Clean card layout with metrics, charts, and widgets',
      preview: 'Modern card-based design with shadows and rounded corners'
    },
    {
      id: 'sidebar',
      name: 'Sidebar Navigation',
      description: 'Traditional sidebar with collapsible navigation',
      preview: 'Left sidebar navigation with main content area'
    },
    {
      id: 'top-nav',
      name: 'Top Navigation',
      description: 'Horizontal top navigation with dropdown menus',
      preview: 'Clean top navigation bar with breadcrumbs'
    },
    {
      id: 'kanban',
      name: 'Kanban Board Style',
      description: 'Task management with drag-and-drop columns',
      preview: 'Kanban-style layout with status columns'
    },
    {
      id: 'grid',
      name: 'Grid Layout',
      description: 'Responsive grid system with widgets',
      preview: 'Masonry-style grid with flexible widget sizes'
    },
    {
      id: 'split',
      name: 'Split Screen',
      description: 'Dual-pane layout with main/detail views',
      preview: 'Split screen with list and detail panels'
    },
    {
      id: 'minimal',
      name: 'Minimal Design',
      description: 'Clean, minimalist interface with lots of whitespace',
      preview: 'Minimal design with focus on typography and spacing'
    },
    {
      id: 'dark',
      name: 'Dark Theme',
      description: 'Professional dark mode interface',
      preview: 'Dark theme with accent colors and gradients'
    }
  ];

  const renderCardsDashboard = () => (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Top Navigation Bar */}
      <nav className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-8">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                  A
                </div>
                <span className="ml-2 text-lg font-semibold text-gray-900 dark:text-white">AVEENIX</span>
              </div>
              <div className="flex space-x-8">
                {['Dashboard', 'Analytics', 'Orders', 'Products', 'Customers', 'Reports'].map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 px-3 py-2 text-sm font-medium border-b-2 border-transparent hover:border-blue-600"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Bell className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs flex items-center justify-center text-white">3</span>
              </div>
              <div className="w-8 h-8 bg-gray-300 rounded-full" />
            </div>
          </div>
        </div>
      </nav>

      {/* Breadcrumb */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 py-3 text-sm">
            <Home className="w-4 h-4 text-gray-500" />
            <ChevronRight className="w-4 h-4 text-gray-500" />
            <span className="text-gray-900 dark:text-white">Dashboard</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Card-Based Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400">Modern card layout with navigation and clean metrics</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[
              { title: 'Total Revenue', value: '$12,450', change: '+18%', icon: DollarSign, color: 'green' },
              { title: 'Active Users', value: '2,341', change: '+12%', icon: Users, color: 'blue' },
              { title: 'Orders', value: '89', change: '+5%', icon: ShoppingCart, color: 'purple' },
              { title: 'Conversion', value: '3.2%', change: '+0.8%', icon: TrendingUp, color: 'orange' }
            ].map((stat, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-lg bg-${stat.color}-100 flex items-center justify-center`}>
                      <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center">
                    <ArrowUp className="w-4 h-4 text-green-600 mr-1" />
                    <span className="text-sm text-green-600">{stat.change}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Chart Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2" />
                  Revenue Chart
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                  <LineChart className="w-16 h-16 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <PieChart className="w-5 h-5 mr-2" />
                  User Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gradient-to-r from-green-100 to-teal-100 rounded-lg flex items-center justify-center">
                  <PieChart className="w-16 h-16 text-green-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Activity Feed */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="w-5 h-5 mr-2" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { action: 'New order received', time: '2 minutes ago', user: 'John Doe', status: 'success' },
                  { action: 'Product updated', time: '15 minutes ago', user: 'Jane Smith', status: 'info' },
                  { action: 'Payment processed', time: '1 hour ago', user: 'Mike Johnson', status: 'success' }
                ].map((activity, index) => (
                  <div key={index} className="flex items-center space-x-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className={`w-2 h-2 rounded-full ${activity.status === 'success' ? 'bg-green-500' : 'bg-blue-500'}`} />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.action}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{activity.user} • {activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );

  const renderSidebarDashboard = () => (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      {/* Sidebar */}
      <div className="w-64 bg-white dark:bg-gray-800 shadow-lg">
        <div className="p-6">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        </div>
        <nav className="mt-6">
          {[
            { icon: LayoutDashboard, label: 'Overview', active: true },
            { icon: BarChart3, label: 'Analytics', active: false },
            { icon: ShoppingCart, label: 'Orders', active: false },
            { icon: Package, label: 'Products', active: false },
            { icon: Users, label: 'Customers', active: false },
            { icon: Settings, label: 'Settings', active: false }
          ].map((item, index) => (
            <a
              key={index}
              href="#"
              className={`flex items-center px-6 py-3 text-sm font-medium ${
                item.active
                  ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-500'
                  : 'text-gray-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              <item.icon className="w-5 h-5 mr-3" />
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Overview</h2>
            <p className="text-gray-600 dark:text-gray-400">Welcome back! Here's what's happening with your business.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Total Sales', value: '$45,678', change: '+12%' },
              { title: 'New Orders', value: '256', change: '+8%' },
              { title: 'Active Users', value: '1,234', change: '+15%' }
            ].map((metric, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">{metric.title}</h3>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">{metric.value}</p>
                  <p className="text-sm text-green-600 mt-1">{metric.change}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderTopNavDashboard = () => (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Top Navigation */}
      <nav className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-8">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                  A
                </div>
                <span className="ml-2 text-lg font-semibold text-gray-900 dark:text-white">AVEENIX</span>
              </div>
              <div className="flex space-x-8">
                {['Dashboard', 'Analytics', 'Orders', 'Products', 'Customers'].map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 px-3 py-2 text-sm font-medium"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Bell className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              <div className="w-8 h-8 bg-gray-300 rounded-full" />
            </div>
          </div>
        </div>
      </nav>

      {/* Breadcrumb */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 py-3 text-sm">
            <Home className="w-4 h-4 text-gray-500" />
            <ChevronRight className="w-4 h-4 text-gray-500" />
            <span className="text-gray-900 dark:text-white">Dashboard</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Revenue', value: '$12,450', icon: DollarSign, color: 'bg-green-500' },
            { title: 'Orders', value: '89', icon: ShoppingCart, color: 'bg-blue-500' },
            { title: 'Products', value: '156', icon: Package, color: 'bg-purple-500' },
            { title: 'Customers', value: '2,341', icon: Users, color: 'bg-orange-500' }
          ].map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center mr-4`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );

  const renderKanbanDashboard = () => (
    <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Kanban Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Task management with drag-and-drop columns</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { title: 'To Do', color: 'bg-gray-100', items: 5 },
            { title: 'In Progress', color: 'bg-blue-100', items: 3 },
            { title: 'Review', color: 'bg-yellow-100', items: 2 },
            { title: 'Done', color: 'bg-green-100', items: 8 }
          ].map((column, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900 dark:text-white">{column.title}</h3>
                <Badge variant="secondary">{column.items}</Badge>
              </div>
              <div className="space-y-3">
                {Array.from({ length: column.items }).map((_, itemIndex) => (
                  <div
                    key={itemIndex}
                    className={`p-3 rounded-lg ${column.color} border-l-4 border-blue-500`}
                  >
                    <h4 className="font-medium text-gray-900 dark:text-white text-sm">
                      Task {itemIndex + 1}
                    </h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                      Description of task {itemIndex + 1}
                    </p>
                    <div className="flex items-center mt-2">
                      <div className="w-6 h-6 bg-gray-300 rounded-full mr-2" />
                      <span className="text-xs text-gray-500">Assigned user</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderGridDashboard = () => (
    <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Grid Layout Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Responsive grid system with flexible widget sizes</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Large widget */}
          <Card className="col-span-1 md:col-span-2 lg:col-span-2">
            <CardHeader>
              <CardTitle>Revenue Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-16 h-16 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          {/* Medium widgets */}
          <Card>
            <CardHeader>
              <CardTitle>Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <p className="text-3xl font-bold text-gray-900 dark:text-white">1,234</p>
                <p className="text-sm text-green-600">+12% from last month</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <p className="text-3xl font-bold text-gray-900 dark:text-white">5,678</p>
                <p className="text-sm text-green-600">+8% from last month</p>
              </div>
            </CardContent>
          </Card>

          {/* Small widgets */}
          {[
            { title: 'Conversion Rate', value: '3.2%', color: 'text-blue-600' },
            { title: 'Avg. Order Value', value: '$89', color: 'text-green-600' },
            { title: 'Bounce Rate', value: '45%', color: 'text-red-600' },
            { title: 'Page Views', value: '12.5K', color: 'text-purple-600' }
          ].map((widget, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">{widget.title}</h3>
                <p className={`text-2xl font-bold ${widget.color} mt-2`}>{widget.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSplitDashboard = () => (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      {/* Left Panel */}
      <div className="w-1/3 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Recent Orders</h2>
          <div className="space-y-4">
            {[
              { id: 'ORD-001', customer: 'John Doe', amount: '$89.99', status: 'pending' },
              { id: 'ORD-002', customer: 'Jane Smith', amount: '$156.50', status: 'completed' },
              { id: 'ORD-003', customer: 'Mike Johnson', amount: '$34.99', status: 'shipped' }
            ].map((order, index) => (
              <div
                key={index}
                className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{order.id}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{order.customer}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900 dark:text-white">{order.amount}</p>
                    <Badge className={`text-xs ${
                      order.status === 'completed' ? 'bg-green-100 text-green-800' :
                      order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {order.status}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 bg-white dark:bg-gray-800 p-6">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Order Details</h2>
          <p className="text-gray-600 dark:text-gray-400">Select an order from the left panel to view details</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Order #ORD-001</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Customer</p>
                  <p className="text-gray-900 dark:text-white">John Doe</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Amount</p>
                  <p className="text-gray-900 dark:text-white">$89.99</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Status</p>
                  <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Date</p>
                  <p className="text-gray-900 dark:text-white">Jan 15, 2024</p>
                </div>
              </div>
              <div className="border-t pt-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Items</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-900 dark:text-white">Wireless Headphones</span>
                    <span className="text-gray-600 dark:text-gray-400">$89.99</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderMinimalDashboard = () => (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-8 py-12">
        <div className="mb-16">
          <h1 className="text-4xl font-light text-gray-900 dark:text-white mb-4">Dashboard</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">Simple. Clean. Effective.</p>
        </div>

        <div className="space-y-16">
          {/* Minimal Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { label: 'Revenue', value: '$12,450' },
              { label: 'Orders', value: '89' },
              { label: 'Customers', value: '2,341' }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-sm uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-2">
                  {stat.label}
                </p>
                <p className="text-3xl font-light text-gray-900 dark:text-white">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Minimal Chart */}
          <div className="border-t border-gray-200 dark:border-gray-700 pt-16">
            <h2 className="text-2xl font-light text-gray-900 dark:text-white mb-8">Performance</h2>
            <div className="h-64 bg-gray-50 dark:bg-gray-800 rounded-none flex items-center justify-center">
              <LineChart className="w-12 h-12 text-gray-400" />
            </div>
          </div>

          {/* Minimal List */}
          <div className="border-t border-gray-200 dark:border-gray-700 pt-16">
            <h2 className="text-2xl font-light text-gray-900 dark:text-white mb-8">Recent Activity</h2>
            <div className="space-y-8">
              {[
                { action: 'New order received', time: '2 minutes ago' },
                { action: 'Product updated', time: '15 minutes ago' },
                { action: 'Payment processed', time: '1 hour ago' }
              ].map((activity, index) => (
                <div key={index} className="flex justify-between items-center border-b border-gray-100 dark:border-gray-800 pb-4">
                  <p className="text-gray-900 dark:text-white">{activity.action}</p>
                  <p className="text-gray-500 dark:text-gray-400">{activity.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDarkDashboard = () => (
    <div className="min-h-screen bg-gray-900">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Dark Theme Dashboard</h1>
          <p className="text-gray-400">Professional dark mode with accent colors</p>
        </div>

        {/* Dark Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { title: 'Revenue', value: '$12,450', icon: DollarSign, gradient: 'from-green-400 to-green-600' },
            { title: 'Users', value: '2,341', icon: Users, gradient: 'from-blue-400 to-blue-600' },
            { title: 'Orders', value: '89', icon: ShoppingCart, gradient: 'from-purple-400 to-purple-600' },
            { title: 'Growth', value: '12%', icon: TrendingUp, gradient: 'from-orange-400 to-orange-600' }
          ].map((stat, index) => (
            <div key={index} className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-400">{stat.title}</p>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.gradient} flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dark Chart */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 mb-8">
          <h3 className="text-lg font-semibold text-white mb-4">Analytics</h3>
          <div className="h-64 bg-gradient-to-r from-gray-700 to-gray-600 rounded-lg flex items-center justify-center">
            <BarChart3 className="w-16 h-16 text-gray-400" />
          </div>
        </div>

        {/* Dark Activity */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[
              { action: 'New order received', time: '2 minutes ago', status: 'success' },
              { action: 'Product updated', time: '15 minutes ago', status: 'info' },
              { action: 'Payment processed', time: '1 hour ago', status: 'success' }
            ].map((activity, index) => (
              <div key={index} className="flex items-center space-x-4 p-3 bg-gray-700 rounded-lg">
                <div className={`w-2 h-2 rounded-full ${activity.status === 'success' ? 'bg-green-400' : 'bg-blue-400'}`} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">{activity.action}</p>
                  <p className="text-xs text-gray-400">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderSelectedStyle = () => {
    switch (selectedStyle) {
      case 'cards': return renderCardsDashboard();
      case 'sidebar': return renderSidebarDashboard();
      case 'top-nav': return renderTopNavDashboard();
      case 'kanban': return renderKanbanDashboard();
      case 'grid': return renderGridDashboard();
      case 'split': return renderSplitDashboard();
      case 'minimal': return renderMinimalDashboard();
      case 'dark': return renderDarkDashboard();
      default: return renderCardsDashboard();
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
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
                  Dashboard Styles
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Choose your preferred dashboard layout
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setLocation('/dashboard')}
              >
                <ArrowUp className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Style Selector */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-4">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
              {dashboardStyles.map((style) => (
                <Button
                  key={style.id}
                  variant={selectedStyle === style.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedStyle(style.id)}
                  className="flex flex-col items-center justify-center h-16 text-xs"
                >
                  <span className="font-medium">{style.name}</span>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Selected Style Preview */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="text-center">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              {dashboardStyles.find(s => s.id === selectedStyle)?.name}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {dashboardStyles.find(s => s.id === selectedStyle)?.description}
            </p>
          </div>
        </div>
      </div>

      {/* Dashboard Preview */}
      <div className="relative">
        <div className="absolute inset-0 bg-gray-50 dark:bg-gray-900 opacity-50 pointer-events-none z-10" />
        <div className="relative">
          {renderSelectedStyle()}
        </div>
      </div>
    </div>
  );
}