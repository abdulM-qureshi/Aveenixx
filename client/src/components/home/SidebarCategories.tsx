import { mockCategories, bestSellerProducts, featuredProducts, hotProducts, flashSaleProducts } from "@/lib/products";
import { Menu, Zap, ShirtIcon as Shirt, Mountain, User, Crown, Flame, Waves, Briefcase, Circle, ShoppingBag } from "lucide-react";

export default function SidebarCategories() {
  // Map category names to Lucide icons
  const getCategoryIcon = (categoryName: string) => {
    const iconMap: { [key: string]: any } = {
      "Athletic Shoes": Zap,
      "Leather Shoes": Shirt,
      "Boots": Mountain,
      "Loafers": User,
      "High Heels": Crown,
      "Sneakers": Flame,
      "Sandals": Waves,
      "Backpacks": Briefcase,
      "Belts": Circle,
      "Handbags": ShoppingBag,
    };
    return iconMap[categoryName] || ShoppingBag;
  };

  const renderStars = (rating: string) => {
    const ratingNum = parseFloat(rating);
    const fullStars = Math.floor(ratingNum);
    const hasHalfStar = ratingNum % 1 !== 0;
    
    return (
      <div className="flex text-yellow-400 text-xs">
        {[...Array(fullStars)].map((_, i) => (
          <i key={i} className="fas fa-star"></i>
        ))}
        {hasHalfStar && <i className="fas fa-star-half-alt"></i>}
        {[...Array(5 - Math.ceil(ratingNum))].map((_, i) => (
          <i key={i + fullStars} className="far fa-star"></i>
        ))}
      </div>
    );
  };

  return (
    <div className="w-full lg:w-64 mb-4 lg:mb-0 lg:block hidden">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-3.5 mb-5">
        <h3 className="font-bold text-base mb-3 text-gray-900 dark:text-white flex items-center border-b-2 pb-2 leading-tight" style={{ borderColor: 'var(--primary-color)' }}>
          <Menu className="w-5 h-5 mr-2" />
          All Categories
        </h3>
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2 lg:gap-0 lg:space-y-1.5">
          {mockCategories.slice(0, 10).map((category) => (
            <li key={category.id}>
              <a 
                href="#" 
                className={`flex items-center text-xs sm:text-sm text-gray-700 dark:text-gray-300 hover-color-text hover:underline transition-colors py-1 font-medium ${
                  category.isHot ? 'bg-red-100 dark:bg-red-900 px-2 rounded' : ''
                }`}
              >
                {(() => {
                  const IconComponent = getCategoryIcon(category.name);
                  return <IconComponent className="w-4 h-4 mr-2" />;
                })()}
                {category.name}
                {category.isHot && (
                  <span className="ml-auto bg-red-500 text-white text-xs px-2 py-1 rounded">Hot</span>
                )}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Daily Deals */}
      <div className="rounded-lg shadow-md p-3 text-white mb-4 lg:mb-6 h-20 sm:h-24 lg:h-28 flex flex-col justify-between" style={{ background: 'linear-gradient(to right, var(--primary-color), var(--primary-hover))' }}>
        <div>
          <h3 className="font-bold text-sm mb-1">Daily Deals</h3>
          <p className="text-xs mb-2">Save up to 50% on selected items</p>
        </div>
        <button className="bg-white text-gray-900 px-3 py-1.5 rounded text-xs font-medium hover:bg-gray-100 transition-colors">
          View All Deals
        </button>
      </div>

      {/* Best Sellers */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4">
        <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white border-b-2 pb-2" style={{ borderColor: 'var(--primary-color)' }}>Best Sellers</h3>
        <div className="space-y-3">
          {bestSellerProducts.map((product) => (
            <div key={product.id} className="flex items-center space-x-3 p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded transition-colors">
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="w-12 h-12 object-cover rounded" 
              />
              <div className="flex-1">
                <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                  {product.name}
                </h4>
                <div className="flex items-center">
                  {renderStars(product.rating || "0")}
                  <span className="text-xs text-gray-500 ml-1">({product.reviewCount})</span>
                </div>
                <p className="text-sm font-bold" style={{ color: 'var(--primary-color)' }}>${product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 mt-6">
        <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white border-b-2 pb-2" style={{ borderColor: 'var(--primary-color)' }}>Featured Products</h3>
        <div className="space-y-3">
          {featuredProducts.map((product) => (
            <div key={product.id} className="flex items-center space-x-3 p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded transition-colors">
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="w-12 h-12 object-cover rounded" 
              />
              <div className="flex-1">
                <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                  {product.name}
                </h4>
                <div className="flex items-center">
                  {renderStars(product.rating || "0")}
                  <span className="text-xs text-gray-500 ml-1">({product.reviewCount})</span>
                </div>
                <p className="text-sm font-bold" style={{ color: 'var(--primary-color)' }}>${product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hot Products */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 mt-6">
        <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white border-b-2 pb-2" style={{ borderColor: 'var(--primary-color)' }}>Hot Products</h3>
        <div className="space-y-3">
          {hotProducts.map((product) => (
            <div key={product.id} className="flex items-center space-x-3 p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded transition-colors">
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="w-12 h-12 object-cover rounded" 
              />
              <div className="flex-1">
                <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                  {product.name}
                </h4>
                <div className="flex items-center">
                  {renderStars(product.rating || "0")}
                  <span className="text-xs text-gray-500 ml-1">({product.reviewCount})</span>
                </div>
                <p className="text-sm font-bold" style={{ color: 'var(--primary-color)' }}>${product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Flash Sale */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 mt-6">
        <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white border-b-2 pb-2" style={{ borderColor: 'var(--primary-color)' }}>Flash Sale</h3>
        <div className="space-y-3">
          {flashSaleProducts.map((product) => (
            <div key={product.id} className="flex items-center space-x-3 p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded transition-colors">
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="w-12 h-12 object-cover rounded" 
              />
              <div className="flex-1">
                <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                  {product.name}
                </h4>
                <div className="flex items-center">
                  {renderStars(product.rating || "0")}
                  <span className="text-xs text-gray-500 ml-1">({product.reviewCount})</span>
                </div>
                <div className="flex items-center space-x-2">
                  <p className="text-sm font-bold" style={{ color: 'var(--primary-color)' }}>${product.price}</p>
                  {product.originalPrice && (
                    <p className="text-xs text-gray-500 line-through">${product.originalPrice}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Advertisement Section */}
      <div className="bg-gradient-to-br from-orange-500 via-red-500 to-pink-600 rounded-lg shadow-lg p-0 mb-5 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: 'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.2) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(255,255,255,0.2) 0%, transparent 50%)'
          }}></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 p-6">
          <div className="flex items-center mb-3">
            <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center mr-2">
              <Zap className="w-4 h-4 text-orange-600" />
            </div>
            <h3 className="text-white font-bold text-lg">
              Flash Sale
            </h3>
          </div>
          
          <p className="text-white/95 text-sm mb-4 leading-relaxed">
            <span className="font-semibold">70% OFF</span> Electronics & Gaming
          </p>
          
          {/* Product Preview with Image */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 mb-4">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mr-3">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
              <div className="text-white">
                <p className="font-semibold text-sm">Gaming Accessories</p>
                <p className="text-xs text-white/80">From $19.99</p>
              </div>
            </div>
          </div>
          
          {/* Countdown Timer */}
          <div className="flex items-center justify-center mb-4">
            <div className="text-center">
              <div className="flex space-x-2 text-white">
                <div className="bg-white/20 rounded px-2 py-1">
                  <span className="text-xs font-bold">12</span>
                </div>
                <div className="bg-white/20 rounded px-2 py-1">
                  <span className="text-xs font-bold">34</span>
                </div>
                <div className="bg-white/20 rounded px-2 py-1">
                  <span className="text-xs font-bold">56</span>
                </div>
              </div>
              <p className="text-xs text-white/80 mt-1">Hours Left</p>
            </div>
          </div>
          
          {/* Call to Action */}
          <button className="w-full bg-white text-orange-600 font-semibold py-2.5 px-4 rounded-lg hover:bg-gray-100 transition-all transform hover:scale-105 text-sm shadow-lg">
            Shop Flash Sale
          </button>
        </div>
      </div>
    </div>
  );
}
