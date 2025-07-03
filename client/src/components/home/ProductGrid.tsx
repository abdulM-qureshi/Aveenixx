import { mockProducts, recentProducts } from "@/lib/products";
import ProductCard from "./ProductCard";
import HeroBanners from "./HeroBanners";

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
      <HeroBanners />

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
        <div className="relative">
          <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white pb-2">Recently Viewed</h3>
          <div className="absolute bottom-2 left-0 w-full h-1 bg-yellow-400 rounded-full"></div>
        </div>
        <div className="flex space-x-3 overflow-x-auto pb-2">
          <div className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden group transform hover:-translate-y-1 transition-all duration-300 hover:shadow-lg relative">
            <img 
              src="https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=100&h=100&fit=crop&crop=center" 
              alt="Gaming Headset" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
            />
            <button className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white dark:bg-gray-800 p-1 rounded-full shadow-md hover:bg-gray-50 dark:hover:bg-gray-700">
              <i className="fas fa-heart text-xs text-gray-600 dark:text-gray-300"></i>
            </button>
          </div>
          <div className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden group transform hover:-translate-y-1 transition-all duration-300 hover:shadow-lg relative">
            <img 
              src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=100&h=100&fit=crop&crop=center" 
              alt="Laptop" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
            />
            <button className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white dark:bg-gray-800 p-1 rounded-full shadow-md hover:bg-gray-50 dark:hover:bg-gray-700">
              <i className="fas fa-heart text-xs text-gray-600 dark:text-gray-300"></i>
            </button>
          </div>
          <div className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden group transform hover:-translate-y-1 transition-all duration-300 hover:shadow-lg relative">
            <img 
              src="https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=100&h=100&fit=crop&crop=center" 
              alt="Wireless Mouse" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
            />
            <button className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white dark:bg-gray-800 p-1 rounded-full shadow-md hover:bg-gray-50 dark:hover:bg-gray-700">
              <i className="fas fa-heart text-xs text-gray-600 dark:text-gray-300"></i>
            </button>
          </div>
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
