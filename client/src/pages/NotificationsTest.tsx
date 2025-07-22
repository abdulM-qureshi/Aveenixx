import React from 'react';
import NotificationDropdown from '../components/layout/NotificationDropdown';

export default function NotificationsTest() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-black p-6">
      <h1 className="text-2xl font-bold mb-6 text-zinc-800 dark:text-zinc-100">🔔 Notifications Test</h1>
      <NotificationDropdown />
      
      <div className="mt-8 max-w-lg text-center">
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
          This is a standalone notification dropdown component that connects to the real API.
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Click the notification bell to see the dropdown with live data from your notification system.
        </p>
      </div>
    </div>
  );
}