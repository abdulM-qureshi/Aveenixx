import { mockProducts, recentProducts, recentlyViewedProducts } from "@/lib/products";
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
      {/* Just For You Section */}
      <div>
        <div className="flex justify-between items-center mb-5">
          <div className="relative">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white pb-2 leading-tight">Just For You</h2>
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

      {/* Recently Added Section */}
      <div>
        <div className="flex justify-between items-center mb-5">
          <div className="relative">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white pb-2 leading-tight">Recently Added</h2>
            <div className="absolute bottom-0 left-0 w-full h-1 rounded-full" style={{ backgroundColor: 'var(--primary-color)' }}></div>
          </div>
          <a href="#" className="hover-color-text text-sm font-medium">View All →</a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
          {recentProducts.slice(0, isMobile ? 6 : 6).map((product) => (
            <div key={product.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-4 text-center group transform hover:-translate-y-1">
              <div className="h-24 rounded mb-2 overflow-hidden relative">
                <img 
                  src={product.imageUrl} 
                  alt={product.name} 
                  className="w-full h-full object-cover rounded group-hover:scale-110 transition-transform duration-500" 
                />
                {/* Wishlist Button */}
                <button className="absolute top-1 left-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white dark:bg-gray-800 p-1.5 rounded-full shadow-md hover:bg-gray-50 dark:hover:bg-gray-700 z-10" title="Add to Wishlist">
                  <Heart className="w-3.5 h-3.5 hover-color-text" />
                </button>
                
                {/* Quick View and Compare Icons */}
                <div className="absolute top-1/2 right-1 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                  <div className="flex flex-col gap-1">
                    <button className="bg-white dark:bg-gray-800 p-1.5 rounded-full shadow-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors" title="Quick View">
                      <Eye className="w-3.5 h-3.5 text-gray-600 dark:text-gray-300" />
                    </button>
                    <button className="bg-white dark:bg-gray-800 p-1.5 rounded-full shadow-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors" title="Compare">
                      <Scale className="w-3.5 h-3.5 text-gray-600 dark:text-gray-300" />
                    </button>
                  </div>
                </div>
              </div>
              <h4 className="text-xs font-medium mb-1">{product.name}</h4>
              <p className="text-sm font-bold hover-color-text">${product.price}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recently Viewed Section */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <div className="relative">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white pb-2 leading-tight">Recently Viewed</h2>
            <div className="absolute bottom-0 left-0 w-full h-1 rounded-full" style={{ backgroundColor: 'var(--primary-color)' }}></div>
          </div>
          <a href="#" className="hover-color-text font-medium">View All →</a>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
          {recentlyViewedProducts.slice(0, isMobile ? 6 : 6).map((product) => (
            <div key={product.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-4 text-center group transform hover:-translate-y-1">
              <div className="h-24 rounded mb-2 overflow-hidden relative">
                <img 
                  src={product.imageUrl} 
                  alt={product.name} 
                  className="w-full h-full object-cover rounded group-hover:scale-110 transition-transform duration-500" 
                />
                {/* Wishlist Button */}
                <button className="absolute top-1 left-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white dark:bg-gray-800 p-1.5 rounded-full shadow-md hover:bg-gray-50 dark:hover:bg-gray-700 z-10" title="Add to Wishlist">
                  <Heart className="w-3.5 h-3.5 hover-color-text" />
                </button>
                
                {/* Quick View and Compare Icons */}
                <div className="absolute top-1/2 right-1 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                  <div className="flex flex-col gap-1">
                    <button className="bg-white dark:bg-gray-800 p-1.5 rounded-full shadow-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors" title="Quick View">
                      <Eye className="w-3.5 h-3.5 text-gray-600 dark:text-gray-300" />
                    </button>
                    <button className="bg-white dark:bg-gray-800 p-1.5 rounded-full shadow-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors" title="Compare">
                      <Scale className="w-3.5 h-3.5 text-gray-600 dark:text-gray-300" />
                    </button>
                  </div>
                </div>
              </div>
              <h4 className="text-xs font-medium mb-1">{product.name}</h4>
              <p className="text-sm font-bold hover-color-text">${product.price}</p>
            </div>
          ))}
        </div>
      </div>


    </div>
  );
}
