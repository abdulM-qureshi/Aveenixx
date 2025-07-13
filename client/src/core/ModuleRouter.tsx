import React from 'react';
import { Switch, Route } from 'wouter';
import { EcommerceRoutes } from '@/modules/ecommerce';
import { AdminRoutes } from '@/modules/admin';
import { JarvisRoutes } from '@/modules/jarvis';
import { AutoblogRoutes } from '@/modules/autoblog';
import { DirectoryRoutes } from '@/modules/directory';
import { WorkshopRoutes } from '@/modules/workshop';
import { PortalRoutes } from '@/modules/portal';
import { SuperAdminRoutes } from '@/modules/superadmin';
import Dashboard from './Dashboard';
import NotFound from '@/pages/not-found';

export default function ModuleRouter() {
  // For now, we'll use a placeholder for user authentication
  // This will be connected to the actual auth system later
  const user = null; // Placeholder

  return (
    <Switch>
      {/* Public E-commerce Routes */}
      <Route path="/" component={EcommerceRoutes} />
      <Route path="/shop/*" component={EcommerceRoutes} />
      <Route path="/product/*" component={EcommerceRoutes} />
      <Route path="/cart/*" component={EcommerceRoutes} />
      <Route path="/checkout/*" component={EcommerceRoutes} />
      <Route path="/categories/*" component={EcommerceRoutes} />
      <Route path="/search/*" component={EcommerceRoutes} />
      
      {/* Universal Dashboard */}
      <Route path="/dashboard" component={Dashboard} />
      
      {/* Business Directory (Public) */}
      <Route path="/directory/*" component={DirectoryRoutes} />
      
      {/* Autoblog (Public) */}
      <Route path="/blog/*" component={AutoblogRoutes} />
      
      {/* Workshop (Public) */}
      <Route path="/workshop/*" component={WorkshopRoutes} />
      
      {/* Admin Routes - Always accessible for now */}
      <Route path="/admin/*" component={AdminRoutes} />
      
      {/* Jarvis AI Routes - Always accessible for now */}
      <Route path="/jarvis/*" component={JarvisRoutes} />
      
      {/* Client Portal Routes - Always accessible for now */}
      <Route path="/portal/*" component={PortalRoutes} />
      
      {/* SuperAdmin Routes - Always accessible for now */}
      <Route path="/superadmin/*" component={SuperAdminRoutes} />
      
      <Route component={NotFound} />
    </Switch>
  );
}