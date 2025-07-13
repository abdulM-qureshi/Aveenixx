import { useState, useRef, useEffect, useCallback } from "react";
import { ShoppingCart, Scale, Search, Bell, User, Clock, TrendingUp, X, Mic, ScanLine, Zap, Trash2 } from "lucide-react";
import { Link } from "wouter";
import MobileMenu from "./MobileMenu";
import CartDropdown from "../cart/CartDropdown";
import LoginModal from "../auth/LoginModal";
import { useAuth } from "../providers/AuthProvider";

export default function MainNavbar() {
  const [cartTotal] = useState("0.00");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [notificationCount] = useState(3); // Example notification count
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(-1);
  const [isVoiceSearchActive, setIsVoiceSearchActive] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const debounceTimer = useRef<NodeJS.Timeout>();
  const { user, isLoggedIn } = useAuth();

  // Trending searches data
  const trendingSearches = [
    "iPhone 15 Pro",
    "Samsung Galaxy S24",
    "MacBook Air M3",
    "AirPods Pro 2",
    "PlayStation 5",
    "Nintendo Switch",
    "iPad Pro",
    "Apple Watch Series 9"
  ];

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  // Close search dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Debounce function
  const debouncedSearch = useCallback((query: string) => {
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }
    
    debounceTimer.current = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);
  }, []);

  // Handle search input change with debouncing
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    setSelectedSuggestionIndex(-1); // Reset selection when typing
    debouncedSearch(value);
  };

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isSearchFocused) return;
    
    const filteredTrending = trendingSearches.filter(item => 
      item.toLowerCase().includes(debouncedQuery.toLowerCase())
    );
    const filteredRecent = recentSearches.filter(item => 
      item.toLowerCase().includes(debouncedQuery.toLowerCase())
    );
    const allSuggestions = [...filteredRecent, ...filteredTrending];
    
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedSuggestionIndex(prev => 
        prev < allSuggestions.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedSuggestionIndex(prev => 
        prev > 0 ? prev - 1 : allSuggestions.length - 1
      );
    } else if (e.key === 'Enter') {
      if (selectedSuggestionIndex >= 0 && allSuggestions[selectedSuggestionIndex]) {
        e.preventDefault();
        handleSearch(allSuggestions[selectedSuggestionIndex]);
      }
    } else if (e.key === 'Escape') {
      setIsSearchFocused(false);
      setSelectedSuggestionIndex(-1);
    }
  };

  const handleSearch = (query: string) => {
    if (query.trim()) {
      // Add to recent searches
      const updatedRecent = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
      setRecentSearches(updatedRecent);
      localStorage.setItem('recentSearches', JSON.stringify(updatedRecent));
      
      // Perform search
      // Perform search functionality
      setSearchQuery(query);
      setIsSearchFocused(false);
    }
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
    item.toLowerCase().includes(debouncedQuery.toLowerCase())
  );

  const filteredRecent = recentSearches.filter(item => 
    item.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <div className="sticky top-0 z-50 bg-gray-100 dark:bg-gray-800 px-4 py-4 shadow-md">
        <div className="mx-auto flex justify-between items-center max-w-full md:max-w-1500">
          <div className="flex items-center">
            <MobileMenu />
            <Link href="/" className="flex items-center ml-2 lg:ml-0 hover:opacity-80 transition-opacity cursor-pointer">
              <span className="bg-red-500 text-white px-3 py-2 rounded mr-3 text-xl lg:text-2xl font-bold">A</span>
              <div className="flex flex-col">
                <span className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white leading-tight">AVEENIX</span>
                <span className="text-xs lg:text-sm text-gray-500 dark:text-gray-400 -mt-1 self-end">Express</span>
              </div>
            </Link>
          </div>
          <div className="hidden md:flex flex-grow mx-4 max-w-2xl relative" ref={searchRef}>
            <form onSubmit={handleSearchSubmit} className="flex rounded-full p-1 w-full" style={{ backgroundColor: 'var(--primary-color)' }}>
              <div className="flex-1 relative bg-white dark:bg-gray-700 rounded-full">
                <input
                  type="text"
                  placeholder="Search for Products"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  onKeyDown={handleKeyDown}
                  onFocus={() => setIsSearchFocused(true)}
                  className="w-full pl-4 pr-32 py-3 bg-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 text-sm focus:outline-none rounded-full"
                />
                
                {/* Advanced Search Action Buttons - Inside white area */}
                <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex space-x-1">
                  {/* Voice Search */}
                  <button
                    type="button"
                    onClick={() => setIsVoiceSearchActive(!isVoiceSearchActive)}
                    className={`p-1.5 rounded-full transition-all ${
                      isVoiceSearchActive 
                        ? 'bg-red-500 text-white animate-pulse' 
                        : 'bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-500'
                    }`}
                    title="Voice Search"
                  >
                    <Mic className="w-3.5 h-3.5" />
                  </button>
                  
                  {/* Barcode Scanner */}
                  <button
                    type="button"
                    onClick={() => alert('Barcode scanner would open camera for product scanning')}
                    className="p-1.5 rounded-full bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors"
                    title="Scan Barcode"
                  >
                    <ScanLine className="w-3.5 h-3.5" />
                  </button>
                  
                  {/* Quick Actions */}
                  <button
                    type="button"
                    onClick={() => alert('Quick actions: Advanced search filters and shortcuts')}
                    className="p-1.5 rounded-full bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors"
                    title="Quick Actions"
                  >
                    <Zap className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              
              <button type="submit" className="px-5 py-3 rounded-full transition-colors flex items-center justify-center hover:bg-white/20">
                <i className="fas fa-search text-white hover:text-white/80 text-sm transition-colors"></i>
              </button>
            </form>
            
            {/* Search Dropdown */}
            {isSearchFocused && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg z-[100] max-h-96 overflow-y-auto max-w-full">
                {/* Voice Search Status */}
                {isVoiceSearchActive && (
                  <div className="p-3 border-b border-gray-200 dark:border-gray-600 bg-red-50 dark:bg-red-900/20">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                      <span className="text-sm text-red-600 dark:text-red-400 font-medium">🎤 Listening... Speak now</span>
                    </div>
                  </div>
                )}
                {/* Recent Searches */}
                {recentSearches.length > 0 && (
                  <div className="p-3 border-b border-gray-200 dark:border-gray-600">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-medium text-gray-900 dark:text-white flex items-center">
                        <Clock className="w-4 h-4 mr-2 text-gray-500" />
                        Recent Searches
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
                        <div key={index} className="flex items-center justify-between group">
                          <button
                            onClick={() => selectSuggestion(search)}
                            className={`flex-1 text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors ${
                              selectedSuggestionIndex === index ? 'bg-gray-100 dark:bg-gray-700' : ''
                            }`}
                          >
                            {search}
                          </button>
                          <button
                            onClick={() => {
                              const updated = recentSearches.filter((_, i) => i !== index);
                              setRecentSearches(updated);
                              localStorage.setItem('recentSearches', JSON.stringify(updated));
                            }}
                            className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-500 transition-all mr-2"
                            title="Remove from recent searches"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* Trending Searches */}
                <div className="p-3">
                  <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-2 flex items-center">
                    <TrendingUp className="w-4 h-4 mr-2 text-gray-500" />
                    Trending Searches
                  </h3>
                  <div className="space-y-1">
                    {filteredTrending.map((search, index) => (
                      <button
                        key={index}
                        onClick={() => selectSuggestion(search)}
                        className={`w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors ${
                          selectedSuggestionIndex === (filteredRecent.length + index) ? 'bg-gray-100 dark:bg-gray-700' : ''
                        }`}
                      >
                        {search}
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Advanced Search Footer */}
                <div className="p-3 border-t border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-750">
                  <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                    <span>Advanced Search Features</span>
                    <div className="flex items-center space-x-2">
                      <span>Voice</span>
                      <Mic className="w-3 h-3" />
                      <span>Scan</span>
                      <ScanLine className="w-3 h-3" />
                      <span>Quick Actions</span>
                      <Zap className="w-3 h-3" />
                    </div>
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
          <div className="flex space-x-4 md:space-x-6 items-center text-gray-900 dark:text-white">
            <a href="#" className="hidden md:flex transition-colors items-center hover-color-text text-sm font-medium">
              <Scale className="w-4 h-4 mr-2" />
              <span>Compare</span>
            </a>
            <a href="#" className="hidden md:flex transition-colors items-center hover-color-text text-sm font-medium">
              <i className="far fa-heart mr-2 text-sm"></i>
              <span>Wishlist</span>
            </a>
            <button 
              onClick={() => {}}
              className="relative transition-colors flex items-center hover-color-text text-sm font-medium"
            >
              <Bell className="w-4 h-4 mr-2" />
              <span className="hidden md:block">Notifications</span>
              {/* Notification badge */}
              {notificationCount > 0 && (
                <span className="absolute -top-2 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center font-medium">
                  {notificationCount}
                </span>
              )}
            </button>
            <button 
              onClick={() => isLoggedIn ? {} : setIsLoginOpen(true)}
              className="transition-colors flex items-center hover-color-text text-sm font-medium"
            >
              {isLoggedIn ? (
                <>
                  {user?.avatar ? (
                    <img 
                      src={user.avatar} 
                      alt={user.name}
                      className="w-4 h-4 mr-2 rounded-full"
                    />
                  ) : (
                    <User className="w-4 h-4 mr-2" />
                  )}
                  <span className="hidden md:block">Hi, {user?.name}</span>
                </>
              ) : (
                <>
                  <User className="w-4 h-4 mr-2" />
                  <span className="hidden md:block">Login</span>
                </>
              )}
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="transition-colors flex items-center hover-color-text text-sm font-medium ml-2"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              <span className="hidden md:block">Cart</span>
              <span className="ml-1 text-sm font-semibold hidden lg:inline">${cartTotal}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Cart Dropdown */}
      <CartDropdown 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
      />
      
      {/* Login Modal */}
      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
      />
    </>
  );
}
