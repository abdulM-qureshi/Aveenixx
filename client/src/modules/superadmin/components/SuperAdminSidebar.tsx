import React from 'react';
import { Link, useLocation } from 'wouter';
import { 
  Shield, 
  Users, 
  CreditCard, 
  Settings,
  FileText,
  Activity,
  Database,
  Zap,
  Lock,
  Globe
} from 'lucide-react';

const sidebarItems = [
  { name: 'Overview', icon: Shield, path: '/superadmin' },
  { name: 'User Management', icon: Users, path: '/superadmin/users' },
  { name: 'Billing & Quotas', icon: CreditCard, path: '/superadmin/billing' },
  { name: 'Audit Logs', icon: FileText, path: '/superadmin/audit' },
  { name: 'System Health', icon: Activity, path: '/superadmin/health' },
  { name: 'Database', icon: Database, path: '/superadmin/database' },
  { name: 'Integrations', icon: Zap, path: '/superadmin/integrations' },
  { name: 'Security', icon: Lock, path: '/superadmin/security' },
  { name: 'Domains', icon: Globe, path: '/superadmin/domains' },
  { name: 'Settings', icon: Settings, path: '/superadmin/settings' }
];

export default function SuperAdminSidebar() {
  const [location] = useLocation();
  
  return (
    <div className="w-64 bg-red-900 text-white shadow-lg">
      <div className="p-4">
        <h2 className="text-xl font-bold">SuperAdmin</h2>
        <p className="text-sm text-red-200">System Control</p>
      </div>
      
      <nav className="mt-4">
        {sidebarItems.map((item) => (
          <Link 
            key={item.name} 
            href={item.path}
            className={`flex items-center space-x-3 px-4 py-3 text-sm font-medium transition-colors ${
              location === item.path
                ? 'bg-red-800 text-white border-r-2 border-red-400'
                : 'text-red-200 hover:bg-red-800 hover:text-white'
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