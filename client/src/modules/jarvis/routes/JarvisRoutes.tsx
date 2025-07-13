import React from 'react';
import { Switch, Route } from 'wouter';
import JarvisLayout from '../layouts/JarvisLayout';
import JarvisApps from '../components/JarvisApps';
import { 
  JarvisCRM, 
  JarvisInvoicing, 
  JarvisCalendar, 
  JarvisPOS, 
  JarvisHR, 
  JarvisAnalytics, 
  JarvisEmail, 
  JarvisReminders, 
  JarvisInventory, 
  JarvisSupport, 
  JarvisDatabase 
} from '../pages';

export default function JarvisRoutes() {
  return (
    <JarvisLayout>
      <Switch>
        <Route path="/jarvis" component={JarvisApps} />
        <Route path="/jarvis/crm/*" component={JarvisCRM} />
        <Route path="/jarvis/invoicing/*" component={JarvisInvoicing} />
        <Route path="/jarvis/calendar/*" component={JarvisCalendar} />
        <Route path="/jarvis/pos/*" component={JarvisPOS} />
        <Route path="/jarvis/hr/*" component={JarvisHR} />
        <Route path="/jarvis/analytics/*" component={JarvisAnalytics} />
        <Route path="/jarvis/email/*" component={JarvisEmail} />
        <Route path="/jarvis/reminders/*" component={JarvisReminders} />
        <Route path="/jarvis/inventory/*" component={JarvisInventory} />
        <Route path="/jarvis/support/*" component={JarvisSupport} />
        <Route path="/jarvis/database/*" component={JarvisDatabase} />
      </Switch>
    </JarvisLayout>
  );
}