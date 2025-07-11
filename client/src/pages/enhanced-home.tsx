import MobileOptimizedNavbar from "@/components/layout/MobileOptimizedNavbar";
import HeaderUtility from "@/components/layout/HeaderUtility";
import MainNavbar from "@/components/layout/MainNavbar";
import SubNavbar from "@/components/layout/SubNavbar";
import Footer from "@/components/layout/Footer";
import SidebarCategories from "@/components/home/SidebarCategories";
import ProductGrid from "@/components/home/ProductGrid";
import ProductCard from "@/components/home/ProductCard";

import HeroBannerCarousel from "@/components/home/HeroBannerCarousel";
import CountdownTimer from "@/components/home/CountdownTimer";
import CategoryHighlightTiles from "@/components/home/CategoryHighlightTiles";
import AdvertisingTiles from "@/components/home/AdvertisingTiles";
import TrustBadges from "@/components/home/TrustBadges";
import DailyDealsSection from "@/components/home/DailyDealsSection";
import SmartphonesSection from "@/components/home/SmartphonesSection";
import { recentProducts } from "@/lib/products";
import { useIsMobile } from "@/hooks/use-mobile";
import { useState, useEffect } from "react";

export default function EnhancedHome() {
  const isMobile = useIsMobile();
  const [isActualMobile, setIsActualMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsActualMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Mobile or Desktop Navigation */}
      {isActualMobile ? (
        <MobileOptimizedNavbar />
      ) : (
        <>
          <HeaderUtility />
          <div className="sticky top-0 z-40 bg-white dark:bg-gray-900">
            <MainNavbar />
            <SubNavbar />
          </div>
        </>
      )}
      
      <div className="bg-white text-gray-900 dark:bg-gray-900 dark:text-white transition-colors duration-300 overflow-x-hidden">
        {/* Main Content - Add padding top for fixed header */}
        <div className={`mx-auto px-4 py-6 md:py-8 max-w-full md:max-w-1500 ${isActualMobile ? 'pt-[136px]' : ''}`}>
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            <SidebarCategories />
            <div className="flex-1 space-y-8 w-full lg:w-auto">
              {/* Enhanced Hero Section */}
              <HeroBannerCarousel />
              
              {/* Advertising Tiles - Reduced spacing to align with sidebar */}
              <div className="-mt-10">
                <AdvertisingTiles />
              </div>
              
              {/* Trust Badges */}
              <TrustBadges />
              
              {/* Category Tiles */}
              <CategoryHighlightTiles />
              
              {/* Recently Added Section */}
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div className="relative">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white pb-3 leading-tight">Recently Added</h2>
                    <div className="absolute bottom-0 left-0 w-full h-1 rounded-full" style={{ backgroundColor: 'var(--primary-color)' }}></div>
                  </div>
                  <a href="#" className="hover-color-text text-sm font-medium">View All →</a>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
                  {recentProducts.slice(0, isMobile ? 4 : 6).map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>

              {/* Daily Deals Section */}
              <DailyDealsSection />
              
              {/* Smartphones Section */}
              <SmartphonesSection />
              
              {/* Product Grid */}
              <ProductGrid />
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}