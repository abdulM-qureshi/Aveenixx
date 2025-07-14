import { useState } from 'react';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Bot, 
  Wrench, 
  User, 
  Settings,
  Building,
  FileText,
  Shield
} from 'lucide-react';
import { useLocation } from 'wouter';

// Import different dashboard components
import { AdminDashboard } from '@/components/AdminDashboard';
import AccountDashboard from '@/pages/AccountDashboard';
import VendorDashboard from '@/pages/VendorDashboard';
import JarvisDashboard from '@/pages/jarvis/JarvisDashboard';

type UserRole = 'superadmin' | 'admin' | 'vendor' | 'customer' | 'workshop';

interface DashboardModule {
  id: string;
  name: string;
  icon: any;
  description: string;
  route: string;
  roles: UserRole[];
  status: 'active' | 'coming-soon' | 'beta';
}

export default function UniversalDashboard() {
  const [, setLocation] = useLocation();
  const [currentRole, setCurrentRole] = useState<UserRole>('customer'); // Demo role switching

  // Role-based dashboard content
  const getDashboardContent = (role: UserRole) => {
    switch (role) {
      case 'customer':
        return {
          title: 'Customer Account',
          subtitle: 'Manage your orders, wishlist, and account settings',
          content: 'account'
        };
      case 'vendor':
        return {
          title: 'Vendor Dashboard',
          subtitle: 'Manage your products, orders, and business analytics',
          content: 'vendor'
        };
      case 'admin':
        return {
          title: 'Admin Dashboard',
          subtitle: 'Platform administration and user management',
          content: 'admin'
        };
      case 'superadmin':
        return {
          title: 'SuperAdmin Dashboard',
          subtitle: 'Complete platform control and system management',
          content: 'superadmin'
        };
      case 'workshop':
        return {
          title: 'Workshop Dashboard',
          subtitle: 'Vehicle management and service tracking',
          content: 'workshop'
        };
      default:
        return {
          title: 'Dashboard',
          subtitle: 'Welcome to your dashboard',
          content: 'modules'
        };
    }
  };

  const modules: DashboardModule[] = [
    {
      id: 'ecommerce',
      name: 'E-Commerce',
      icon: ShoppingCart,
      description: 'Complete online store with products, orders, and payments',
      route: '/',
      roles: ['superadmin', 'admin', 'vendor'],
      status: 'active'
    },
    {
      id: 'jarvis',
      name: 'Jarvis Business Suite',
      icon: Bot,
      description: 'CRM, Invoicing, POS, HR, Analytics, and more',
      route: '/jarvis',
      roles: ['superadmin', 'admin', 'vendor'],
      status: 'coming-soon'
    },
    {
      id: 'workshop',
      name: 'Automotive Workshop',
      icon: Wrench,
      description: 'Vehicle management, appointments, and service tracking',
      route: '/workshop',
      roles: ['superadmin', 'admin', 'workshop'],
      status: 'beta'
    },
    {
      id: 'portal',
      name: 'Customer Portal',
      icon: User,
      description: 'Order history, service records, and account management',
      route: '/portal',
      roles: ['customer'],
      status: 'coming-soon'
    },
    {
      id: 'directory',
      name: 'Business Directory',
      icon: Building,
      description: 'Claimable listings with commission tracking',
      route: '/directory',
      roles: ['superadmin', 'admin', 'vendor'],
      status: 'coming-soon'
    },
    {
      id: 'autoblog',
      name: 'Autoblog System',
      icon: FileText,
      description: 'AI-generated SEO content with affiliate links',
      route: '/autoblog',
      roles: ['superadmin', 'admin', 'vendor'],
      status: 'coming-soon'
    },
    {
      id: 'admin',
      name: 'SuperAdmin Panel',
      icon: Shield,
      description: 'User management, billing, and platform controls',
      route: '/admin',
      roles: ['superadmin'],
      status: 'coming-soon'
    }
  ];

  const availableModules = modules.filter(module => 
    module.roles.includes(currentRole)
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'beta': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'coming-soon': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Active';
      case 'beta': return 'Beta';
      case 'coming-soon': return 'Coming Soon';
      default: return 'Unknown';
    }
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
                  AVEENIX Platform
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Universal Dashboard
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <select 
                value={currentRole}
                onChange={(e) => setCurrentRole(e.target.value as UserRole)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              >
                <option value="superadmin">SuperAdmin</option>
                <option value="admin">Admin</option>
                <option value="vendor">Vendor</option>
                <option value="customer">Customer</option>
                <option value="workshop">Workshop</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Dashboard Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            {getDashboardContent(currentRole).title}
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            {getDashboardContent(currentRole).subtitle}
          </p>
        </div>

        {/* Role-specific Content */}
        {getDashboardContent(currentRole).content === 'account' && <AccountDashboard />}
        {getDashboardContent(currentRole).content === 'vendor' && <VendorDashboard />}
        {getDashboardContent(currentRole).content === 'admin' && <AdminDashboard />}
        {getDashboardContent(currentRole).content === 'superadmin' && <AdminDashboard />}
        {getDashboardContent(currentRole).content === 'workshop' && (
          <div className="text-center py-12">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Workshop Management
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Workshop features coming soon...
            </p>
          </div>
        )}
        {getDashboardContent(currentRole).content === 'modules' && (
          <div>
            {/* Module Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {availableModules.map((module) => (
                <div
                  key={module.id}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => module.status === 'active' && setLocation(module.route)}
                >
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white">
                        <module.icon className="w-6 h-6" />
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(module.status)}`}>
                        {getStatusText(module.status)}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {module.name}
                    </h3>
                    
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      {module.description}
                    </p>
                    
                    <button 
                      className={`w-full py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                        module.status === 'active'
                          ? 'bg-blue-600 text-white hover:bg-blue-700'
                          : 'bg-gray-100 text-gray-500 cursor-not-allowed dark:bg-gray-700 dark:text-gray-400'
                      }`}
                      disabled={module.status !== 'active'}
                    >
                      {module.status === 'active' ? 'Open Module' : 'Coming Soon'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}



        {/* Platform Stats */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Modules</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{modules.length}</p>
              </div>
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <LayoutDashboard className="w-4 h-4 text-blue-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Modules</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {modules.filter(m => m.status === 'active').length}
                </p>
              </div>
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <Settings className="w-4 h-4 text-green-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Beta Modules</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {modules.filter(m => m.status === 'beta').length}
                </p>
              </div>
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <Bot className="w-4 h-4 text-blue-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Coming Soon</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {modules.filter(m => m.status === 'coming-soon').length}
                </p>
              </div>
              <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                <FileText className="w-4 h-4 text-yellow-600" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}