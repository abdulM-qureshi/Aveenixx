import React from 'react';
import { Link, useLocation } from 'wouter';
import { 
  Brain, 
  Users, 
  FileText, 
  Calendar, 
  CreditCard, 
  BarChart3, 
  Mail, 
  Bell, 
  ShoppingCart,
  MessageSquare,
  Database
} from 'lucide-react';

const sidebarItems = [
  { name: 'AI Apps', icon: Brain, path: '/jarvis' },
  { name: 'CRM', icon: Users, path: '/jarvis/crm' },
  { name: 'Invoicing', icon: FileText, path: '/jarvis/invoicing' },
  { name: 'Calendar', icon: Calendar, path: '/jarvis/calendar' },
  { name: 'POS', icon: CreditCard, path: '/jarvis/pos' },
  { name: 'Analytics', icon: BarChart3, path: '/jarvis/analytics' },
  { name: 'Email', icon: Mail, path: '/jarvis/email' },
  { name: 'Reminders', icon: Bell, path: '/jarvis/reminders' },
  { name: 'Inventory', icon: ShoppingCart, path: '/jarvis/inventory' },
  { name: 'Support', icon: MessageSquare, path: '/jarvis/support' },
  { name: 'Database', icon: Database, path: '/jarvis/database' }
];

export default function JarvisSidebar() {
  const [location] = useLocation();
  
  return (
    <div className="w-64 bg-gradient-to-b from-blue-900 to-purple-900 text-white shadow-lg">
      <div className="p-4">
        <h2 className="text-xl font-bold flex items-center space-x-2">
          <Brain className="h-6 w-6" />
          <span>Jarvis AI</span>
        </h2>
        <p className="text-sm text-blue-200">Business Intelligence</p>
      </div>
      
      <nav className="mt-4">
        {sidebarItems.map((item) => (
          <Link 
            key={item.name} 
            href={item.path}
            className={`flex items-center space-x-3 px-4 py-3 text-sm font-medium transition-colors ${
              location === item.path
                ? 'bg-blue-800 text-white border-r-2 border-blue-400'
                : 'text-blue-200 hover:bg-blue-800 hover:text-white'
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