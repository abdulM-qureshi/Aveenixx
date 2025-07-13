import React from 'react';
import { Switch, Route } from 'wouter';
import SuperAdminLayout from '../layouts/SuperAdminLayout';
import { 
  SuperAdminDashboard, 
  SuperAdminUsers, 
  SuperAdminBilling, 
  SuperAdminAudit, 
  SuperAdminHealth, 
  SuperAdminDatabase, 
  SuperAdminIntegrations, 
  SuperAdminSecurity, 
  SuperAdminDomains, 
  SuperAdminSettings 
} from '../pages';

export default function SuperAdminRoutes() {
  return (
    <SuperAdminLayout>
      <Switch>
        <Route path="/superadmin" component={SuperAdminDashboard} />
        <Route path="/superadmin/users" component={SuperAdminUsers} />
        <Route path="/superadmin/billing" component={SuperAdminBilling} />
        <Route path="/superadmin/audit" component={SuperAdminAudit} />
        <Route path="/superadmin/health" component={SuperAdminHealth} />
        <Route path="/superadmin/database" component={SuperAdminDatabase} />
        <Route path="/superadmin/integrations" component={SuperAdminIntegrations} />
        <Route path="/superadmin/security" component={SuperAdminSecurity} />
        <Route path="/superadmin/domains" component={SuperAdminDomains} />
        <Route path="/superadmin/settings" component={SuperAdminSettings} />
      </Switch>
    </SuperAdminLayout>
  );
}