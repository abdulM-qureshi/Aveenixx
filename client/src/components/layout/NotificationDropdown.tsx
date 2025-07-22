import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'wouter';
import { useQuery } from '@tanstack/react-query';

export default function NotificationDropdown() {
  const [, navigate] = useLocation();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Fetch notifications from API
  const { data: notifications = [], isLoading } = useQuery({
    queryKey: ['/api/notifications'],
    queryFn: async () => {
      const response = await fetch('/api/notifications');
      if (!response.ok) throw new Error('Failed to fetch notifications');
      return response.json();
    }
  });

  // Fetch notification count
  const { data: countData } = useQuery({
    queryKey: ['/api/notifications/count'],
    queryFn: async () => {
      const response = await fetch('/api/notifications/count');
      if (!response.ok) throw new Error('Failed to fetch notification count');
      return response.json();
    }
  });

  const unreadCount = countData?.count || 0;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'order': return '📦';
      case 'payment': return '💰';
      case 'security': return '🔐';
      case 'promotion': return '🎉';
      case 'system': return '⚙️';
      default: return '🔔';
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setOpen(!open)}
        className="relative focus:outline-none text-2xl hover:text-yellow-500 transition-colors"
        title="Notifications"
      >
        🔔
        {unreadCount > 0 && (
          <span 
            className="absolute -top-1 -right-2 text-white text-xs rounded-full px-1 min-w-[16px] h-4 flex items-center justify-center"
            style={{ backgroundColor: 'var(--primary-color)' }}
          >
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg shadow-lg z-[99999]">
          <div className="p-4 border-b border-zinc-200 dark:border-zinc-700">
            <h3 className="text-sm font-semibold mb-2 text-zinc-800 dark:text-zinc-200">Notifications</h3>
          </div>
          
          <div className="max-h-96 overflow-y-auto">
            {isLoading ? (
              <div className="p-4 text-center text-zinc-500 dark:text-zinc-400">
                Loading notifications...
              </div>
            ) : notifications.length === 0 ? (
              <div className="p-4 text-center text-zinc-500 dark:text-zinc-400">
                No notifications yet
              </div>
            ) : (
              <ul className="space-y-0">
                {notifications.slice(0, 5).map((notification: any, idx: number) => (
                  <li 
                    key={notification.id} 
                    className={`hover:bg-zinc-100 dark:hover:bg-zinc-800 p-3 cursor-pointer ${
                      idx < Math.min(notifications.length, 5) - 1 ? 'border-b border-zinc-100 dark:border-zinc-700' : ''
                    }`}
                    onClick={() => {
                      if (notification.actionUrl) {
                        setOpen(false);
                        navigate(notification.actionUrl);
                      }
                    }}
                  >
                    <div className="flex items-start space-x-2">
                      <span className="text-lg">{getNotificationIcon(notification.type)}</span>
                      <div className="flex-1">
                        <p className={`text-sm ${notification.isRead ? 'text-zinc-700 dark:text-zinc-300' : 'text-zinc-900 dark:text-zinc-100 font-medium'}`}>
                          {notification.title}
                        </p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                          {notification.message}
                        </p>
                        <p className="text-xs text-zinc-400 mt-1">
                          {new Date(notification.createdAt).toLocaleString()}
                        </p>
                      </div>
                      <div className={`w-2 h-2 rounded-full flex-shrink-0 mt-2 ${
                        notification.priority === 'urgent' ? 'bg-red-500' :
                        notification.priority === 'high' ? 'bg-orange-500' :
                        notification.priority === 'medium' ? 'bg-blue-500' :
                        'bg-green-500'
                      } ${!notification.isRead ? 'animate-pulse' : ''}`}></div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
          
          <div className="p-4 border-t border-zinc-200 dark:border-zinc-700">
            <button
              onClick={() => {
                setOpen(false);
                navigate('/notifications');
              }}
              className="w-full text-center font-medium text-sm py-2 px-4 rounded-lg transition-colors hover:underline"
              style={{ color: 'var(--primary-color)' }}
            >
              🔔 View all notifications
            </button>
          </div>
        </div>
      )}
    </div>
  );
}