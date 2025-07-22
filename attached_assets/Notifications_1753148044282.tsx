import React from 'react';

export default function NotificationsPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-zinc-900 dark:text-zinc-100">All Notifications</h1>
      <ul className="space-y-4 text-sm text-zinc-800 dark:text-zinc-200">
        <li>📦 Your order #12345 has been shipped.</li>
        <li>💰 Payment received for invoice #INV-9988.</li>
        <li>🛠️ Scheduled maintenance on Aug 1, 2025.</li>
      </ul>
    </div>
  );
}
