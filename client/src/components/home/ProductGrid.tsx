import { mockProducts, recentProducts, recentlyViewedProducts } from "@/lib/products";
import ProductCard from "./ProductCard";

export default function ProductGrid() {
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
    <div className="flex-1">
      {/* Just For You Section */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <div className="relative">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white pb-2">Just For You</h2>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-yellow-400 rounded-full"></div>
          </div>
          <a href="#" className="text-orange-500 hover:text-orange-600 font-medium">View All →</a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {mockProducts.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Brand Scroller */}
      <div className="mb-8">
        <div className="flex items-center space-x-12 py-4 overflow-x-auto scrollbar-hide px-4">
          <span className="text-lg font-semibold text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors cursor-pointer whitespace-nowrap min-w-fit">Microsoft</span>
          <span className="text-lg font-semibold text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors cursor-pointer whitespace-nowrap min-w-fit">Snapchat</span>
          <span className="text-lg font-semibold text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors cursor-pointer whitespace-nowrap min-w-fit">Discord</span>
          <span className="text-lg font-semibold text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors cursor-pointer whitespace-nowrap min-w-fit">Apple</span>
          <span className="text-lg font-semibold text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors cursor-pointer whitespace-nowrap min-w-fit">Google</span>
          <span className="text-lg font-semibold text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors cursor-pointer whitespace-nowrap min-w-fit">Netflix</span>
          <span className="text-lg font-semibold text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors cursor-pointer whitespace-nowrap min-w-fit">Slack</span>
          <span className="text-lg font-semibold text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors cursor-pointer whitespace-nowrap min-w-fit">Twitter</span>
          <span className="text-lg font-semibold text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors cursor-pointer whitespace-nowrap min-w-fit">Meta</span>
          <span className="text-lg font-semibold text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors cursor-pointer whitespace-nowrap min-w-fit">Amazon</span>
          <span className="text-lg font-semibold text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors cursor-pointer whitespace-nowrap min-w-fit">Samsung</span>
          <span className="text-lg font-semibold text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors cursor-pointer whitespace-nowrap min-w-fit">Adobe</span>
          <span className="text-lg font-semibold text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors cursor-pointer whitespace-nowrap min-w-fit">Spotify</span>
          <span className="text-lg font-semibold text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors cursor-pointer whitespace-nowrap min-w-fit">LinkedIn</span>
          <span className="text-lg font-semibold text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors cursor-pointer whitespace-nowrap min-w-fit">PlayStation</span>
          <span className="text-lg font-semibold text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors cursor-pointer whitespace-nowrap min-w-fit">Nintendo</span>
        </div>
      </div>

      {/* Recently Added Section */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <div className="relative">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white pb-2">Recently Added</h2>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-yellow-400 rounded-full"></div>
          </div>
          <a href="#" className="text-orange-500 hover:text-orange-600 font-medium">View All →</a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {recentProducts.map((product) => (
            <div key={product.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-4 text-center group transform hover:-translate-y-1">
              <div className="h-24 rounded mb-2 overflow-hidden relative">
                <img 
                  src={product.imageUrl} 
                  alt={product.name} 
                  className="w-full h-full object-cover rounded group-hover:scale-110 transition-transform duration-500" 
                />
                <button className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white dark:bg-gray-800 p-1 rounded-full shadow-md hover:bg-gray-50 dark:hover:bg-gray-700">
                  <i className="fas fa-heart text-xs text-gray-600 dark:text-gray-300"></i>
                </button>
              </div>
              <h4 className="text-xs font-medium mb-1">{product.name}</h4>
              <p className="text-sm font-bold text-orange-500">${product.price}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recently Viewed Section */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <div className="relative">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white pb-2">Recently Viewed</h2>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-yellow-400 rounded-full"></div>
          </div>
          <a href="#" className="text-orange-500 hover:text-orange-600 font-medium">View All →</a>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {recentlyViewedProducts.map((product) => (
            <div key={product.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-4 text-center group transform hover:-translate-y-1">
              <div className="h-24 rounded mb-2 overflow-hidden relative">
                <img 
                  src={product.imageUrl} 
                  alt={product.name} 
                  className="w-full h-full object-cover rounded group-hover:scale-110 transition-transform duration-500" 
                />
                <button className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white dark:bg-gray-800 p-1 rounded-full shadow-md hover:bg-gray-50 dark:hover:bg-gray-700">
                  <i className="fas fa-heart text-xs text-gray-600 dark:text-gray-300"></i>
                </button>
              </div>
              <h4 className="text-xs font-medium mb-1">{product.name}</h4>
              <p className="text-sm font-bold text-orange-500">${product.price}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Brand Logos */}
      <div className="mb-8">
        <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white text-center">Popular Brands</h3>
        <div className="flex justify-center items-center space-x-8 opacity-60 overflow-x-auto">
          <span className="text-2xl font-bold whitespace-nowrap">Microsoft</span>
          <span className="text-2xl font-bold whitespace-nowrap">Snapchat</span>
          <span className="text-2xl font-bold whitespace-nowrap">Discord</span>
          <span className="text-2xl font-bold whitespace-nowrap">Apple</span>
          <span className="text-2xl font-bold whitespace-nowrap">Google</span>
          <span className="text-2xl font-bold whitespace-nowrap">Netflix</span>
          <span className="text-2xl font-bold whitespace-nowrap">Slack</span>
          <span className="text-2xl font-bold whitespace-nowrap">Twitter</span>
          <span className="text-2xl font-bold whitespace-nowrap">Meta</span>
        </div>
      </div>
    </div>
  );
}
