import { mockProducts, recentProducts, recentlyViewedProducts, featuredProducts } from "@/lib/products";
import ProductCard from "./ProductCard";
import { useIsMobile } from "@/hooks/use-mobile";
import { Heart, Eye, Scale } from "lucide-react";

export default function ProductGrid() {
  const isMobile = useIsMobile();
  
  const getIconForCategory = (category: string) => {
    const icons: { [key: string]: string } = {
      "Tablets": "fas fa-tablet-alt",
      "Cameras": "fas fa-camera",
      "Gaming": "fas fa-gamepad",
      "TVs": "fas fa-tv",
      "Monitors": "fas fa-desktop",
      "Networking": "fas fa-router",
    };
    return icons[category] || "fas fa-box";
  };

  return (
    <div className="space-y-8">
      {/* Laptops Section */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <div className="relative">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white pb-3 leading-tight">Laptops</h2>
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

      {/* Gaming Accessories Section */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <div className="relative">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white pb-3 leading-tight">Gaming Accessories</h2>
            <div className="absolute bottom-0 left-0 w-full h-1 rounded-full" style={{ backgroundColor: 'var(--primary-color)' }}></div>
          </div>
          <a href="#" className="hover-color-text text-sm font-medium">View All →</a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
          {recentProducts.slice(6, isMobile ? 10 : 12).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Recommended Section */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <div className="relative">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white pb-3 leading-tight">Recommended</h2>
            <div className="absolute bottom-0 left-0 w-full h-1 rounded-full" style={{ backgroundColor: 'var(--primary-color)' }}></div>
          </div>
          <a href="#" className="hover-color-text text-sm font-medium">View All →</a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
          {mockProducts.slice(0, isMobile ? 4 : 6).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Recently Viewed Section */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <div className="relative">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white pb-3 leading-tight">Recently Viewed</h2>
            <div className="absolute bottom-0 left-0 w-full h-1 rounded-full" style={{ backgroundColor: 'var(--primary-color)' }}></div>
          </div>
          <a href="#" className="hover-color-text text-sm font-medium">View All →</a>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
          {recentlyViewedProducts.slice(0, isMobile ? 6 : 6).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>


    </div>
  );
}
