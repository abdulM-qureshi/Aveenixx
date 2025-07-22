import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { createPortal } from 'react-dom';

export default function NotificationDropdown() {
  const [, navigate] = useLocation();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [buttonPosition, setButtonPosition] = useState({ top: 0, right: 0 });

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
          right: window.innerWidth - rect.right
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
      case 'payment': return '💰';
      case 'security': return '🔐';
      case 'promotion': return '🎉';
      case 'system': return '⚙️';
      default: return '🔔';
    }
  };

  const handleButtonClick = () => {
    setOpen(!open);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        ref={buttonRef}
        onClick={handleButtonClick}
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

      {open && createPortal(
        <div 
          ref={dropdownRef}
          className="fixed w-[300px] h-[300px] bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-lg shadow-2xl z-[99999] overflow-hidden flex flex-col" 
          style={{ 
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2)',
            top: `${buttonPosition.top}px`,
            right: `${buttonPosition.right}px`
          }}
        >
          {/* Portal-rendered dropdown with fixed positioning */}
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
                    onClick={() => {
                      if (notification.actionUrl) {
                        setOpen(false);
                        navigate(notification.actionUrl);
                      }
                    }}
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
    </div>
  );
}