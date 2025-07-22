import React from 'react';
import NotificationDropdown from '../components/NotificationDropdown';

export default function NotificationsTest() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-black p-6">
      <h1 className="text-2xl font-bold mb-6 text-zinc-800 dark:text-zinc-100">🔔 Notifications Test</h1>
      <NotificationDropdown />
    </div>
  );
}
