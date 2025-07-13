import React from 'react';
import { Switch, Route } from 'wouter';
import AdminLayout from '../layouts/AdminLayout';
import { 
  AdminDashboard, 
  AdminUsers, 
  AdminProducts, 
  AdminOrders, 
  AdminVendors, 
  AdminReports, 
  AdminContent, 
  AdminPermissions, 
  AdminSettings 
} from '../pages';

export default function AdminRoutes() {
  return (
    <AdminLayout>
      <Switch>
        <Route path="/admin" component={AdminDashboard} />
        <Route path="/admin/users" component={AdminUsers} />
        <Route path="/admin/products" component={AdminProducts} />
        <Route path="/admin/orders" component={AdminOrders} />
        <Route path="/admin/vendors" component={AdminVendors} />
        <Route path="/admin/reports" component={AdminReports} />
        <Route path="/admin/content" component={AdminContent} />
        <Route path="/admin/permissions" component={AdminPermissions} />
        <Route path="/admin/settings" component={AdminSettings} />
      </Switch>
    </AdminLayout>
  );
}