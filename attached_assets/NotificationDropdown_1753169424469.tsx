
import { useState, useEffect, useRef } from "react";

export default function NotificationDropdown() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => setOpen(!open);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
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
        className="relative p-2 text-gray-600 hover:text-gray-900"
      >
        🔔
        <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full px-1">
          3
        </span>
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-72 bg-white border rounded-lg shadow-lg z-50">
          <div className="p-4">
            <p className="text-sm font-medium">📦 Your order has shipped!</p>
            <p className="text-sm text-gray-500">5 minutes ago</p>
          </div>
          <div className="p-4 border-t">
            <p className="text-sm font-medium">💰 Payment received</p>
            <p className="text-sm text-gray-500">10 minutes ago</p>
          </div>
          <div className="p-2 text-center border-t">
            <a href="/notifications" className="text-blue-600 text-sm font-medium hover:underline">
              View all notifications
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
