import { useState, useEffect } from "react";
import { ShoppingCart, Bell, GitCompare, X, Heart, Mic, ScanLine, Zap, Clock, Trash2, Search } from "lucide-react";
import MobileMenu from "./MobileMenu";
import CartDropdown from "../cart/CartDropdown";
import WishlistModal from "../wishlist/WishlistModal";
import MobileBottomNav from "./MobileBottomNav";
import { useAuth } from "../providers/AuthProvider";

export default function MobileOptimizedNavbar() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isVoiceSearchActive, setIsVoiceSearchActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchHistory, setSearchHistory] = useState([
    'iPhone 15 Pro Max',
    'Samsung Galaxy S24',
    'MacBook Pro M3',
    'AirPods Pro 2',
    'iPad Air 5th Gen'
  ]);
  const [notificationCount] = useState(3);
  const [compareCount] = useState(2);
  const [cartItemCount] = useState(20);
  const [wishlistCount] = useState(5);
  const { user, isLoggedIn } = useAuth();
  
  // Mock notifications
  const notifications = [
    { id: 1, title: "Order Shipped", message: "Your iPhone 15 Pro Max has shipped!", time: "2 min ago", type: "order" },
    { id: 2, title: "Flash Sale", message: "50% off Samsung Galaxy S24 - Limited time!", time: "1 hour ago", type: "sale" },
    { id: 3, title: "Back in Stock", message: "MacBook Pro M3 is available again", time: "3 hours ago", type: "stock" }
  ];
  
  // Mock compare products
  const compareProducts = [
    { id: 1, name: "iPhone 15 Pro Max", price: "$1,199", image: "/api/placeholder/60/60" },
    { id: 2, name: "Samsung Galaxy S24", price: "$899", image: "/api/placeholder/60/60" }
  ];
  
  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!event.target) return;
      
      const target = event.target as HTMLElement;
      if (!target.closest('.notification-dropdown') && !target.closest('.notification-trigger')) {
        setIsNotificationOpen(false);
      }
      if (!target.closest('.compare-dropdown') && !target.closest('.compare-trigger')) {
        setIsCompareOpen(false);
      }
      if (!target.closest('.search-dropdown') && !target.closest('.search-input')) {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 bg-gray-100 dark:bg-gray-800 px-4 py-4">
        <div className="mx-auto flex justify-between items-center max-w-full">
          <div className="flex items-center">
            <MobileMenu />
            <div className="flex items-center ml-2">
              <span className="bg-red-500 text-white px-3 py-2 rounded mr-3 text-xl font-bold">A</span>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-gray-900 dark:text-white leading-tight">AVEENIX</span>
                <div className="flex items-center space-x-2 -mt-1 self-end">
                  <span className="text-xs text-gray-500 dark:text-gray-400">Express</span>
                </div>
              </div>
            </div>
          </div>

          {/* Optimized right side - Key actions only */}
          <div className="flex items-center space-x-3">
            {/* Notification icon with dropdown */}
            <div className="relative">
              <Bell 
                className="w-6 h-6 text-gray-600 dark:text-gray-300 cursor-pointer hover:text-primary-color transition-colors notification-trigger" 
                onClick={() => setIsNotificationOpen(!isNotificationOpen)}
              />
              {notificationCount > 0 && (
                <span className="absolute -top-3 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                  {notificationCount}
                </span>
              )}
            </div>

            {/* Compare Products icon */}
            <div className="relative">
              <GitCompare 
                className="w-6 h-6 text-gray-600 dark:text-gray-300 cursor-pointer hover:text-primary-color transition-colors compare-trigger" 
                onClick={() => setIsCompareOpen(!isCompareOpen)}
              />
              {compareCount > 0 && (
                <span className="absolute -top-3 -right-2 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                  {compareCount}
                </span>
              )}
            </div>

            {/* Wishlist Icon with item count */}
            <div className="relative cursor-pointer" onClick={() => setIsWishlistOpen(true)}>
              <Heart 
                className="w-6 h-6 text-gray-600 dark:text-gray-300 hover:text-primary-color transition-colors"
              />
              {wishlistCount > 0 && (
                <span className="absolute -top-3 -right-1 bg-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                  {wishlistCount}
                </span>
              )}
            </div>

            {/* Cart Icon with item count */}
            <div className="relative cursor-pointer" onClick={() => setIsCartOpen(true)}>
              <ShoppingCart 
                className="w-6 h-6 text-gray-600 dark:text-gray-300 hover:text-primary-color transition-colors"
              />
              {cartItemCount > 0 && (
                <span className="absolute -top-3 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                  {cartItemCount}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Enhanced Search Bar with Voice & Barcode */}
        <div className="mt-3 relative">
          <div className="relative">
            <input
              type="text"
              placeholder="Search products, brands, categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchOpen(true)}
              className="w-full pl-10 pr-20 py-2.5 text-sm bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent search-input"
            />
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            
            {/* Quick Action Buttons */}
            <div className="absolute right-2 top-1.5 flex space-x-1">
              {/* Voice Search */}
              <button
                onClick={() => setIsVoiceSearchActive(!isVoiceSearchActive)}
                className={`p-1.5 rounded-full transition-all ${
                  isVoiceSearchActive 
                    ? 'bg-red-500 text-white animate-pulse' 
                    : 'bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-500'
                }`}
                title="Voice Search"
              >
                <Mic className="w-4 h-4" />
              </button>
              
              {/* Barcode Scanner */}
              <button
                onClick={() => alert('Barcode scanner would open camera for product scanning')}
                className="p-1.5 rounded-full bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors"
                title="Scan Barcode"
              >
                <ScanLine className="w-4 h-4" />
              </button>
              
              {/* Quick Actions */}
              <button
                onClick={() => alert('Quick actions: Swipe gestures and shortcuts')}
                className="p-1.5 rounded-full bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors"
                title="Quick Actions"
              >
                <Zap className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Enhanced Search History Dropdown */}
          {isSearchOpen && (
            <div className="absolute top-full left-0 right-0 z-[200] mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg max-h-80 overflow-y-auto search-dropdown">
              {/* Voice Search Status */}
              {isVoiceSearchActive && (
                <div className="p-3 border-b border-gray-200 dark:border-gray-600 bg-red-50 dark:bg-red-900/20">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-red-600 dark:text-red-400">Listening... Speak now</span>
                  </div>
                </div>
              )}

              {/* Recent Searches */}
              <div className="p-3 border-b border-gray-200 dark:border-gray-600">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-medium text-gray-900 dark:text-white">Recent Searches</span>
                  </div>
                  <button
                    onClick={() => setSearchHistory([])}
                    className="text-xs text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
                  >
                    Clear All
                  </button>
                </div>
                <div className="space-y-1">
                  {searchHistory.map((item, index) => (
                    <div key={index} className="flex items-center justify-between group">
                      <button
                        onClick={() => {
                          setSearchQuery(item);
                          setIsSearchOpen(false);
                        }}
                        className="flex-1 text-left text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors py-1"
                      >
                        {item}
                      </button>
                      <button
                        onClick={() => setSearchHistory(prev => prev.filter((_, i) => i !== index))}
                        className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-all"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trending Searches */}
              <div className="p-3">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">Trending Now</span>
                </div>
                <div className="space-y-1">
                  {['iPhone 15 Pro Max 256GB', 'Samsung Galaxy S24 Ultra', 'MacBook Pro M3 14"', 'AirPods Pro 2nd Gen', 'iPad Air 11" M2'].map((item, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setSearchQuery(item);
                        setIsSearchOpen(false);
                      }}
                      className="block w-full text-left text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors py-1"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Notification Dropdown */}
      {isNotificationOpen && (
        <div className="fixed top-[76px] right-4 z-[100] w-80 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg notification-dropdown">
          <div className="p-4 border-b border-gray-200 dark:border-gray-600">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Notifications</h3>
              <button
                onClick={() => setIsNotificationOpen(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {notifications.map((notification) => (
              <div key={notification.id} className="p-4 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div className="flex items-start space-x-3">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    notification.type === 'order' ? 'bg-green-500' :
                    notification.type === 'sale' ? 'bg-red-500' : 'bg-blue-500'
                  }`} />
                  <div className="flex-1">
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white">{notification.title}</h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{notification.message}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">{notification.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="p-3 border-t border-gray-200 dark:border-gray-600">
            <button className="w-full text-center text-sm text-primary-color hover:underline" style={{ color: 'var(--primary-color)' }}>
              View All Notifications
            </button>
          </div>
        </div>
      )}

      {/* Compare Products Dropdown */}
      {isCompareOpen && (
        <div className="fixed top-[76px] right-4 z-[100] w-80 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg compare-dropdown">
          <div className="p-4 border-b border-gray-200 dark:border-gray-600">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Compare Products</h3>
              <button
                onClick={() => setIsCompareOpen(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="p-4 space-y-3">
            {compareProducts.map((product) => (
              <div key={product.id} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded" />
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white truncate">{product.name}</h4>
                  <p className="text-sm text-primary-color font-semibold" style={{ color: 'var(--primary-color)' }}>{product.price}</p>
                </div>
                <button className="text-gray-400 hover:text-red-500 transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
          <div className="p-3 border-t border-gray-200 dark:border-gray-600">
            <button className="w-full py-2 text-white rounded-lg font-medium transition-colors" style={{ backgroundColor: 'var(--primary-color)' }}>
              Compare Now
            </button>
          </div>
        </div>
      )}

      {/* Mobile-optimized Cart Dropdown */}
      <CartDropdown 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
      />
      
      {/* Wishlist Modal */}
      <WishlistModal 
        isOpen={isWishlistOpen} 
        onClose={() => setIsWishlistOpen(false)} 
      />
      
      {/* Mobile Bottom Navigation */}
      <MobileBottomNav />
    </>
  );
}