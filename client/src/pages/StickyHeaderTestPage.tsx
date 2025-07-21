// client/src/pages/StickyHeaderTestPage.tsx
import React from "react";
import MainEcommerceLayout from "@/components/layout/MainEcommerceLayout";
import HeroBannerCarousel from "@/components/home/HeroBannerCarousel";
import CategoryHighlightTiles from "@/components/home/CategoryHighlightTiles";
import AdvertisingTiles from "@/components/home/AdvertisingTiles";
import TrustBadges from "@/components/home/TrustBadges";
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

        {/* Additional scrollable content for testing */}
        <div className="max-w-[1500px] mx-auto px-4">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-8 rounded-lg">
            <h3 className="text-xl font-semibold mb-4">Sticky Header Test</h3>
            <p className="mb-4">This page demonstrates the full sticky header layout with real homepage components.</p>
            <p>Scroll up and down to verify that all header sections (HeaderUtility + MainNavbar + SubNavbar) remain fixed at the top.</p>
          </div>
        </div>

        {/* More test content for scrolling */}
        <div className="h-[800px] bg-gradient-to-b from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 max-w-[1500px] mx-auto px-4">
          <div className="p-8">
            <h3 className="text-lg font-semibold mb-4">Extended Content Area</h3>
            <p>Continue scrolling to thoroughly test the sticky header behavior...</p>
          </div>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}