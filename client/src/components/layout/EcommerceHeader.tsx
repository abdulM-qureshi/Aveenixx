import React from 'react';
import HeaderUtility from '@/components/layout/HeaderUtility';
import MainNavbar from '@/components/layout/MainNavbar';
import SubNavbar from '@/components/layout/SubNavbar';

export default function EcommerceHeader() {
  return (
    <header className="sticky top-0 z-50">
      <HeaderUtility />
      <MainNavbar />
      <SubNavbar />
    </header>
  );
}