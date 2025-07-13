import { Link, useLocation } from 'wouter';
import { 
  Home, 
  Package, 
  ShoppingCart, 
  BarChart3, 
  Settings, 
  Users, 
  DollarSign,
  FileText,
  Bell,
  HelpCircle,
  LogOut
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Dashboard', href: '/vendor', icon: Home },
  { name: 'Products', href: '/vendor/products', icon: Package },
  { name: 'Orders', href: '/vendor/orders', icon: ShoppingCart },
  { name: 'Analytics', href: '/vendor/analytics', icon: BarChart3 },
  { name: 'Customers', href: '/vendor/customers', icon: Users },
  { name: 'Earnings', href: '/vendor/earnings', icon: DollarSign },
  { name: 'Reports', href: '/vendor/reports', icon: FileText },
  { name: 'Notifications', href: '/vendor/notifications', icon: Bell },
];

const bottomNavigation = [
  { name: 'Settings', href: '/vendor/settings', icon: Settings },
  { name: 'Help & Support', href: '/vendor/help', icon: HelpCircle },
];

export default function VendorSidebar() {
  const [location] = useLocation();

  return (
    <div className="flex h-full w-64 flex-col bg-gray-900">
      {/* Logo */}
      <div className="flex h-16 shrink-0 items-center px-6">
        <Link href="/vendor">
          <div className="flex items-center space-x-2 text-white">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
              <span className="text-sm font-bold">A</span>
            </div>
            <div>
              <div className="text-lg font-bold">AVEENIX</div>
              <div className="text-xs text-gray-400">Vendor Portal</div>
            </div>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col px-4 pb-4">
        <ul role="list" className="flex flex-1 flex-col gap-y-7">
          <li>
            <ul role="list" className="-mx-2 space-y-1">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link href={item.href}>
                    <div
                      className={cn(
                        location === item.href
                          ? 'bg-gray-800 text-white'
                          : 'text-gray-400 hover:text-white hover:bg-gray-800',
                        'group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold cursor-pointer'
                      )}
                    >
                      <item.icon className="h-6 w-6 shrink-0" aria-hidden="true" />
                      {item.name}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </li>
          
          {/* Bottom Navigation */}
          <li className="mt-auto">
            <ul role="list" className="-mx-2 space-y-1">
              {bottomNavigation.map((item) => (
                <li key={item.name}>
                  <Link href={item.href}>
                    <div
                      className={cn(
                        location === item.href
                          ? 'bg-gray-800 text-white'
                          : 'text-gray-400 hover:text-white hover:bg-gray-800',
                        'group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold cursor-pointer'
                      )}
                    >
                      <item.icon className="h-6 w-6 shrink-0" aria-hidden="true" />
                      {item.name}
                    </div>
                  </Link>
                </li>
              ))}
              
              {/* Logout */}
              <li>
                <button
                  onClick={() => {
                    // Handle logout
                    window.location.href = '/';
                  }}
                  className="group flex w-full gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold text-gray-400 hover:text-white hover:bg-gray-800"
                >
                  <LogOut className="h-6 w-6 shrink-0" aria-hidden="true" />
                  Sign Out
                </button>
              </li>
            </ul>
          </li>
        </ul>
      </nav>
    </div>
  );
}