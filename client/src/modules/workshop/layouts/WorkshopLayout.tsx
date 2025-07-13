import React from 'react';
import WorkshopHeader from '../components/WorkshopHeader';
import WorkshopSidebar from '../components/WorkshopSidebar';

interface WorkshopLayoutProps {
  children: React.ReactNode;
}

export default function WorkshopLayout({ children }: WorkshopLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="flex">
        <WorkshopSidebar />
        <div className="flex-1 flex flex-col">
          <WorkshopHeader />
          <main className="flex-1 p-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}