import React from 'react';
import { useLocation } from 'wouter';

export default function HeaderUtility() {
  const [, navigate] = useLocation();

  return (
    <div className="absolute top-[50px] right-[170px] z-[99999] w-80 bg-white shadow-lg rounded-lg p-4">
      <h2 className="text-lg font-bold mb-2">Notifications</h2>
      <ul className="space-y-2 text-sm text-zinc-800">
        <li>📦 Your order #12345 has been shipped.</li>
        <li>💰 Payment received for invoice #INV-9988.</li>
        <li>🛠️ Scheduled maintenance on Aug 1, 2025.</li>
      </ul>
      <button
        onClick={() => navigate('/notifications')}
        className="mt-4 px-4 py-2 text-sm font-medium text-primary hover:underline w-full text-center"
      >
        🔔 View all notifications
      </button>
    </div>
  );
}
