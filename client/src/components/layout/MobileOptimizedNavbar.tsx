import { useState, useRef, useEffect } from "react";
import { ShoppingCart, Bell, User, Search, Clock, TrendingUp, X } from "lucide-react";
import MobileMenu from "./MobileMenu";
import CartDropdown from "../cart/CartDropdown";
import LoginModal from "../auth/LoginModal";
import { useAuth } from "../providers/AuthProvider";

export default function MobileOptimizedNavbar() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [notificationCount] = useState(3);
  const [cartTotal] = useState("500.00");
  const [cartItemCount] = useState(20);
  const { user, isLoggedIn } = useAuth();
  
  // Search functionality
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    const saved = localStorage.getItem('recentSearches');
    return saved ? JSON.parse(saved) : ['iPhone 15', 'Samsung Galaxy', 'MacBook Pro'];
  });
  const searchRef = useRef<HTMLDivElement>(null);
  
  // Mock trending searches
  const trendingSearches = [
    'iPhone 15 Pro Max',
    'Samsung Galaxy S24',
    'MacBook Pro M3',
    'AirPods Pro',
    'Apple Watch Ultra',
    'Gaming Laptop'
  ];
  
  const handleSearch = (query: string) => {
    if (query.trim()) {
      const updatedSearches = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
      setRecentSearches(updatedSearches);
      localStorage.setItem('recentSearches', JSON.stringify(updatedSearches));
    }
    setSearchQuery('');
    setIsSearchFocused(false);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(searchQuery);
  };

  const selectSuggestion = (suggestion: string) => {
    setSearchQuery(suggestion);
    handleSearch(suggestion);
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
  };

  const filteredTrending = trendingSearches.filter(item => 
    item.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredRecent = recentSearches.filter(item => 
    item.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Close search dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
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

          {/* Mobile-optimized right side with cart value */}
          <div className="flex items-center space-x-4">
            {/* Notification icon */}
            <div className="relative">
              <Bell className="w-6 h-6 text-gray-600 dark:text-gray-300 cursor-pointer hover:text-primary-color transition-colors" />
              {notificationCount > 0 && (
                <span className="absolute -top-3 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                  {notificationCount}
                </span>
              )}
            </div>

            {/* User icon */}
            <div className="flex items-center cursor-pointer" onClick={() => setIsLoginOpen(true)}>
              <User className="w-6 h-6 text-gray-600 dark:text-gray-300" />
            </div>

            {/* Cart Icon with item count and value */}
            <div className="flex items-center cursor-pointer" onClick={() => setIsCartOpen(true)}>
              <div className="relative">
                <ShoppingCart 
                  className="w-6 h-6 text-gray-600 dark:text-gray-300 hover:text-primary-color transition-colors"
                />
                {cartItemCount > 0 && (
                  <span className="absolute -top-3 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                    {cartItemCount}
                  </span>
                )}
              </div>
              <span className="ml-1 text-xs font-semibold text-gray-900 dark:text-white hover:text-primary-color transition-colors">
                ${cartTotal}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Search Bar - Fixed below header */}
      <div className="fixed top-[76px] left-0 right-0 z-40 bg-white dark:bg-gray-800 px-4 py-4 border-b border-gray-200 dark:border-gray-600 shadow-sm">
        <div className="relative" ref={searchRef}>
          <form onSubmit={handleSearchSubmit} className="flex rounded-full p-1" style={{ backgroundColor: 'var(--primary-color)' }}>
            <input
              type="text"
              placeholder="Search for Products"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              className="flex-1 px-4 py-2 bg-white dark:bg-gray-700 rounded-full text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 text-sm focus:outline-none"
            />
            <button type="submit" className="p-2 rounded-full transition-colors hover:bg-white/20">
              <Search className="w-5 h-5 text-white hover:text-white/80 transition-colors" />
            </button>
          </form>
          
          {/* Search Dropdown */}
          {isSearchFocused && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg z-[100] max-h-64 overflow-y-auto">
              {/* Recent Searches */}
              {recentSearches.length > 0 && (
                <div className="p-3 border-b border-gray-200 dark:border-gray-600">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-medium text-gray-900 dark:text-white flex items-center">
                      <Clock className="w-4 h-4 mr-2 text-gray-500" />
                      Recent
                    </h3>
                    <button
                      onClick={clearRecentSearches}
                      className="text-xs text-gray-500 hover:text-red-500 transition-colors flex items-center"
                    >
                      <X className="w-3 h-3 mr-1" />
                      Clear
                    </button>
                  </div>
                  <div className="space-y-1">
                    {filteredRecent.map((search, index) => (
                      <button
                        key={index}
                        onClick={() => selectSuggestion(search)}
                        className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
                      >
                        {search}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Trending Searches */}
              <div className="p-3">
                <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-2 flex items-center">
                  <TrendingUp className="w-4 h-4 mr-2 text-gray-500" />
                  Trending
                </h3>
                <div className="space-y-1">
                  {filteredTrending.map((search, index) => (
                    <button
                      key={index}
                      onClick={() => selectSuggestion(search)}
                      className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
                    >
                      {search}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* No Results */}
              {searchQuery && filteredTrending.length === 0 && filteredRecent.length === 0 && (
                <div className="p-4 text-center text-gray-500 dark:text-gray-400 text-sm">
                  No suggestions found for "{searchQuery}"
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Mobile-optimized Cart Dropdown */}
      <CartDropdown 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
      />
      
      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
      />
    </>
  );
}