import React from 'react';
import JarvisSidebar from '../components/JarvisSidebar';
import JarvisHeader from '../components/JarvisHeader';

interface JarvisLayoutProps {
  children: React.ReactNode;
}

export default function JarvisLayout({ children }: JarvisLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-purple-900">
      <div className="flex">
        <JarvisSidebar />
        <div className="flex-1 flex flex-col">
          <JarvisHeader />
          <main className="flex-1 p-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}