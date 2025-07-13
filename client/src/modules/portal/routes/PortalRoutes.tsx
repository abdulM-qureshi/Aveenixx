import React from 'react';
import { Switch, Route } from 'wouter';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const PortalDashboard = () => (
  <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Client Portal</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 dark:text-gray-300">
            The Client Portal module will provide secure access for customers and vendors.
          </p>
        </CardContent>
      </Card>
    </div>
  </div>
);

export default function PortalRoutes() {
  return (
    <Switch>
      <Route path="/portal" component={PortalDashboard} />
      <Route component={PortalDashboard} />
    </Switch>
  );
}