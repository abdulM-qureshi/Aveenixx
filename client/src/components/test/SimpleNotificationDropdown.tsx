import { useState, useEffect, useRef } from "react";

export default function SimpleNotificationDropdown() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleDropdown = () => setOpen(!open);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={toggleDropdown}
        className="relative p-2 text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
      >
        🔔
        <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full px-1">
          3
        </span>
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-gray-800 border dark:border-gray-600 rounded-lg shadow-lg z-[99999]">
          <div className="p-4">
            <p className="text-sm font-medium dark:text-white">📦 Your order has shipped!</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">5 minutes ago</p>
          </div>
          <div className="p-4 border-t dark:border-gray-600">
            <p className="text-sm font-medium dark:text-white">💰 Payment received</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">10 minutes ago</p>
          </div>
          <div className="p-2 text-center border-t dark:border-gray-600">
            <a href="/notifications" className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline">
              View all notifications
            </a>
          </div>
        </div>
      )}
    </div>
  );
}