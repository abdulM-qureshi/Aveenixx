// client/src/pages/StickyHeaderTestPage.tsx
import React from "react";
import MainEcommerceLayout from "@/components/layout/MainEcommerceLayout";
import HeroBannerCarousel from "@/components/home/HeroBannerCarousel";
import CategoryHighlightTiles from "@/components/home/CategoryHighlightTiles";
import AdvertisingTiles from "@/components/home/AdvertisingTiles";
import TrustBadges from "@/components/home/TrustBadges";
import DailyDealsSection from "@/components/home/DailyDealsSection";
import ProductCard from "@/components/ProductCard";
import { useQuery } from "@tanstack/react-query";

export default function StickyHeaderTestPage() {
  // Fetch some test products for display
  const { data: products = [] } = useQuery({
    queryKey: ['/api/products'],
  });

  return (
    <MainEcommerceLayout layoutType="full" subtitle="Test">
      <div className="space-y-10">
        {/* Hero Section */}
        <HeroBannerCarousel />
        
        {/* Category Highlights */}
        <div className="max-w-[1500px] mx-auto px-4">
          <CategoryHighlightTiles />
        </div>

        {/* Daily Deals Section */}
        <div className="max-w-[1500px] mx-auto px-4">
          <DailyDealsSection />
        </div>
        
        {/* Featured Products Section */}
        <div className="max-w-[1500px] mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6 text-center">Featured Products</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {(products as any[]).slice(0, 10).map((product: any) => (
              <ProductCard 
                key={product.id}
                product={product}
                wishlistProducts={[]}
                compareProducts={[]}
                notificationProducts={[]}
                actualWishlistProducts={[]}
                onToggleWishlist={() => {}}
                onToggleCompare={() => {}}
                onToggleNotification={() => {}}
                onQuickView={() => {}}
              />
            ))}
          </div>
        </div>

        {/* Advertising Tiles */}
        <div className="max-w-[1500px] mx-auto px-4">
          <AdvertisingTiles />
        </div>

        {/* Trust Badges */}
        <div className="max-w-[1500px] mx-auto px-4">
          <TrustBadges />
        </div>

        {/* Sticky Header Test Notice */}
        <div className="max-w-[1500px] mx-auto px-4">
          <div className="bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20 p-6 rounded-lg border border-violet-200 dark:border-violet-700">
            <h3 className="text-lg font-semibold mb-3 text-violet-800 dark:text-violet-200">🧪 Sticky Header Test Page</h3>
            <div className="space-y-2 text-sm text-violet-700 dark:text-violet-300">
              <p><strong>Purpose:</strong> This page demonstrates the full sticky header layout with real homepage components.</p>
              <p><strong>What to Test:</strong> Scroll up and down to verify that all header sections remain fixed at the top:</p>
              <ul className="list-disc ml-6 space-y-1">
                <li><strong>HeaderUtility</strong> - Top utility bar with location, phone, email</li>
                <li><strong>MainNavbar</strong> - Main navigation with logo, search, and actions</li>
                <li><strong>SubNavbar</strong> - Category navigation and breadcrumbs</li>
              </ul>
              <p><strong>Expected Result:</strong> All three header sections should stick together and remain visible during scroll.</p>
            </div>
          </div>
        </div>

        {/* Extended Content Area for Thorough Testing */}
        <div className="max-w-[1500px] mx-auto px-4">
          <div className="bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 p-8 rounded-lg min-h-[600px]">
            <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200">Extended Scroll Area</h3>
            <div className="space-y-6 text-gray-700 dark:text-gray-300">
              <p>Continue scrolling to thoroughly test the sticky header behavior. This extended content area ensures you can scroll enough to see the sticky header in action.</p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-gray-700 p-4 rounded">
                  <h4 className="font-semibold mb-2">Test Checklist:</h4>
                  <ul className="text-sm space-y-1">
                    <li>✓ Header stays at top during scroll</li>
                    <li>✓ All three sections remain visible</li>
                    <li>✓ Content properly offset from header</li>
                    <li>✓ No overlapping content issues</li>
                  </ul>
                </div>
                <div className="bg-white dark:bg-gray-700 p-4 rounded">
                  <h4 className="font-semibold mb-2">Components Loaded:</h4>
                  <ul className="text-sm space-y-1">
                    <li>✓ HeroBannerCarousel</li>
                    <li>✓ CategoryHighlightTiles</li>
                    <li>✓ DailyDealsSection</li>
                    <li>✓ ProductCard Grid</li>
                    <li>✓ AdvertisingTiles</li>
                    <li>✓ TrustBadges</li>
                  </ul>
                </div>
              </div>
              
              <div className="pt-8">
                <h4 className="font-semibold mb-3">Performance Notes:</h4>
                <p className="text-sm">This page loads real product data and demonstrates the production layout structure. The sticky header should maintain smooth scrolling performance across all sections.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}