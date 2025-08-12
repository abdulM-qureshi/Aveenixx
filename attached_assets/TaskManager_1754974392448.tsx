import React from 'react';

export default function TaskManager(){
  return (
    <div className="p-6 space-y-4">
      <h2 className="text-xl font-semibold">Task Manager</h2>
      <p className="text-sm text-gray-500">Create and manage customer tasks/quests (e.g., signup, newsletter, social actions). This is a placeholder UI—wire to your existing admin framework.</p>
      <div className="rounded-2xl p-5 border">
        <p>Coming next: CRUD for tasks with points/amount, frequency, cooldowns, and verification types.</p>
      </div>
    </div>
  );
}