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
    </div>
  );
}
