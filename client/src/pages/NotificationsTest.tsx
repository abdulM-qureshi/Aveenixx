import React, { useState, useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { createPortal } from 'react-dom';
import { useLocation } from 'wouter';

export default function NotificationsTest() {
  const [open, setOpen] = useState(false);
  const [buttonPosition, setButtonPosition] = useState({ top: 0, left: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [, navigate] = useLocation();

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
    const updatePosition = () => {
      if (buttonRef.current) {
        const rect = buttonRef.current.getBoundingClientRect();
        setButtonPosition({
          top: rect.bottom + window.scrollY + 8,
          left: rect.left + window.scrollX - 200
        });
      }
    };

    if (open) {
      updatePosition();
      window.addEventListener('scroll', updatePosition);
      window.addEventListener('resize', updatePosition);
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node) &&
          buttonRef.current && !buttonRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', updatePosition);
    };
  }, [open]);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'order': return '📦';
      case 'message': return '💬';
      case 'payment': return '💰';
      case 'security': return '🔐';
      case 'promotion': return '🎉';
      case 'system': return '⚙️';
      default: return '🔔';
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-white dark:bg-black p-6">
      <h1 className="text-2xl font-bold mb-6 text-zinc-800 dark:text-zinc-100">🔔 Notifications Test</h1>
      
      <div>
        <button
          ref={buttonRef}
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
      </div>

      {open && createPortal(
        <div 
          ref={dropdownRef}
          className="fixed w-[450px] h-[400px] bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-lg shadow-2xl z-[99999] overflow-hidden flex flex-col" 
          style={{ 
            top: buttonPosition.top,
            left: buttonPosition.left,
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2)' 
          }}
        >
          
          <div className="p-4 border-b-2 border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Notifications</h3>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {isLoading ? (
              <div className="p-6 text-center text-gray-600 dark:text-gray-300 text-base">
                Loading notifications...
              </div>
            ) : notifications.length === 0 ? (
              <div className="p-6 text-center text-gray-600 dark:text-gray-300 text-base">
                No notifications yet
              </div>
            ) : (
              <ul className="space-y-0">
                {notifications.map((notification: any, idx: number) => (
                  <li 
                    key={notification.id} 
                    className={`hover:bg-gray-100 dark:hover:bg-gray-700 p-4 cursor-pointer transition-colors ${
                      idx < notifications.length - 1 ? 'border-b border-gray-200 dark:border-gray-600' : ''
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <span className="text-xl">{getNotificationIcon(notification.type)}</span>
                      <div className="flex-1">
                        <p className={`text-base font-semibold ${notification.isRead ? 'text-gray-700 dark:text-gray-200' : 'text-gray-900 dark:text-white'}`}>
                          {notification.title}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 leading-relaxed">
                          {notification.message}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                          {new Date(notification.createdAt).toLocaleString()}
                        </p>
                      </div>
                      <div className={`w-3 h-3 rounded-full flex-shrink-0 mt-1 ${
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
          
          <div className="p-4 border-t-2 border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700">
            <button
              onClick={() => {
                setOpen(false);
                navigate('/notifications');
              }}
              className="w-full text-center font-bold text-base py-3 px-4 rounded-lg transition-colors hover:opacity-80 bg-white dark:bg-gray-600 border-2 shadow-sm"
              style={{ 
                color: 'var(--primary-color)',
                borderColor: 'var(--primary-color)'
              }}
            >
              🔔 View all notifications
            </button>
          </div>
        </div>,
        document.body
      )}
      
      <div className="mt-8 max-w-lg text-center">
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
          This is a standalone notification dropdown that shows the exact scrolling behavior.
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Click the notification bell and try scrolling within the dropdown to test the scroll functionality.
        </p>
      </div>
    </div>
  );
}