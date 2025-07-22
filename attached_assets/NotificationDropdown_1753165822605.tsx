import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'wouter';

export default function NotificationDropdown() {
  const [, navigate] = useLocation();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const notifications = [
    '📦 Your order #12345 has shipped.',
    '💰 Payment received for invoice #9988.',
    '🔐 Security alert: Login from new device.',
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setOpen(!open)}
        className="relative focus:outline-none text-2xl"
      >
        🔔
        <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs rounded-full px-1">3</span>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg shadow-lg z-[99999]">
          <div className="p-4">
            <h3 className="text-sm font-semibold mb-2 text-zinc-800 dark:text-zinc-200">Notifications</h3>
            <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-100">
              {notifications.map((msg, idx) => (
                <li key={idx} className="hover:bg-zinc-100 dark:hover:bg-zinc-800 p-2 rounded">
                  {msg}
                </li>
              ))}
            </ul>
            <button
              onClick={() => {
                setOpen(false);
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
