import React from 'react';
import { Wrench, Bell, Search, Settings } from 'lucide-react';

export default function WorkshopHeader() {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-4">
          <Wrench className="h-6 w-6 text-orange-600" />
          <h1 className="text-lg font-semibold text-gray-900 dark:text-white">Workshop Management</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
            <Search className="h-5 w-5" />
          </button>
          <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
            <Bell className="h-5 w-5" />
          </button>
          <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
            <Settings className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}