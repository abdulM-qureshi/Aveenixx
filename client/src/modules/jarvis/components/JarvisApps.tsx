import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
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

const jarvisApps = [
  { name: 'CRM', icon: Users, description: 'Customer Relationship Management', path: '/jarvis/crm' },
  { name: 'Invoicing', icon: FileText, description: 'Invoice Generation & Management', path: '/jarvis/invoicing' },
  { name: 'Calendar', icon: Calendar, description: 'Schedule & Appointments', path: '/jarvis/calendar' },
  { name: 'POS', icon: CreditCard, description: 'Point of Sale System', path: '/jarvis/pos' },
  { name: 'HR', icon: Users, description: 'Human Resources Management', path: '/jarvis/hr' },
  { name: 'Analytics', icon: BarChart3, description: 'Business Intelligence', path: '/jarvis/analytics' },
  { name: 'Email Marketing', icon: Mail, description: 'Email Campaigns', path: '/jarvis/email' },
  { name: 'Reminders', icon: Bell, description: 'Task & Follow-up Reminders', path: '/jarvis/reminders' },
  { name: 'Inventory', icon: ShoppingCart, description: 'Stock Management', path: '/jarvis/inventory' },
  { name: 'Support', icon: MessageSquare, description: 'Customer Support', path: '/jarvis/support' },
  { name: 'Database', icon: Database, description: 'Data Management', path: '/jarvis/database' }
];

export default function JarvisApps() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Jarvis Business Apps</h1>
        <p className="text-gray-600 dark:text-gray-300">Modular business applications powered by AI</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {jarvisApps.map((app) => (
          <Card key={app.name} className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                  <app.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle className="text-lg">{app.name}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-300">{app.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}