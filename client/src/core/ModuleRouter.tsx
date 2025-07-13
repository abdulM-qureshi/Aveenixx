import React from 'react';
import { Switch, Route } from 'wouter';
import { EcommerceRoutes } from '@/modules/ecommerce';
import NotFound from '@/pages/not-found';

export default function ModuleRouter() {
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
      
      <Route component={NotFound} />
    </Switch>
  );
}