import React from 'react';
import { Shield, AlertTriangle, Activity, Settings } from 'lucide-react';

export default function SuperAdminHeader() {
  return (
    <header className="bg-red-800 text-white shadow-lg">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-4">
          <Shield className="h-8 w-8" />
          <div>
            <h1 className="text-lg font-semibold">SuperAdmin Control Panel</h1>
            <p className="text-sm text-red-200">System Administration</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="p-2 text-red-200 hover:text-white hover:bg-red-700 rounded-lg">
            <Activity className="h-5 w-5" />
          </button>
          <button className="p-2 text-red-200 hover:text-white hover:bg-red-700 rounded-lg">
            <AlertTriangle className="h-5 w-5" />
          </button>
          <button className="p-2 text-red-200 hover:text-white hover:bg-red-700 rounded-lg">
            <Settings className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}