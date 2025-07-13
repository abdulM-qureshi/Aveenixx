import React from 'react';
import { AdminDashboard } from '@/modules/admin/pages';
import { VendorDashboard, CustomerDashboard } from '@/modules/portal/pages';
import { SuperAdminDashboard } from '@/modules/superadmin/pages';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Dashboard() {
  // For now, we'll use a placeholder for user authentication
  // This will be connected to the actual auth system later
  const user = null; // Placeholder
  const isLoading = false;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="w-96">
          <CardHeader>
            <CardTitle>Dashboard Selection</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-600 dark:text-gray-300">Select a dashboard to view:</p>
            <div className="space-y-2">
              <button 
                onClick={() => window.location.href = '/admin'} 
                className="w-full p-2 text-left border rounded hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Admin Dashboard
              </button>
              <button 
                onClick={() => window.location.href = '/jarvis'} 
                className="w-full p-2 text-left border rounded hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Jarvis AI Dashboard
              </button>
              <button 
                onClick={() => window.location.href = '/superadmin'} 
                className="w-full p-2 text-left border rounded hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                SuperAdmin Dashboard
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Role-based dashboard rendering (placeholder)
  return <CustomerDashboard />;
}