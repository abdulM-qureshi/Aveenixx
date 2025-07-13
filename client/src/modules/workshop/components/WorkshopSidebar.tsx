import React from 'react';
import { Link, useLocation } from 'wouter';
import { 
  Wrench, 
  Car, 
  Users, 
  Calendar, 
  FileText, 
  CreditCard, 
  Package,
  Settings
} from 'lucide-react';

const sidebarItems = [
  { name: 'Dashboard', icon: Wrench, path: '/workshop' },
  { name: 'Vehicles', icon: Car, path: '/workshop/vehicles' },
  { name: 'Customers', icon: Users, path: '/workshop/customers' },
  { name: 'Appointments', icon: Calendar, path: '/workshop/appointments' },
  { name: 'Work Orders', icon: FileText, path: '/workshop/orders' },
  { name: 'Billing', icon: CreditCard, path: '/workshop/billing' },
  { name: 'Inventory', icon: Package, path: '/workshop/inventory' },
  { name: 'Settings', icon: Settings, path: '/workshop/settings' }
];

export default function WorkshopSidebar() {
  const [location] = useLocation();
  
  return (
    <div className="w-64 bg-gray-900 text-white shadow-lg">
      <div className="p-4">
        <h2 className="text-xl font-bold flex items-center space-x-2">
          <Wrench className="h-6 w-6" />
          <span>Workshop</span>
        </h2>
        <p className="text-sm text-gray-400">Automotive Management</p>
      </div>
      
      <nav className="mt-4">
        {sidebarItems.map((item) => (
          <Link 
            key={item.name} 
            href={item.path}
            className={`flex items-center space-x-3 px-4 py-3 text-sm font-medium transition-colors ${
              location === item.path
                ? 'bg-gray-800 text-white border-r-2 border-orange-500'
                : 'text-gray-300 hover:bg-gray-800 hover:text-white'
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