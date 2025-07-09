import { useState, useRef, useEffect, useCallback } from "react";
import { ShoppingCart, Scale, Search, Bell, User, Clock, TrendingUp, X } from "lucide-react";
import MobileMenu from "./MobileMenu";
import TestCartDropdown from "../cart/TestCartDropdown";
import LoginModal from "../auth/LoginModal";
import { useAuth } from "../providers/AuthProvider";

export default function TestMainNavbar() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [notificationCount] = useState(3);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(-1);
  const searchRef = useRef<HTMLDivElement>(null);
  const debounceTimer = useRef<NodeJS.Timeout>();
  const { user, isLoggedIn } = useAuth();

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

  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const debouncedSearch = useCallback((query: string) => {
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }
    
    debounceTimer.current = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    setSelectedSuggestionIndex(-1);
    debouncedSearch(value);
  };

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
      const updatedRecent = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
      setRecentSearches(updatedRecent);
      localStorage.setItem('recentSearches', JSON.stringify(updatedRecent));
      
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
        <div className="mx-auto flex justify-between items-center" style={{ maxWidth: '1500px' }}>
          <div className="flex items-center">
            <MobileMenu />
            <div className="flex items-center ml-2 lg:ml-0">
              <span className="bg-red-500 text-white px-3 py-2 rounded mr-3 text-xl lg:text-2xl font-bold">A</span>
              <div className="flex flex-col">
                <span className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white leading-tight">AVEENIX</span>
                <div className="flex items-center space-x-2 -mt-1 self-end">
                  <span className="text-xs lg:text-sm text-gray-500 dark:text-gray-400">Express</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2 lg:space-x-4">
            <div className="relative" ref={searchRef}>
              <form onSubmit={handleSearchSubmit} className="relative">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    onFocus={() => setIsSearchFocused(true)}
                    onKeyDown={handleKeyDown}
                    className="w-64 lg:w-80 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                </div>
              </form>

              {isSearchFocused && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl z-[100] max-h-80 overflow-y-auto">
                  {filteredRecent.length > 0 && (
                    <div className="p-3 border-b border-gray-100 dark:border-gray-700">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center">
                          <Clock size={16} className="mr-1" />
                          Recent Searches
                        </span>
                        <button
                          onClick={clearRecentSearches}
                          className="text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400"
                        >
                          Clear All
                        </button>
                      </div>
                      <div className="space-y-1">
                        {filteredRecent.map((search, index) => (
                          <button
                            key={`recent-${index}`}
                            onClick={() => selectSuggestion(search)}
                            className={`w-full text-left px-3 py-2 rounded hover:bg-gray-50 dark:hover:bg-gray-700 text-sm transition-colors ${
                              selectedSuggestionIndex === index ? 'bg-primary-color bg-opacity-10' : ''
                            }`}
                          >
                            {search}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {filteredTrending.length > 0 && (
                    <div className="p-3">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center mb-2">
                        <TrendingUp size={16} className="mr-1" />
                        Trending Searches
                      </span>
                      <div className="space-y-1">
                        {filteredTrending.map((search, index) => (
                          <button
                            key={`trending-${index}`}
                            onClick={() => selectSuggestion(search)}
                            className={`w-full text-left px-3 py-2 rounded hover:bg-gray-50 dark:hover:bg-gray-700 text-sm transition-colors ${
                              selectedSuggestionIndex === filteredRecent.length + index ? 'bg-primary-color bg-opacity-10' : ''
                            }`}
                          >
                            {search}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="hidden lg:flex items-center space-x-4">
              <div className="relative">
                <Bell className="w-6 h-6 text-gray-600 dark:text-gray-300 cursor-pointer hover:text-primary-color transition-colors" />
                {notificationCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {notificationCount}
                  </span>
                )}
              </div>

              <Scale className="w-6 h-6 text-gray-600 dark:text-gray-300 cursor-pointer hover:text-primary-color transition-colors" />

              <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setIsLoginOpen(true)}>
                <User className="w-6 h-6 text-gray-600 dark:text-gray-300" />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {isLoggedIn ? `Hi, ${user?.name}` : 'Login'}
                </span>
              </div>
            </div>

            {/* Cart Icon WITHOUT value display */}
            <div className="relative">
              <ShoppingCart 
                className="w-6 h-6 text-gray-600 dark:text-gray-300 cursor-pointer hover:text-primary-color transition-colors"
                onClick={() => setIsCartOpen(true)}
              />
              {/* No cart value display to prevent overflow */}
            </div>
          </div>
        </div>
      </div>

      {/* Test Cart Dropdown with fixed z-index */}
      <TestCartDropdown 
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