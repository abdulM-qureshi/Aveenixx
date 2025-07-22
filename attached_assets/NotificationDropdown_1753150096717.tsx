import React, { useEffect, useState } from 'react';
import { useLocation } from 'wouter';

interface Notification {
  id: number;
  message: string;
  link?: string;
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  unread?: boolean;
}

const mockNotifications: Notification[] = [
  { id: 1, message: '📦 New order #12345 placed', link: '/orders/12345', priority: 'urgent', unread: true },
  { id: 2, message: '💰 Payment received for invoice #INV-9988', priority: 'high', unread: true },
  { id: 3, message: '📦 Your package has shipped', priority: 'medium' },
  { id: 4, message: '🔐 Security settings updated', priority: 'low' },
];

export default function NotificationDropdown() {
  const [, navigate] = useLocation();
  const [showDropdown, setShowDropdown] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    setNotifications(mockNotifications);
  }, []);

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div className="relative">
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="relative focus:outline-none"
      >
        🔔
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
            {unreadCount}
          </span>
        )}
      </button>

      {showDropdown && (
        <div className="absolute right-0 mt-2 w-96 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg shadow-lg z-[99999]">
          <div className="p-4">
            <h3 className="text-sm font-semibold mb-2 text-zinc-800 dark:text-zinc-200">
              Notifications
            </h3>
            <ul className="max-h-60 overflow-y-auto divide-y divide-zinc-100 dark:divide-zinc-700">
              {notifications.map((n) => (
                <li
                  key={n.id}
                  className="p-2 text-sm cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-100"
                  onClick={() => {
                    setShowDropdown(false);
                    if (n.link) navigate(n.link);
                  }}
                >
                  {n.message}
                </li>
              ))}
            </ul>

            <button
              onClick={() => {
                setShowDropdown(false);
                navigate('/notifications');
              }}
              className="mt-4 w-full text-center text-primary text-sm font-medium hover:underline"
            >
              🔔 View all notifications
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
