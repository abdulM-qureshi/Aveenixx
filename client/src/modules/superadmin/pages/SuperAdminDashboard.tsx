import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Database, Activity, Users, CreditCard, AlertTriangle } from 'lucide-react';

export function SuperAdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">SuperAdmin Control Panel</h1>
        <p className="text-red-200">System-wide administration and monitoring</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="bg-white/10 border-red-200/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-white">System Health</CardTitle>
            <Activity className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">99.9%</div>
            <p className="text-xs text-red-200">Uptime last 30 days</p>
          </CardContent>
        </Card>
        
        <Card className="bg-white/10 border-red-200/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-white">Active Users</CardTitle>
            <Users className="h-4 w-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">15,432</div>
            <p className="text-xs text-red-200">Across all tenants</p>
          </CardContent>
        </Card>
        
        <Card className="bg-white/10 border-red-200/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-white">Revenue</CardTitle>
            <CreditCard className="h-4 w-4 text-yellow-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">$234,567</div>
            <p className="text-xs text-red-200">Monthly recurring</p>
          </CardContent>
        </Card>
        
        <Card className="bg-white/10 border-red-200/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-white">Database Size</CardTitle>
            <Database className="h-4 w-4 text-purple-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">2.3TB</div>
            <p className="text-xs text-red-200">85% capacity</p>
          </CardContent>
        </Card>
        
        <Card className="bg-white/10 border-red-200/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-white">Security Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">3</div>
            <p className="text-xs text-red-200">Requires attention</p>
          </CardContent>
        </Card>
        
        <Card className="bg-white/10 border-red-200/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-white">System Load</CardTitle>
            <Shield className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">67%</div>
            <p className="text-xs text-red-200">CPU utilization</p>
          </CardContent>
        </Card>
      </div>
      
      <Card className="bg-white/10 border-red-200/20">
        <CardHeader>
          <CardTitle className="text-white">System Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-red-200">SuperAdmin dashboard with system monitoring, user management, and platform controls.</p>
        </CardContent>
      </Card>
    </div>
  );
}