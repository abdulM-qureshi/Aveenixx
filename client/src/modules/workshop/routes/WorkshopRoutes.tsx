import React from 'react';
import { Switch, Route } from 'wouter';
import WorkshopLayout from '../layouts/WorkshopLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const WorkshopDashboard = () => (
  <Card>
    <CardHeader>
      <CardTitle>Workshop Dashboard</CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-gray-600 dark:text-gray-300">
        Automotive workshop management system will be implemented here.
      </p>
    </CardContent>
  </Card>
);

export default function WorkshopRoutes() {
  return (
    <WorkshopLayout>
      <Switch>
        <Route path="/workshop" component={WorkshopDashboard} />
        <Route component={WorkshopDashboard} />
      </Switch>
    </WorkshopLayout>
  );
}