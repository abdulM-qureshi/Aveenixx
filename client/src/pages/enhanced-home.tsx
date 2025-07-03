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
      <div className="sticky top-0 z-50">
        <HeaderUtility />
        <StickyHeader />
      </div>
      
      {/* Main Content */}
      <div className="mx-auto px-2 md:px-4 py-3 md:py-5" style={{ maxWidth: '1500px' }}>
        <div className="flex gap-6">
          <SidebarCategories />
          <div className="flex-1 space-y-4 md:space-y-6">
            {/* Enhanced Hero Section */}
            <HeroBannerCarousel />
            
            {/* Advertising Tiles */}
            <AdvertisingTiles />
            
            {/* Trust Badges */}
            <TrustBadges />
            
            {/* Category Tiles */}
            <CategoryHighlightTiles />
            
            {/* Daily Deals Section */}
            <DailyDealsSection />
            
            {/* Smartphones Section */}
            <SmartphonesSection />
            
            {/* Product Grid */}
            <ProductGrid />
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}