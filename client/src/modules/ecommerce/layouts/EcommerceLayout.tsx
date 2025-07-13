import React from 'react';
import EcommerceHeader from '@/components/layout/EcommerceHeader';
import EcommerceFooter from '@/components/layout/EcommerceFooter';

interface EcommerceLayoutProps {
  children: React.ReactNode;
}

export default function EcommerceLayout({ children }: EcommerceLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <EcommerceHeader />
      <main className="flex-1">
        {children}
      </main>
      <EcommerceFooter />
    </div>
  );
}