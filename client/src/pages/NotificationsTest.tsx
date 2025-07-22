import React, { useState } from 'react';
import NotificationDropdown from '../components/layout/NotificationDropdown';

export default function NotificationsTest() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Welcome to AVEENIX",
      message: "Thanks for joining! Explore our amazing products and deals.",
      type: "system",
      priority: "medium",
      isRead: false,
      createdAt: new Date().toISOString()
    },
    {
      id: 2,
      title: "New Message",
      message: "You have a new message from customer support regarding your recent inquiry.",
      type: "message",
      priority: "high",
      isRead: false,
      createdAt: new Date().toISOString()
    },
    {
      id: 3,
      title: "Account Security",
      message: "New login detected from a different device. Please verify if this was you.",
      type: "security",
      priority: "urgent",
      isRead: true,
      createdAt: new Date().toISOString()
    }
  ]);

  const addTestNotification = () => {
    const newNotification = {
      id: notifications.length + 1,
      title: "Test Notification",
      message: `This is a test notification created at ${new Date().toLocaleTimeString()}`,
      type: "promotion",
      priority: "low",
      isRead: false,
      createdAt: new Date().toISOString()
    };
    setNotifications([newNotification, ...notifications]);
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-black p-6">
      <h1 className="text-2xl font-bold mb-6 text-zinc-800 dark:text-zinc-100">🔔 Notifications Test</h1>
      <NotificationDropdown />
      
      <div className="mt-8 max-w-lg text-center">
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
          This is a standalone notification dropdown component that connects to the real API.
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
          Click the notification bell to see the dropdown with live data from your notification system.
        </p>
        
        <div className="flex flex-col gap-3">
          <button
            onClick={addTestNotification}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Add Test Notification
          </button>
          
          <button
            onClick={markAllAsRead}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
          >
            Mark All as Read
          </button>
          
          <button
            onClick={clearNotifications}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            Clear All Notifications
          </button>
        </div>
        
        <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
          <h3 className="font-semibold mb-2 text-zinc-800 dark:text-zinc-200">Test Notifications ({notifications.length})</h3>
          <div className="max-h-40 overflow-y-auto space-y-2">
            {notifications.map(notification => (
              <div key={notification.id} className="text-xs text-left p-2 bg-white dark:bg-gray-700 rounded border">
                <div className="font-medium">{notification.title}</div>
                <div className="text-gray-600 dark:text-gray-300">{notification.message}</div>
                <div className="text-gray-500 text-xs mt-1">
                  {notification.type} • {notification.priority} • {notification.isRead ? 'Read' : 'Unread'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}