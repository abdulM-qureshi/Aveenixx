import { useState } from "react";
import { X, Heart, ShoppingCart, Trash2, Star } from "lucide-react";

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WishlistModal({ isOpen, onClose }: WishlistModalProps) {
  if (!isOpen) return null;

  // Mock wishlist data
  const wishlistItems = [
    {
      id: 1,
      name: "iPhone 15 Pro Max",
      price: 1199,
      originalPrice: 1299,
      image: "/api/placeholder/80/80",
      rating: 4.8,
      reviewCount: 2456,
      inStock: true,
      brand: "Apple"
    },
    {
      id: 2,
      name: "Samsung Galaxy S24 Ultra",
      price: 899,
      originalPrice: 999,
      image: "/api/placeholder/80/80",
      rating: 4.7,
      reviewCount: 1834,
      inStock: true,
      brand: "Samsung"
    },
    {
      id: 3,
      name: "MacBook Pro M3",
      price: 1999,
      originalPrice: 2199,
      image: "/api/placeholder/80/80",
      rating: 4.9,
      reviewCount: 567,
      inStock: false,
      brand: "Apple"
    },
    {
      id: 4,
      name: "AirPods Pro 2nd Gen",
      price: 179,
      originalPrice: 249,
      image: "/api/placeholder/80/80",
      rating: 4.6,
      reviewCount: 3421,
      inStock: true,
      brand: "Apple"
    },
    {
      id: 5,
      name: "Sony WH-1000XM5",
      price: 349,
      originalPrice: 399,
      image: "/api/placeholder/80/80",
      rating: 4.5,
      reviewCount: 892,
      inStock: true,
      brand: "Sony"
    }
  ];

  const [items, setItems] = useState(wishlistItems);

  const removeFromWishlist = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  const addToCart = (item: any) => {
    // Handle add to cart logic
    console.log(`Added ${item.name} to cart`);
  };

  const totalValue = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="fixed inset-0 z-[100] bg-black bg-opacity-50 backdrop-blur-sm">
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-hidden">
          {/* Header */}
          <div className="p-4 border-b border-gray-200 dark:border-gray-600">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Heart className="w-6 h-6 text-red-500 fill-current" />
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">My Wishlist</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {items.length} items • Total: ${totalValue.toLocaleString()}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Wishlist Items */}
          <div className="flex-1 overflow-y-auto max-h-[60vh]">
            {items.length === 0 ? (
              <div className="p-8 text-center">
                <Heart className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Your wishlist is empty</h3>
                <p className="text-gray-500 dark:text-gray-400">Start adding items you love!</p>
              </div>
            ) : (
              <div className="p-4 space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 transition-all hover:shadow-md">
                    <div className="flex items-start space-x-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg bg-gray-200 dark:bg-gray-600"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-gray-900 dark:text-white truncate">
                          {item.name}
                        </h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{item.brand}</p>
                        
                        {/* Rating */}
                        <div className="flex items-center space-x-1 mb-2">
                          <Star className="w-3 h-3 text-yellow-400 fill-current" />
                          <span className="text-xs text-gray-600 dark:text-gray-400">
                            {item.rating} ({item.reviewCount})
                          </span>
                        </div>

                        {/* Price */}
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-sm font-bold text-primary-color" style={{ color: 'var(--primary-color)' }}>
                            ${item.price}
                          </span>
                          {item.originalPrice > item.price && (
                            <span className="text-xs text-gray-500 dark:text-gray-400 line-through">
                              ${item.originalPrice}
                            </span>
                          )}
                        </div>

                        {/* Stock Status */}
                        <div className="flex items-center justify-between">
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            item.inStock 
                              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
                              : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
                          }`}>
                            {item.inStock ? 'In Stock' : 'Out of Stock'}
                          </span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col space-y-2">
                        <button
                          onClick={() => addToCart(item)}
                          disabled={!item.inStock}
                          className="p-2 bg-primary-color text-white rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                          style={{ backgroundColor: item.inStock ? 'var(--primary-color)' : '#9CA3AF' }}
                        >
                          <ShoppingCart className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => removeFromWishlist(item.id)}
                          className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="p-4 border-t border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-800">
              <div className="flex space-x-3">
                <button
                  onClick={onClose}
                  className="flex-1 py-2 px-4 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  Continue Shopping
                </button>
                <button
                  onClick={() => {
                    // Add all in-stock items to cart
                    const inStockItems = items.filter(item => item.inStock);
                    inStockItems.forEach(item => addToCart(item));
                  }}
                  className="flex-1 py-2 px-4 text-white rounded-lg font-medium transition-colors"
                  style={{ backgroundColor: 'var(--primary-color)' }}
                >
                  Add All to Cart
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}