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
      {/* Featured Deals Scroller */}
      <div className="mb-6">
        <div className="overflow-x-auto">
          <div className="flex space-x-4 pb-4">
            <div className="flex-shrink-0 w-80 h-32 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-4 text-white relative overflow-hidden cursor-pointer hover:shadow-lg transition-shadow">
              <div className="relative z-10">
                <h3 className="text-lg font-bold mb-1">Flash Sale</h3>
                <p className="text-sm mb-2">Up to 50% Off Electronics</p>
                <span className="text-xs bg-white bg-opacity-20 px-2 py-1 rounded">Limited Time</span>
              </div>
              <div className="absolute right-4 top-4 opacity-30">
                <i className="fas fa-bolt text-3xl"></i>
              </div>
            </div>
            
            <div className="flex-shrink-0 w-80 h-32 bg-gradient-to-r from-green-500 to-teal-500 rounded-xl p-4 text-white relative overflow-hidden cursor-pointer hover:shadow-lg transition-shadow">
              <div className="relative z-10">
                <h3 className="text-lg font-bold mb-1">Free Shipping</h3>
                <p className="text-sm mb-2">On orders over $50</p>
                <span className="text-xs bg-white bg-opacity-20 px-2 py-1 rounded">No minimum</span>
              </div>
              <div className="absolute right-4 top-4 opacity-30">
                <i className="fas fa-shipping-fast text-3xl"></i>
              </div>
            </div>
            
            <div className="flex-shrink-0 w-80 h-32 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl p-4 text-white relative overflow-hidden cursor-pointer hover:shadow-lg transition-shadow">
              <div className="relative z-10">
                <h3 className="text-lg font-bold mb-1">New Arrivals</h3>
                <p className="text-sm mb-2">Latest tech gadgets</p>
                <span className="text-xs bg-white bg-opacity-20 px-2 py-1 rounded">Trending</span>
              </div>
              <div className="absolute right-4 top-4 opacity-30">
                <i className="fas fa-star text-3xl"></i>
              </div>
            </div>
            
            <div className="flex-shrink-0 w-80 h-32 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-4 text-white relative overflow-hidden cursor-pointer hover:shadow-lg transition-shadow">
              <div className="relative z-10">
                <h3 className="text-lg font-bold mb-1">Member Deals</h3>
                <p className="text-sm mb-2">Exclusive member pricing</p>
                <span className="text-xs bg-white bg-opacity-20 px-2 py-1 rounded">VIP Access</span>
              </div>
              <div className="absolute right-4 top-4 opacity-30">
                <i className="fas fa-crown text-3xl"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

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
