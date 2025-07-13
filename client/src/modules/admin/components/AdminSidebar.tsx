import React from 'react';
import { Link, useLocation } from 'wouter';
import { 
  LayoutDashboard, 
  Users, 
  Package, 
  ShoppingCart, 
  Settings,
  FileText,
  TrendingUp,
  Store,
  UserCheck
} from 'lucide-react';

const sidebarItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
  { name: 'Users', icon: Users, path: '/admin/users' },
  { name: 'Products', icon: Package, path: '/admin/products' },
  { name: 'Orders', icon: ShoppingCart, path: '/admin/orders' },
  { name: 'Vendors', icon: Store, path: '/admin/vendors' },
  { name: 'Reports', icon: TrendingUp, path: '/admin/reports' },
  { name: 'Content', icon: FileText, path: '/admin/content' },
  { name: 'Permissions', icon: UserCheck, path: '/admin/permissions' },
  { name: 'Settings', icon: Settings, path: '/admin/settings' }
];

export default function AdminSidebar() {
  const [location] = useLocation();
  
  return (
    <div className="w-64 bg-white dark:bg-gray-800 shadow-lg">
      <div className="p-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Admin Panel</h2>
      </div>
      
      <nav className="mt-4">
        {sidebarItems.map((item) => (
          <Link 
            key={item.name} 
            href={item.path}
            className={`flex items-center space-x-3 px-4 py-3 text-sm font-medium transition-colors ${
              location === item.path
                ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600 dark:bg-blue-900 dark:text-blue-400'
                : 'text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700'
            }`}
          >
            <item.icon className="h-5 w-5" />
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}