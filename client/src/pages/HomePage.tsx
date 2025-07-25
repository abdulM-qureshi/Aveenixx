import MobileOptimizedNavbar from "@/components/layout/MobileOptimizedNavbar";
import HeaderUtility from "@/components/layout/HeaderUtility";
import MainNavbar from "@/components/layout/MainNavbar";
import SubNavbar from "@/components/layout/SubNavbar";
import Footer from "@/components/layout/Footer";

import ProductCard from "@/components/ProductCard";
import HeroBannerCarousel from "@/components/home/HeroBannerCarousel";
import CategoryHighlightTiles from "@/components/home/CategoryHighlightTiles";
import AdvertisingTiles from "@/components/home/AdvertisingTiles";
import TrustBadges from "@/components/home/TrustBadges";
import { useQuery } from "@tanstack/react-query";
import { useIsMobile } from "@/hooks/use-mobile";
import { useState, useEffect } from "react";
import { Zap, Shirt, Home } from "lucide-react";

// Reusable section header component
const SectionHeader = ({ title, icon: Icon, viewAllLink = "#" }: { title: string; icon: any; viewAllLink?: string }) => (
  <div className="flex justify-between items-center mb-6">
    <div className="relative flex items-center gap-3">
      <div className="p-2 rounded-lg" style={{ backgroundColor: 'var(--primary-color)' }}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white pb-1">{title}</h2>
        <div className="w-16 h-1 rounded-full" style={{ backgroundColor: 'var(--primary-color)' }}></div>
      </div>
    </div>
    <a href={viewAllLink} className="hover-color-text text-sm font-medium">View All →</a>
  </div>
);

// Category-based product section component
const CategoryProductSection = ({ 
  title, 
  icon, 
  categorySlug, 
  isMobile, 
  viewAllLink,
  wishlistProducts,
  compareProducts,
  notificationProducts,
  actualWishlistProducts,
  onToggleWishlist,
  onToggleCompare,
  onToggleNotification,
  onToggleActualWishlist
}: { 
  title: string; 
  icon: any; 
  categorySlug: string; 
  isMobile: boolean; 
  viewAllLink: string;
  wishlistProducts: string[];
  compareProducts: string[];
  notificationProducts: string[];
  actualWishlistProducts: string[];
  onToggleWishlist: (productId: string) => void;
  onToggleCompare: (productId: string) => void;
  onToggleNotification: (productId: string) => void;
  onToggleActualWishlist: (productId: string) => void;
}) => {
  // Fetch products for specific category
  const { data: categoryProducts = [], isLoading } = useQuery({
    queryKey: [`/api/products/category/${categorySlug}`],
    queryFn: async () => {
      const response = await fetch(`/api/products?category=${categorySlug}&limit=10`);
      if (!response.ok) throw new Error('Failed to fetch category products');
      return response.json();
    },
  });

  return (
    <section>
      <SectionHeader title={title} icon={icon} viewAllLink={viewAllLink} />
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-6">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-lg p-4 animate-pulse">
              <div className="aspect-square bg-gray-200 dark:bg-gray-700 rounded-md mb-3"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-6">
          {categoryProducts.slice(0, isMobile ? 4 : 5).map((product: any) => (
            <ProductCard 
              key={product.id} 
              product={product}
              wishlistProducts={wishlistProducts}
              compareProducts={compareProducts}
              notificationProducts={notificationProducts}
              actualWishlistProducts={actualWishlistProducts}
              onToggleWishlist={onToggleWishlist}
              onToggleCompare={onToggleCompare}
              onToggleNotification={onToggleNotification}
              onToggleActualWishlist={onToggleActualWishlist}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default function HomePage() {
  const isMobile = useIsMobile();
  const [isActualMobile, setIsActualMobile] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);

  // State management for ProductCard icons
  const [wishlistProducts, setWishlistProducts] = useState<string[]>([]);
  const [compareProducts, setCompareProducts] = useState<string[]>([]);
  const [notificationProducts, setNotificationProducts] = useState<string[]>([]);
  const [actualWishlistProducts, setActualWishlistProducts] = useState<string[]>([]);

  // Handler functions for ProductCard interactions
  const toggleWishlist = (productId: string) => {
    setWishlistProducts(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const toggleCompare = (productId: string) => {
    setCompareProducts(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const toggleNotification = (productId: string) => {
    setNotificationProducts(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const toggleActualWishlist = (productId: string) => {
    setActualWishlistProducts(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  // Fetch real products from API for Recently Added section
  const { data: recentProducts = [], isLoading: isLoadingRecent } = useQuery({
    queryKey: ['/api/products/recent'],
    queryFn: async () => {
      const response = await fetch('/api/products?limit=10&sortBy=newest');
      if (!response.ok) throw new Error('Failed to fetch recent products');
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
            <SubNavbar 
              isCategoriesOpen={isCategoriesOpen} 
              setIsCategoriesOpen={setIsCategoriesOpen} 
            />
          </div>
        </>
      )}
      
      <div className="bg-white text-gray-900 dark:bg-gray-900 dark:text-white transition-colors duration-300 overflow-x-hidden">
        {/* Main Content */}
        <div className={`mx-auto px-3 md:px-4 py-3 md:py-6 max-w-full md:max-w-1500 ${isActualMobile ? 'pt-[86px] pb-20' : ''}`}>
          <div className="flex flex-col lg:flex-row gap-4 md:gap-6 lg:gap-8">
            <main className="flex-1 space-y-4 md:space-y-8 w-full lg:w-auto">
              <HeroBannerCarousel isCategoriesOpen={isCategoriesOpen} />
              
              <div className="-mt-6 md:-mt-12">
                <AdvertisingTiles />
              </div>
              
              <TrustBadges />
              <CategoryHighlightTiles />
              
              {/* Recently Added Section */}
              <section>
                <SectionHeader title="Recently Added" icon={Zap} viewAllLink="/shop" />
                {isLoadingRecent ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-6">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="bg-white dark:bg-gray-800 rounded-lg p-4 animate-pulse">
                        <div className="aspect-square bg-gray-200 dark:bg-gray-700 rounded-md mb-3"></div>
                        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
                        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-6">
                    {recentProducts.slice(0, isMobile ? 4 : 5).map((product: any) => (
                      <ProductCard 
                        key={product.id} 
                        product={product}
                        wishlistProducts={wishlistProducts}
                        compareProducts={compareProducts}
                        notificationProducts={notificationProducts}
                        actualWishlistProducts={actualWishlistProducts}
                        onToggleWishlist={toggleWishlist}
                        onToggleCompare={toggleCompare}
                        onToggleNotification={toggleNotification}
                        onToggleActualWishlist={toggleActualWishlist}
                      />
                    ))}
                  </div>
                )}
              </section>

              {/* Category-Based Product Sections */}
              <CategoryProductSection 
                title="🔥 Trending in Electronics"
                icon={Zap}
                categorySlug="electronics"
                isMobile={isMobile}
                viewAllLink="/category/electronics"
                wishlistProducts={wishlistProducts}
                compareProducts={compareProducts}
                notificationProducts={notificationProducts}
                actualWishlistProducts={actualWishlistProducts}
                onToggleWishlist={toggleWishlist}
                onToggleCompare={toggleCompare}
                onToggleNotification={toggleNotification}
                onToggleActualWishlist={toggleActualWishlist}
              />
              
              <CategoryProductSection 
                title="💅 Fashion Deals"
                icon={Shirt}
                categorySlug="fashion"
                isMobile={isMobile}
                viewAllLink="/category/fashion"
                wishlistProducts={wishlistProducts}
                compareProducts={compareProducts}
                notificationProducts={notificationProducts}
                actualWishlistProducts={actualWishlistProducts}
                onToggleWishlist={toggleWishlist}
                onToggleCompare={toggleCompare}
                onToggleNotification={toggleNotification}
                onToggleActualWishlist={toggleActualWishlist}
              />
              
              <CategoryProductSection 
                title="🏠 Home & Lifestyle"
                icon={Home}
                categorySlug="home-garden"
                isMobile={isMobile}
                viewAllLink="/category/home-garden"
                wishlistProducts={wishlistProducts}
                compareProducts={compareProducts}
                notificationProducts={notificationProducts}
                actualWishlistProducts={actualWishlistProducts}
                onToggleWishlist={toggleWishlist}
                onToggleCompare={toggleCompare}
                onToggleNotification={toggleNotification}
                onToggleActualWishlist={toggleActualWishlist}
              />
            </main>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}