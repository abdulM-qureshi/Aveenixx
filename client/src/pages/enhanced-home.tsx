import HeaderUtility from "@/components/layout/HeaderUtility";
import StickyHeader from "@/components/home/StickyHeader";
import Footer from "@/components/layout/Footer";
import SidebarCategories from "@/components/home/SidebarCategories";
import ProductGrid from "@/components/home/ProductGrid";
import FloatingCart from "@/components/home/FloatingCart";
import HeroBannerCarousel from "@/components/home/HeroBannerCarousel";
import CountdownTimer from "@/components/home/CountdownTimer";
import CategoryHighlightTiles from "@/components/home/CategoryHighlightTiles";
import AdvertisingTiles from "@/components/home/AdvertisingTiles";



export default function EnhancedHome() {
  return (
    <div className="bg-white text-gray-900 dark:bg-gray-900 dark:text-white transition-colors duration-300">
      {/* Fixed Elements */}
      <FloatingCart />
      
      {/* Header Section */}
      <HeaderUtility />
      <StickyHeader />
      
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex gap-6">
          <SidebarCategories />
          <div className="flex-1">
            {/* Enhanced Hero Section */}
            <HeroBannerCarousel />
          </div>
        </div>
        
        {/* Advertising Tiles - Full Width Below Hero */}
        <AdvertisingTiles />
        
        <div className="flex gap-6">
          <div className="w-64 flex-shrink-0">
            {/* Empty space to align with sidebar */}
          </div>
          <div className="flex-1">
            {/* Category Tiles */}
            <CategoryHighlightTiles />
            
            {/* Countdown Timer */}
            <div className="mb-6">
              <CountdownTimer />
            </div>
            
            {/* Product Grid with enhanced hover effects */}
            <ProductGrid />
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}