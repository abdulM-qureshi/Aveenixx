import HeaderUtility from "@/components/layout/HeaderUtility";
import StickyHeader from "@/components/home/StickyHeader";
import Footer from "@/components/layout/Footer";
import SidebarCategories from "@/components/home/SidebarCategories";
import ProductGrid from "@/components/home/ProductGrid";
import NewsletterBanner from "@/components/home/NewsletterBanner";
import FloatingCart from "@/components/home/FloatingCart";
import HeroBannerCarousel from "@/components/home/HeroBannerCarousel";
import CountdownTimer from "@/components/home/CountdownTimer";
import CategoryHighlightTiles from "@/components/home/CategoryHighlightTiles";
import PaymentTrustBadges from "@/components/home/PaymentTrustBadges";
import TestimonialsCarousel from "@/components/home/TestimonialsCarousel";

export default function EnhancedHome() {
  return (
    <div className="bg-white text-gray-900 dark:bg-gray-900 dark:text-white transition-colors duration-300">
      {/* Fixed Elements */}
      <FloatingCart />
      
      {/* Header Section */}
      <HeaderUtility />
      <StickyHeader />
      
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-6">
          <SidebarCategories />
          <div className="flex-1">
            {/* Enhanced Hero Section */}
            <HeroBannerCarousel />
            
            {/* Category Tiles */}
            <CategoryHighlightTiles />
            
            {/* Countdown Timer */}
            <div className="mb-8">
              <CountdownTimer />
            </div>
            
            {/* Product Grid with enhanced hover effects */}
            <ProductGrid />
          </div>
        </div>
      </div>
      
      {/* Trust & Payment Section */}
      <PaymentTrustBadges />
      
      {/* Customer Testimonials */}
      <TestimonialsCarousel />
      
      {/* Newsletter Signup */}
      <NewsletterBanner />
      
      {/* Footer */}
      <Footer />
    </div>
  );
}