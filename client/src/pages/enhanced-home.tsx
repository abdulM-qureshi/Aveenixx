import MobileOptimizedNavbar from "@/components/layout/MobileOptimizedNavbar";
import HeaderUtility from "@/components/layout/HeaderUtility";
import MainNavbar from "@/components/layout/MainNavbar";
import SubNavbar from "@/components/layout/SubNavbar";
import Footer from "@/components/layout/Footer";
import SidebarCategories from "@/components/home/SidebarCategories";
import ProductGrid from "@/components/home/ProductGrid";
import ProductCard from "@/components/home/ProductCard";
import HeroBannerCarousel from "@/components/home/HeroBannerCarousel";
import CategoryHighlightTiles from "@/components/home/CategoryHighlightTiles";
import AdvertisingTiles from "@/components/home/AdvertisingTiles";
import TrustBadges from "@/components/home/TrustBadges";
import DailyDealsSection from "@/components/home/DailyDealsSection";
import SmartphonesSection from "@/components/home/SmartphonesSection";
import { recentProducts } from "@/lib/products";
import { useQuery } from "@tanstack/react-query";
import { useIsMobile } from "@/hooks/use-mobile";
import { useState, useEffect } from "react";

export default function EnhancedHome() {
  const isMobile = useIsMobile();
  const [isActualMobile, setIsActualMobile] = useState(false);

  // Fetch real products from API
  const { data: products = [], isLoading } = useQuery({
    queryKey: ['/api/products'],
    queryFn: async () => {
      const response = await fetch('/api/products?limit=20');
      if (!response.ok) throw new Error('Failed to fetch products');
      return response.json();
    },
  });

  // Fetch real categories from API
  const { data: categories = [] } = useQuery({
    queryKey: ['/api/categories'],
    queryFn: async () => {
      const response = await fetch('/api/categories');
      if (!response.ok) throw new Error('Failed to fetch categories');
      return response.json();
    },
  });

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
        {/* Main Content */}
        <div className={`mx-auto px-3 md:px-4 py-3 md:py-6 max-w-full md:max-w-1500 ${isActualMobile ? 'pt-[86px] pb-20' : ''}`}>
          <div className="flex flex-col lg:flex-row gap-4 md:gap-6 lg:gap-8">
            <SidebarCategories />
            <main className="flex-1 space-y-4 md:space-y-8 w-full lg:w-auto">
              <HeroBannerCarousel />
              
              <div className="-mt-6 md:-mt-12">
                <AdvertisingTiles />
              </div>
              
              <TrustBadges />
              <CategoryHighlightTiles />
              
              <section>
                <div className="flex justify-between items-center mb-6">
                  <div className="relative">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white pb-3">Recently Added</h2>
                    <div className="absolute bottom-0 left-0 w-full h-1 rounded-full" style={{ backgroundColor: 'var(--primary-color)' }}></div>
                  </div>
                  <a href="/shop" className="hover-color-text text-sm font-medium">View All →</a>
                </div>
                {isLoading ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="bg-white dark:bg-gray-800 rounded-lg p-4 animate-pulse">
                        <div className="aspect-square bg-gray-200 dark:bg-gray-700 rounded-md mb-3"></div>
                        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
                        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
                    {products.slice(0, isMobile ? 4 : 6).map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                )}
              </section>

              <DailyDealsSection />
              <SmartphonesSection />
              <ProductGrid />
            </main>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}