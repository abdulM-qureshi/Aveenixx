import { useState, useEffect } from 'react';
import { ArrowUp, Eye, Heart, Scale, Star } from 'lucide-react';
import HeaderUtility from "@/components/layout/HeaderUtility";
import StickyHeader from "@/components/home/StickyHeader";
import Footer from "@/components/layout/Footer";
import SidebarCategories from "@/components/home/SidebarCategories";
import ProductGrid from "@/components/home/ProductGrid";
import HeroBannerCarousel from "@/components/home/HeroBannerCarousel";
import CountdownTimer from "@/components/home/CountdownTimer";
import CategoryHighlightTiles from "@/components/home/CategoryHighlightTiles";
import AdvertisingTiles from "@/components/home/AdvertisingTiles";
import TrustBadges from "@/components/home/TrustBadges";
import DailyDealsSection from "@/components/home/DailyDealsSection";
import SmartphonesSection from "@/components/home/SmartphonesSection";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";

// Enhanced Product Card with advanced optimizations
function TestProductCard({ product, index }: { product: any, index: number }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const { elementRef, hasIntersected } = useIntersectionObserver({ threshold: 0.1 });

  return (
    <div 
      ref={elementRef}
      className={`bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden group cursor-pointer transform hover:-translate-y-2 hover:scale-105 ${
        hasIntersected ? 'animate-in slide-in-from-bottom-4' : 'opacity-0'
      }`}
      style={{ animationDelay: `${index * 100}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden">
        {/* Enhanced loading placeholder */}
        {!imageLoaded && hasIntersected && (
          <div className="w-full h-48 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-pulse bg-[length:200%_100%] animate-shimmer"></div>
        )}
        
        {/* Image with parallax effect */}
        {hasIntersected && (
          <div className="relative overflow-hidden">
            <img 
              src={product.imageUrl} 
              alt={product.name}
              loading="lazy"
              onLoad={() => setImageLoaded(true)}
              className={`w-full h-48 object-cover transition-all duration-700 ${
                isHovered ? 'scale-110 brightness-105' : 'scale-100'
              } ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            />
            {/* Gradient overlay on hover */}
            <div className={`absolute inset-0 bg-gradient-to-t from-black/20 to-transparent transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`} />
          </div>
        )}

        {/* Enhanced action buttons */}
        <div className={`absolute top-3 right-3 flex flex-col gap-2 transition-all duration-300 ${
          isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
        }`}>
          <button className="bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all group/btn">
            <Heart className="w-4 h-4 text-gray-600 group-hover/btn:text-red-500 transition-colors" />
          </button>
          <button className="bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all group/btn">
            <Eye className="w-4 h-4 text-gray-600 group-hover/btn:text-blue-500 transition-colors" />
          </button>
          <button className="bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all group/btn">
            <Scale className="w-4 h-4 text-gray-600 group-hover/btn:text-green-500 transition-colors" />
          </button>
        </div>

        {/* Quick add to cart */}
        <button className={`absolute bottom-3 left-3 right-3 bg-yellow-400 text-gray-900 py-2 px-4 rounded-lg font-semibold transition-all duration-300 ${
          isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        } hover:bg-yellow-500 hover:scale-105 active:scale-95`}>
          Quick Add to Cart
        </button>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-sm mb-2 text-gray-900 dark:text-white line-clamp-2">
          {product.name}
        </h3>
        <div className="flex items-center mb-2">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-3 h-3 ${i < Math.floor(parseFloat(product.rating)) ? 'fill-current' : ''}`} />
            ))}
          </div>
          <span className="text-xs text-gray-500 ml-2">({product.reviewCount})</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-gray-900 dark:text-white">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
            )}
          </div>
          {product.isOnSale && (
            <span className="text-xs bg-red-500 text-white px-2 py-1 rounded-full">
              -{product.discountPercentage}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// Sticky search bar component
function StickySearchBar({ isVisible }: { isVisible: boolean }) {
  const [searchQuery, setSearchQuery] = useState('');
  
  return (
    <div className={`fixed top-0 left-0 right-0 z-50 bg-white dark:bg-gray-800 shadow-lg transition-all duration-300 ${
      isVisible ? 'translate-y-0' : '-translate-y-full'
    }`}>
      <div className="max-w-4xl mx-auto p-4">
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>
          <button className="bg-yellow-400 text-gray-900 px-6 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition-colors">
            Search
          </button>
        </div>
      </div>
    </div>
  );
}

// Back to top button
function BackToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.pageYOffset > 300);
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 bg-yellow-400 text-gray-900 p-3 rounded-full shadow-lg hover:bg-yellow-500 hover:scale-110 transition-all duration-300 z-50 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}

// Recently viewed products strip
function RecentlyViewedStrip() {
  const recentProducts = [
    { id: 1, name: "iPhone 15 Pro", image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=200&h=200&fit=crop", price: "$999" },
    { id: 2, name: "MacBook Air", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200&h=200&fit=crop", price: "$1199" },
    { id: 3, name: "AirPods Pro", image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=200&h=200&fit=crop", price: "$249" },
    { id: 4, name: "iPad Pro", image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=200&h=200&fit=crop", price: "$799" },
  ];

  return (
    <div className="bg-gray-50 dark:bg-gray-900 py-6 mb-8">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Recently Viewed</h2>
        <div className="flex space-x-4 overflow-x-auto pb-2">
          {recentProducts.map((product) => (
            <div key={product.id} className="flex-shrink-0 bg-white dark:bg-gray-800 rounded-lg p-3 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded mb-2" />
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate w-20">{product.name}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">{product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HomepageTest() {
  const [scrollY, setScrollY] = useState(0);
  const [showStickySearch, setShowStickySearch] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      setShowStickySearch(window.scrollY > 200);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mock products for testing
  const mockProducts = [
    { id: 1, name: "iPhone 15 Pro Max", imageUrl: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop", price: "999", originalPrice: "1099", rating: "4.8", reviewCount: "2,341", isOnSale: true, discountPercentage: "9" },
    { id: 2, name: "MacBook Air M2", imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop", price: "1199", rating: "4.9", reviewCount: "1,876" },
    { id: 3, name: "AirPods Pro 2", imageUrl: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400&h=400&fit=crop", price: "249", rating: "4.7", reviewCount: "3,256" },
    { id: 4, name: "iPad Pro 12.9", imageUrl: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&h=400&fit=crop", price: "799", rating: "4.8", reviewCount: "1,543" },
    { id: 5, name: "Apple Watch Ultra", imageUrl: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400&h=400&fit=crop", price: "599", rating: "4.6", reviewCount: "987" },
    { id: 6, name: "HomePod mini", imageUrl: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400&h=400&fit=crop", price: "99", rating: "4.5", reviewCount: "2,134" },
  ];

  return (
    <div className="bg-white text-gray-900 dark:bg-gray-900 dark:text-white transition-colors duration-300">
      {/* Header Section - Same as main page */}
      <div className="sticky top-0 z-50">
        <HeaderUtility />
        <StickyHeader />
      </div>
      
      {/* Sticky Search Bar */}
      <StickySearchBar isVisible={showStickySearch} />
      
      {/* Main Content - Exact copy of main page structure */}
      <div className="mx-auto px-4 py-6 md:py-8" style={{ maxWidth: '1500px' }}>
        <div className="flex gap-6 lg:gap-8">
          <SidebarCategories />
          <div className="flex-1 space-y-8">
            {/* Enhanced Hero Section with Parallax */}
            <div className="relative" style={{ transform: `translateY(${scrollY * 0.3}px)` }}>
              <HeroBannerCarousel />
            </div>
            
            {/* Recently Viewed Strip */}
            <RecentlyViewedStrip />
            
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
            
            {/* Original Product Grid */}
            <ProductGrid />
            
            {/* Test Enhanced Products Section */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Test Enhanced Products</h2>
                <span className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full">Testing Mode</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockProducts.map((product, index) => (
                  <TestProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <Footer />
      
      {/* Back to Top Button */}
      <BackToTopButton />
    </div>
  );
}