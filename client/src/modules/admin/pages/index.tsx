import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// Placeholder component generator
const createPlaceholderPage = (title: string, description: string) => {
  return function PlaceholderComponent() {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h1>
          <p className="text-gray-600 dark:text-gray-300">{description}</p>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>{title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-300">This page will be implemented in a future update.</p>
          </CardContent>
        </Card>
      </div>
    );
  };
};

// Admin dashboard page
export const AdminDashboard = createPlaceholderPage('Admin Dashboard', 'Administrative control panel');

// Management pages
export const AdminUsers = createPlaceholderPage('User Management', 'Manage platform users and permissions');
export const AdminProducts = createPlaceholderPage('Product Management', 'Manage e-commerce products and inventory');
export const AdminOrders = createPlaceholderPage('Order Management', 'View and manage customer orders');
export const AdminVendors = createPlaceholderPage('Vendor Management', 'Manage vendor accounts and applications');
export const AdminReports = createPlaceholderPage('Reports & Analytics', 'View business intelligence and reports');
export const AdminContent = createPlaceholderPage('Content Management', 'Manage website content and media');
export const AdminPermissions = createPlaceholderPage('Permissions & Roles', 'Configure user roles and permissions');
export const AdminSettings = createPlaceholderPage('Admin Settings', 'Configure platform settings and preferences');