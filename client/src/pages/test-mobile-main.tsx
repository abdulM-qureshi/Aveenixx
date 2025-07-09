import React from 'react';
import MobileOptimizedNavbar from '../components/layout/MobileOptimizedNavbar';
import ProductCard from '../components/home/ProductCard';

const TestMobileMain = () => {
  // Sample products for testing
  const testProducts = [
    {
      id: 1,
      name: "iPhone 15 Pro",
      price: 999.99,
      originalPrice: 1099.99,
      imageUrl: "/api/placeholder/300/300",
      rating: 4.8,
      reviewCount: 1249,
      isOnSale: true,
      discountPercentage: 9,
      category: "Smartphones"
    },
    {
      id: 2,
      name: "Samsung Galaxy S24",
      price: 849.99,
      originalPrice: 949.99,
      imageUrl: "/api/placeholder/300/300",
      rating: 4.7,
      reviewCount: 892,
      isOnSale: true,
      discountPercentage: 11,
      category: "Smartphones"
    },
    {
      id: 3,
      name: "MacBook Pro 16\"",
      price: 2399.99,
      originalPrice: 2599.99,
      imageUrl: "/api/placeholder/300/300",
      rating: 4.9,
      reviewCount: 567,
      isOnSale: true,
      discountPercentage: 8,
      category: "Laptops"
    },
    {
      id: 4,
      name: "Nike Air Max 90",
      price: 119.99,
      originalPrice: 139.99,
      imageUrl: "/api/placeholder/300/300",
      rating: 4.6,
      reviewCount: 342,
      isOnSale: true,
      discountPercentage: 14,
      category: "Sneakers"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Mobile Navbar */}
      <MobileOptimizedNavbar />
      
      {/* Main Content */}
      <div className="px-4 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Mobile Main Page Test
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Testing the main mobile interface with sticky search bar
          </p>
        </div>

        {/* Hero Section */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white">
            <h2 className="text-xl font-bold mb-2">Special Deals</h2>
            <p className="text-sm opacity-90">Up to 50% off on selected items</p>
          </div>
        </div>

        {/* Featured Products */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Featured Products
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {testProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Categories
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center shadow-sm">
              <div className="text-2xl mb-2">📱</div>
              <span className="text-sm text-gray-900 dark:text-white">Smartphones</span>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center shadow-sm">
              <div className="text-2xl mb-2">💻</div>
              <span className="text-sm text-gray-900 dark:text-white">Laptops</span>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center shadow-sm">
              <div className="text-2xl mb-2">👟</div>
              <span className="text-sm text-gray-900 dark:text-white">Sneakers</span>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center shadow-sm">
              <div className="text-2xl mb-2">👕</div>
              <span className="text-sm text-gray-900 dark:text-white">Clothing</span>
            </div>
          </div>
        </div>

        {/* Long content to test scroll behavior */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Recent Products
          </h2>
          <div className="space-y-4">
            {testProducts.concat(testProducts).map((product, index) => (
              <div key={`${product.id}-${index}`} className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
                <div className="flex space-x-4">
                  <img 
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-16 h-16 object-cover rounded-md"
                  />
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 dark:text-white">{product.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{product.category}</p>
                    <div className="flex items-center mt-2">
                      <span className="text-lg font-semibold text-gray-900 dark:text-white">
                        ${product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-500 dark:text-gray-400 line-through ml-2">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestMobileMain;