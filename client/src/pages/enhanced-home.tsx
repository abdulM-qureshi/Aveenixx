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
import TrustBadges from "@/components/home/TrustBadges";
import DailyDealsSection from "@/components/home/DailyDealsSection";
import SmartphonesSection from "@/components/home/SmartphonesSection";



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
            
            {/* Advertising Tiles - Right after hero banner */}
            <AdvertisingTiles />
            
            {/* Trust Badges */}
            <TrustBadges />
            
            {/* Daily Deals Section */}
            <DailyDealsSection />
            
            {/* Smartphones Section */}
            <SmartphonesSection />
            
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