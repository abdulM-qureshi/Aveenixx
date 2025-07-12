import { useState, useEffect, useRef } from "react";
import { X, Menu, ChevronDown, ChevronRight, Search, Globe, Languages, DollarSign, Moon, Palette, Store, MapPin, Package, Zap, ShirtIcon as Shirt, Mountain, User, Crown, Flame, Waves, Briefcase, Circle, ShoppingBag, Shield, FileText, Lock, Scale, Map, ScrollText, Heart, UserCircle, Bell, LogOut, Clock, TrendingUp, ShoppingCart, MessageCircle, Headphones } from "lucide-react";
import { useTheme } from "../providers/ThemeProvider";
import { useAuth } from "../providers/AuthProvider";
import { mockCategories, featuredProducts, bestSellerProducts, hotProducts, flashSaleProducts } from "@/lib/products";
import StoreLocatorModal from "../services/StoreLocatorModal";
import CustomerSupportModal from "../services/CustomerSupportModal";

export default function MobileMenu() {
  const { theme, setTheme, colorTheme, setColorTheme } = useTheme();
  const { user, isLoggedIn, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>([]);
  const [notificationCount] = useState(3);
  const [cartTotal] = useState("500.00");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);
  
  // Language/Currency/Country state
  const [selectedCountry, setSelectedCountry] = useState({ code: 'US', name: 'United States', flag: '🇺🇸' });
  const [selectedLanguage, setSelectedLanguage] = useState({ code: 'en', name: 'English', flag: '🇺🇸' });
  const [selectedCurrency, setSelectedCurrency] = useState({ code: 'USD', name: 'US Dollar', symbol: '$' });
  
  // Services modals state
  const [isStoreLocatorOpen, setIsStoreLocatorOpen] = useState(false);
  const [isCustomerSupportOpen, setIsCustomerSupportOpen] = useState(false);
  
  // Mobile menu toggle function
  const toggleMobileMenu = () => {
    setIsOpen(!isOpen);
  };
  
  // Language/Currency/Country data
  const countries = [
    { code: 'US', name: 'United States', flag: '🇺🇸' },
    { code: 'CA', name: 'Canada', flag: '🇨🇦' },
    { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
    { code: 'DE', name: 'Germany', flag: '🇩🇪' },
    { code: 'FR', name: 'France', flag: '🇫🇷' },
    { code: 'JP', name: 'Japan', flag: '🇯🇵' },
    { code: 'AU', name: 'Australia', flag: '🇦🇺' },
    { code: 'IN', name: 'India', flag: '🇮🇳' }
  ];
  
  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'pt', name: 'Português', flag: '🇵🇹' },
    { code: 'it', name: 'Italiano', flag: '🇮🇹' }
  ];
  
  const currencies = [
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
    { code: 'GBP', name: 'British Pound', symbol: '£' },
    { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
    { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
    { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF' },
    { code: 'INR', name: 'Indian Rupee', symbol: '₹' }
  ];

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

  const toggleSection = (section: string) => {
    setExpandedSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const isExpanded = (section: string) => expandedSections.includes(section);

  const openMenu = () => {
    setIsOpen(true);
    document.body.classList.add('menu-open');
    setTimeout(() => setIsAnimating(true), 10);
  };

  const closeMenu = () => {
    setIsAnimating(false);
    document.body.classList.remove('menu-open');
    setTimeout(() => setIsOpen(false), 300);
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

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
      setIsOpen(false); // Close mobile menu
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
    item.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredRecent = recentSearches.filter(item => 
    item.toLowerCase().includes(searchQuery.toLowerCase())
  );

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

  return (
    <>
      {/* Hamburger Menu Button */}
      <button
        onClick={openMenu}
        className="lg:hidden p-2 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          {/* Backdrop */}
          <div 
            className={`fixed inset-0 bg-black bg-opacity-60 z-[90] transition-opacity duration-300 ${isAnimating ? 'opacity-100' : 'opacity-0'}`}
            onClick={closeMenu}
            style={{ touchAction: 'none' }}
          />
          
          {/* Menu Panel */}
          <div className={`fixed left-0 top-0 h-full w-full bg-white dark:bg-gray-800 shadow-xl flex flex-col z-[100] transform transition-transform duration-300 ease-out ${isAnimating ? 'translate-x-0' : '-translate-x-full'}`}
            style={{ touchAction: 'pan-y' }}>
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b dark:border-gray-700 flex-shrink-0 bg-gray-100 dark:bg-gray-800">
              <div className="flex items-center">
                <span className="bg-red-500 text-white px-3 py-2 rounded mr-3 font-bold text-xl">A</span>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-gray-900 dark:text-white leading-tight">AVEENIX</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400 -mt-1 self-end">Express</span>
                </div>
              </div>
              <button
                onClick={closeMenu}
                className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Sticky Search Bar */}
            <div className="sticky top-0 z-10 bg-white dark:bg-gray-800 px-4 py-3 border-b border-gray-200 dark:border-gray-600 shadow-sm">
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

            {/* Menu Content */}
            <div className="flex-1 overflow-y-auto">
              <div className="pt-6 px-4 pb-6 space-y-6">
              {/* Categories Section */}
              <div>
                <button
                  onClick={() => toggleSection('categories')}
                  onTouchEnd={(e) => e.currentTarget.blur()}
                  className={`flex items-center justify-between w-full text-left font-semibold mb-3 transition-colors focus:outline-none active:scale-95 px-4 py-3 rounded-lg text-white hover-color-bg ${
                    isExpanded('categories') ? '' : 'bg-gray-600 dark:bg-gray-700'
                  }`}
                  style={isExpanded('categories') ? { backgroundColor: 'var(--primary-color)' } : {}}
                >
                  <span>Categories</span>
                  {isExpanded('categories') ? (
                    <ChevronDown className="w-5 h-5 text-white" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-white" />
                  )}
                </button>
                
                {isExpanded('categories') && (
                  <div className="space-y-2 ml-4">
                    {mockCategories.map((category) => (
                      <a
                        key={category.id}
                        href="#"
                        className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-2 px-3 rounded-lg transition-all duration-200 active:bg-gray-200 dark:active:bg-gray-600"
                        onClick={() => setIsOpen(false)}
                      >
                        {(() => {
                          const IconComponent = getCategoryIcon(category.name);
                          return <IconComponent className="w-4 h-4 mr-3 theme-color" />;
                        })()}
                        <span className="flex-1">{category.name}</span>
                        {category.isHot && (
                          <span className="ml-auto bg-red-500 text-white text-xs px-2 py-1 rounded">Hot</span>
                        )}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Continuous Content Section */}
              <div className="border-t dark:border-gray-700 pt-6 space-y-6">


                {/* Best Sellers */}
                <div>
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-4 text-white mb-3">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-lg">🏆 Best Sellers</h4>
                      <div className="bg-white/20 px-2 py-1 rounded text-xs font-medium">
                        Popular
                      </div>
                    </div>
                    <p className="text-sm opacity-90">Top-rated customer favorites!</p>
                  </div>
                  <div className="space-y-2">
                    {bestSellerProducts.slice(0, 5).map((product, index) => (
                      <a key={product.id} href="#" className="flex items-center space-x-3 p-2.5 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                        <img 
                          src={product.imageUrl} 
                          alt={product.name}
                          className="w-10 h-10 object-cover rounded-md bg-gray-200 dark:bg-gray-600"
                        />
                        <div className="flex-1 min-w-0">
                          <h5 className="text-sm font-medium text-gray-900 dark:text-white truncate">
                            {product.name}
                          </h5>
                          <p className="text-sm font-semibold theme-color">
                            ${product.price}
                          </p>
                        </div>
                        <span className="text-xs font-medium theme-color">#{index + 1}</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Featured Products */}
                <div>
                  <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg p-4 text-white mb-3">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-lg">⭐ Featured Products</h4>
                      <div className="bg-white/20 px-2 py-1 rounded text-xs font-medium">
                        Curated
                      </div>
                    </div>
                    <p className="text-sm opacity-90">Hand-picked by our experts!</p>
                  </div>
                  <div className="space-y-2">
                    {featuredProducts.slice(0, 5).map((product) => (
                      <a key={product.id} href="#" className="flex items-center space-x-3 p-2.5 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                        <img 
                          src={product.imageUrl} 
                          alt={product.name}
                          className="w-10 h-10 object-cover rounded-md bg-gray-200 dark:bg-gray-600"
                        />
                        <div className="flex-1 min-w-0">
                          <h5 className="text-sm font-medium text-gray-900 dark:text-white truncate">
                            {product.name}
                          </h5>
                          <p className="text-sm font-semibold theme-color">
                            ${product.price}
                          </p>
                        </div>
                        <span className="text-xs font-medium bg-green-100 text-green-800 px-2 py-0.5 rounded">NEW</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Hot Products */}
                <div>
                  <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-lg p-4 text-white mb-3">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-lg">🔥 Hot Products</h4>
                      <div className="bg-white/20 px-2 py-1 rounded text-xs font-medium animate-pulse">
                        Trending
                      </div>
                    </div>
                    <p className="text-sm opacity-90">Most popular items right now!</p>
                  </div>
                  <div className="space-y-2">
                    {hotProducts.slice(0, 5).map((product) => (
                      <a key={product.id} href="#" className="flex items-center space-x-3 p-2.5 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                        <img 
                          src={product.imageUrl} 
                          alt={product.name}
                          className="w-10 h-10 object-cover rounded-md bg-gray-200 dark:bg-gray-600"
                        />
                        <div className="flex-1 min-w-0">
                          <h5 className="text-sm font-medium text-gray-900 dark:text-white truncate">
                            {product.name}
                          </h5>
                          <p className="text-sm font-semibold theme-color">
                            ${product.price}
                          </p>
                        </div>
                        <span className="text-xs bg-orange-100 text-orange-800 px-2 py-0.5 rounded font-medium">HOT</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Flash Sale */}
                <div>
                  <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-4 text-white mb-3">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-lg">⚡ Flash Sale</h4>
                      <div className="bg-white/20 px-2 py-1 rounded text-xs font-mono">
                        23:45:12
                      </div>
                    </div>
                    <p className="text-sm opacity-90">Limited time offers - Don't miss out!</p>
                  </div>
                  <div className="space-y-2">
                    {flashSaleProducts.slice(0, 5).map((product) => (
                      <a key={product.id} href="#" className="flex items-center space-x-3 p-2.5 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                        <img 
                          src={product.imageUrl} 
                          alt={product.name}
                          className="w-10 h-10 object-cover rounded-md bg-gray-200 dark:bg-gray-600"
                        />
                        <div className="flex-1 min-w-0">
                          <h5 className="text-sm font-medium text-gray-900 dark:text-white truncate">
                            {product.name}
                          </h5>
                          <div className="flex items-center space-x-1">
                            <p className="text-sm font-semibold theme-color">
                              ${product.price}
                            </p>
                            <span className="text-xs text-gray-500 line-through">
                              ${(parseFloat(product.price) * 1.5).toFixed(2)}
                            </span>
                          </div>
                        </div>
                        <span className="text-xs bg-red-100 text-red-800 px-2 py-0.5 rounded font-medium">-33%</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Account Section */}
                <div>
                  <button
                    onClick={() => toggleSection('account')}
                    onTouchEnd={(e) => e.currentTarget.blur()}
                    className={`flex items-center justify-between w-full text-left font-semibold mb-3 transition-colors focus:outline-none active:scale-95 px-4 py-3 rounded-lg text-white hover-color-bg ${
                      isExpanded('account') ? '' : 'bg-gray-600 dark:bg-gray-700'
                    }`}
                    style={isExpanded('account') ? { backgroundColor: 'var(--primary-color)' } : {}}
                  >
                    <span>Account</span>
                    {isExpanded('account') ? (
                      <ChevronDown className="w-5 h-5 text-white" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-white" />
                    )}
                  </button>
                  
                  {isExpanded('account') && (
                    <div className="space-y-2 ml-4">
                      {isLoggedIn ? (
                        <>
                          <div className="flex items-center text-gray-600 dark:text-gray-300 py-2 px-3 rounded-lg bg-gray-100 dark:bg-gray-700">
                            {user?.avatar ? (
                              <img 
                                src={user.avatar} 
                                alt={user.name}
                                className="w-4 h-4 mr-3 rounded-full"
                              />
                            ) : (
                              <UserCircle className="w-4 h-4 mr-3 theme-color" />
                            )}
                            <span className="flex-1 font-medium">Welcome, {user?.name}!</span>
                          </div>
                          <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-2 px-3 rounded-lg transition-all duration-200 active:bg-gray-200 dark:active:bg-gray-600">
                            <User className="w-4 h-4 mr-3 theme-color" />
                            <span className="flex-1">My Account</span>
                          </a>
                          <button 
                            onClick={logout}
                            className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-2 px-3 rounded-lg transition-all duration-200 active:bg-gray-200 dark:active:bg-gray-600 w-full text-left"
                          >
                            <LogOut className="w-4 h-4 mr-3 theme-color" />
                            <span className="flex-1">Logout</span>
                          </button>
                        </>
                      ) : (
                        <>
                          <button 
                            onClick={() => {
                              // Login functionality handled by parent component
                            }}
                            className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-2 px-3 rounded-lg transition-all duration-200 active:bg-gray-200 dark:active:bg-gray-600 w-full text-left"
                          >
                            <UserCircle className="w-4 h-4 mr-3 theme-color" />
                            <span className="flex-1">Login / Register</span>
                          </button>
                        </>
                      )}
                      <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-2 px-3 rounded-lg transition-all duration-200 active:bg-gray-200 dark:active:bg-gray-600">
                        <Scale className="w-4 h-4 mr-3 theme-color" />
                        <span className="flex-1">Compare Products</span>
                      </a>
                      <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-2 px-3 rounded-lg transition-all duration-200 active:bg-gray-200 dark:active:bg-gray-600">
                        <Heart className="w-4 h-4 mr-3 theme-color" />
                        <span className="flex-1">Wishlist</span>
                      </a>
                      <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-2 px-3 rounded-lg transition-all duration-200 active:bg-gray-200 dark:active:bg-gray-600">
                        <Store className="w-4 h-4 mr-3 theme-color" />
                        <span className="flex-1">Sellers</span>
                      </a>
                      <button 
                        onClick={() => {
                          setIsStoreLocatorOpen(true);
                          setIsOpen(false);
                        }}
                        className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-2 px-3 rounded-lg transition-all duration-200 active:bg-gray-200 dark:active:bg-gray-600 w-full"
                      >
                        <MapPin className="w-4 h-4 mr-3 theme-color" />
                        <span className="flex-1">Store Locator</span>
                      </button>
                      <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-2 px-3 rounded-lg transition-all duration-200 active:bg-gray-200 dark:active:bg-gray-600">
                        <Package className="w-4 h-4 mr-3 theme-color" />
                        <span className="flex-1">Track Order</span>
                      </a>
                      <button 
                        onClick={() => {
                          setIsCustomerSupportOpen(true);
                          setIsOpen(false);
                        }}
                        className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-2 px-3 rounded-lg transition-all duration-200 active:bg-gray-200 dark:active:bg-gray-600 w-full"
                      >
                        <Headphones className="w-4 h-4 mr-3 theme-color" />
                        <span className="flex-1">Customer Support</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Services Section */}
                <div>
                  <button
                    onClick={() => toggleSection('services')}
                    onTouchEnd={(e) => e.currentTarget.blur()}
                    className={`flex items-center justify-between w-full text-left font-semibold mb-3 transition-all duration-200 focus:outline-none active:scale-95 px-4 py-3 rounded-lg text-white hover-color-bg ${
                      isExpanded('services') ? '' : 'bg-gray-600 dark:bg-gray-700'
                    }`}
                    style={isExpanded('services') ? { backgroundColor: 'var(--primary-color)' } : {}}
                  >
                    <span>Services</span>
                    {isExpanded('services') ? (
                      <ChevronDown className="w-5 h-5 text-white" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-white" />
                    )}
                  </button>
                  
                  {isExpanded('services') && (
                    <div className="space-y-2 ml-4">
                      <button 
                        onClick={() => {
                          setIsStoreLocatorOpen(true);
                          setIsOpen(false);
                        }}
                        className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-2 px-3 rounded-lg transition-all duration-200 active:bg-gray-200 dark:active:bg-gray-600 w-full"
                      >
                        <MapPin className="w-4 h-4 mr-3 theme-color" />
                        <span className="flex-1">Store Locator</span>
                      </button>
                      <button 
                        onClick={() => {
                          setIsCustomerSupportOpen(true);
                          setIsOpen(false);
                        }}
                        className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-2 px-3 rounded-lg transition-all duration-200 active:bg-gray-200 dark:active:bg-gray-600 w-full"
                      >
                        <Headphones className="w-4 h-4 mr-3 theme-color" />
                        <span className="flex-1">Customer Support</span>
                      </button>
                      <button 
                        onClick={() => {
                          setIsCustomerSupportOpen(true);
                          setIsOpen(false);
                        }}
                        className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-2 px-3 rounded-lg transition-all duration-200 active:bg-gray-200 dark:active:bg-gray-600 w-full"
                      >
                        <MessageCircle className="w-4 h-4 mr-3 theme-color" />
                        <span className="flex-1">Live Chat</span>
                      </button>
                      <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-2 px-3 rounded-lg transition-all duration-200 active:bg-gray-200 dark:active:bg-gray-600">
                        <Package className="w-4 h-4 mr-3 theme-color" />
                        <span className="flex-1">Returns & Exchanges</span>
                      </a>
                    </div>
                  )}
                </div>

                {/* Settings Section */}
                <div>
                  <button
                    onClick={() => toggleSection('settings')}
                    onTouchEnd={(e) => e.currentTarget.blur()}
                    className={`flex items-center justify-between w-full text-left font-semibold mb-3 transition-colors focus:outline-none active:scale-95 px-4 py-3 rounded-lg text-white hover-color-bg ${
                      isExpanded('settings') ? '' : 'bg-gray-600 dark:bg-gray-700'
                    }`}
                    style={isExpanded('settings') ? { backgroundColor: 'var(--primary-color)' } : {}}
                  >
                    <span>Settings</span>
                    {isExpanded('settings') ? (
                      <ChevronDown className="w-5 h-5 text-white" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-white" />
                    )}
                  </button>
                  
                  {isExpanded('settings') && (
                    <div className="space-y-2 ml-4">
                      {/* Country Selector */}
                      <div className="py-2 px-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
                        <button 
                          onClick={() => toggleSection('countrySelector')}
                          className="flex items-center justify-between w-full"
                        >
                          <div className="flex items-center">
                            <Globe className="w-4 h-4 mr-3 theme-color" />
                            <span className="text-gray-600 dark:text-gray-300">Country</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm">{selectedCountry.flag}</span>
                            <span className="text-sm text-gray-500">{selectedCountry.code}</span>
                            <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isExpanded('countrySelector') ? 'rotate-180' : ''}`} />
                          </div>
                        </button>
                        
                        {isExpanded('countrySelector') && (
                          <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-600 max-h-40 overflow-y-auto">
                            <div className="space-y-1">
                              {countries.map((country) => (
                                <button
                                  key={country.code}
                                  onClick={() => {
                                    setSelectedCountry(country);
                                    toggleSection('countrySelector');
                                  }}
                                  className={`w-full flex items-center justify-between p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                                    selectedCountry.code === country.code ? 'bg-gray-100 dark:bg-gray-700' : ''
                                  }`}
                                >
                                  <div className="flex items-center space-x-3">
                                    <span className="text-lg">{country.flag}</span>
                                    <span className="text-sm text-gray-700 dark:text-gray-300">{country.name}</span>
                                  </div>
                                  <span className="text-xs text-gray-500">{country.code}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                      
                      {/* Language Selector */}
                      <div className="py-2 px-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
                        <button 
                          onClick={() => toggleSection('languageSelector')}
                          className="flex items-center justify-between w-full"
                        >
                          <div className="flex items-center">
                            <Languages className="w-4 h-4 mr-3 theme-color" />
                            <span className="text-gray-600 dark:text-gray-300">Language</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm">{selectedLanguage.flag}</span>
                            <span className="text-sm text-gray-500">{selectedLanguage.name}</span>
                            <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isExpanded('languageSelector') ? 'rotate-180' : ''}`} />
                          </div>
                        </button>
                        
                        {isExpanded('languageSelector') && (
                          <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-600 max-h-40 overflow-y-auto">
                            <div className="space-y-1">
                              {languages.map((language) => (
                                <button
                                  key={language.code}
                                  onClick={() => {
                                    setSelectedLanguage(language);
                                    toggleSection('languageSelector');
                                  }}
                                  className={`w-full flex items-center justify-between p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                                    selectedLanguage.code === language.code ? 'bg-gray-100 dark:bg-gray-700' : ''
                                  }`}
                                >
                                  <div className="flex items-center space-x-3">
                                    <span className="text-lg">{language.flag}</span>
                                    <span className="text-sm text-gray-700 dark:text-gray-300">{language.name}</span>
                                  </div>
                                  <span className="text-xs text-gray-500">{language.code}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                      
                      {/* Currency Selector */}
                      <div className="py-2 px-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
                        <button 
                          onClick={() => toggleSection('currencySelector')}
                          className="flex items-center justify-between w-full"
                        >
                          <div className="flex items-center">
                            <DollarSign className="w-4 h-4 mr-3 theme-color" />
                            <span className="text-gray-600 dark:text-gray-300">Currency</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-medium">{selectedCurrency.symbol}</span>
                            <span className="text-sm text-gray-500">{selectedCurrency.code}</span>
                            <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isExpanded('currencySelector') ? 'rotate-180' : ''}`} />
                          </div>
                        </button>
                        
                        {isExpanded('currencySelector') && (
                          <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-600 max-h-40 overflow-y-auto">
                            <div className="space-y-1">
                              {currencies.map((currency) => (
                                <button
                                  key={currency.code}
                                  onClick={() => {
                                    setSelectedCurrency(currency);
                                    toggleSection('currencySelector');
                                  }}
                                  className={`w-full flex items-center justify-between p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                                    selectedCurrency.code === currency.code ? 'bg-gray-100 dark:bg-gray-700' : ''
                                  }`}
                                >
                                  <div className="flex items-center space-x-3">
                                    <span className="text-lg font-bold">{currency.symbol}</span>
                                    <span className="text-sm text-gray-700 dark:text-gray-300">{currency.name}</span>
                                  </div>
                                  <span className="text-xs text-gray-500">{currency.code}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
                        <div className="flex items-center">
                          <Moon className="w-4 h-4 mr-3 theme-color" />
                          <span className="text-gray-600 dark:text-gray-300">Dark Mode</span>
                        </div>
                        <button
                          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            theme === "dark" ? "hover-color-bg" : "bg-gray-300"
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              theme === "dark" ? "translate-x-6" : "translate-x-1"
                            }`}
                          />
                        </button>
                      </div>
                      <div className="py-2 px-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
                        <button 
                          onClick={() => toggleSection('colorPicker')}
                          className="flex items-center justify-between w-full"
                        >
                          <div className="flex items-center">
                            <Palette className="w-4 h-4 mr-3 theme-color" />
                            <span className="text-gray-600 dark:text-gray-300">Color Theme</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-500 hover-color-text capitalize">
                              {colorTheme}
                            </span>
                            <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isExpanded('colorPicker') ? 'rotate-180' : ''}`} />
                          </div>
                        </button>
                        
                        {isExpanded('colorPicker') && (
                          <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-600">
                            {/* Header */}
                            <div className="flex items-center space-x-2 mb-4">
                              <Palette className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                              <h3 className="text-sm font-medium text-gray-900 dark:text-white">Choose Theme Color</h3>
                            </div>

                            {/* Popular Colors */}
                            <div className="mb-4">
                              <h4 className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-3 uppercase tracking-wide">Popular</h4>
                              <div className="grid grid-cols-3 gap-3">
                                {[
                                  { value: 'yellow', name: 'Yellow', color: 'hsl(43, 96%, 56%)' },
                                  { value: 'blue', name: 'Blue', color: 'hsl(217, 91%, 60%)' },
                                  { value: 'green', name: 'Green', color: 'hsl(160, 84%, 39%)' },
                                  { value: 'purple', name: 'Purple', color: 'hsl(262, 83%, 58%)' },
                                  { value: 'red', name: 'Red', color: 'hsl(0, 84%, 60%)' },
                                  { value: 'orange', name: 'Orange', color: 'hsl(21, 90%, 48%)' }
                                ].map((option) => (
                                  <button
                                    key={option.value}
                                    onClick={() => setColorTheme(option.value as any)}
                                    className={`group flex flex-col items-center space-y-2 p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 ${
                                      colorTheme === option.value ? 'bg-gray-100 dark:bg-gray-700 ring-2 ring-blue-500 dark:ring-blue-400' : ''
                                    }`}
                                    title={`Switch to ${option.name} theme`}
                                  >
                                    <div 
                                      className="w-10 h-10 rounded-xl border-2 border-gray-300 dark:border-gray-600 shadow-lg group-hover:scale-110 transition-transform duration-200 flex items-center justify-center"
                                      style={{ backgroundColor: option.color }}
                                    >
                                      <Palette className="w-5 h-5 text-white drop-shadow-sm" />
                                    </div>
                                    <span className="text-xs text-gray-700 dark:text-gray-300 font-medium">{option.name}</span>
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* Extended Colors */}
                            <div>
                              <h4 className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-3 uppercase tracking-wide">Extended Palette</h4>
                              <div className="grid grid-cols-3 gap-3">
                                {[
                                  { value: 'teal', name: 'Teal', color: 'hsl(173, 58%, 39%)' },
                                  { value: 'indigo', name: 'Indigo', color: 'hsl(231, 48%, 48%)' },
                                  { value: 'pink', name: 'Pink', color: 'hsl(328, 85%, 70%)' },
                                  { value: 'lime', name: 'Lime', color: 'hsl(84, 81%, 44%)' },
                                  { value: 'cyan', name: 'Cyan', color: 'hsl(188, 78%, 41%)' },
                                  { value: 'amber', name: 'Amber', color: 'hsl(43, 96%, 56%)' },
                                  { value: 'emerald', name: 'Emerald', color: 'hsl(160, 84%, 39%)' },
                                  { value: 'violet', name: 'Violet', color: 'hsl(258, 90%, 66%)' },
                                  { value: 'rose', name: 'Rose', color: 'hsl(330, 81%, 60%)' },
                                  { value: 'sky', name: 'Sky', color: 'hsl(200, 98%, 39%)' },
                                  { value: 'fuchsia', name: 'Fuchsia', color: 'hsl(292, 84%, 61%)' },
                                  { value: 'slate', name: 'Slate', color: 'hsl(215, 16%, 47%)' }
                                ].map((option) => (
                                  <button
                                    key={option.value}
                                    onClick={() => setColorTheme(option.value as any)}
                                    className={`group flex flex-col items-center space-y-2 p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 ${
                                      colorTheme === option.value ? 'bg-gray-100 dark:bg-gray-700 ring-2 ring-blue-500 dark:ring-blue-400' : ''
                                    }`}
                                    title={`Switch to ${option.name} theme`}
                                  >
                                    <div 
                                      className="w-10 h-10 rounded-xl border-2 border-gray-300 dark:border-gray-600 shadow-lg group-hover:scale-110 transition-transform duration-200 flex items-center justify-center"
                                      style={{ backgroundColor: option.color }}
                                    >
                                      <Palette className="w-5 h-5 text-white drop-shadow-sm" />
                                    </div>
                                    <span className="text-xs text-gray-700 dark:text-gray-300 font-medium">{option.name}</span>
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Legal & Policies */}
                <div>
                  <button
                    onClick={() => toggleSection('legal')}
                    onTouchEnd={(e) => e.currentTarget.blur()}
                    className={`flex items-center justify-between w-full text-left font-semibold mb-3 transition-all duration-200 focus:outline-none active:scale-95 px-4 py-3 rounded-lg text-white hover-color-bg ${
                      isExpanded('legal') ? '' : 'bg-gray-600 dark:bg-gray-700'
                    }`}
                    style={isExpanded('legal') ? { backgroundColor: 'var(--primary-color)' } : {}}
                  >
                    <span>Legal & Policies</span>
                    {isExpanded('legal') ? (
                      <ChevronDown className="w-5 h-5 text-white" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-white" />
                    )}
                  </button>
                  
                  {isExpanded('legal') && (
                    <div className="space-y-2 ml-4">
                      <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-2 px-3 rounded-lg transition-all duration-200 active:bg-gray-200 dark:active:bg-gray-600">
                        <FileText className="w-4 h-4 mr-3 theme-color" />
                        <span className="flex-1">Cookie Policy</span>
                      </a>
                      <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-2 px-3 rounded-lg transition-all duration-200 active:bg-gray-200 dark:active:bg-gray-600">
                        <Shield className="w-4 h-4 mr-3 theme-color" />
                        <span className="flex-1">Privacy Policy</span>
                      </a>
                      <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-2 px-3 rounded-lg transition-all duration-200 active:bg-gray-200 dark:active:bg-gray-600">
                        <Lock className="w-4 h-4 mr-3 theme-color" />
                        <span className="flex-1">Security Policy</span>
                      </a>
                      <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-2 px-3 rounded-lg transition-all duration-200 active:bg-gray-200 dark:active:bg-gray-600">
                        <Store className="w-4 h-4 mr-3 theme-color" />
                        <span className="flex-1">Seller Policy</span>
                      </a>
                      <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-2 px-3 rounded-lg transition-all duration-200 active:bg-gray-200 dark:active:bg-gray-600">
                        <Map className="w-4 h-4 mr-3 theme-color" />
                        <span className="flex-1">Site Map</span>
                      </a>
                      <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-2 px-3 rounded-lg transition-all duration-200 active:bg-gray-200 dark:active:bg-gray-600">
                        <ScrollText className="w-4 h-4 mr-3 theme-color" />
                        <span className="flex-1">Terms of Service</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

            {/* Footer Section - Fixed at bottom */}
            <div className="flex-shrink-0 p-4 border-t dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
              <div className="text-center text-xs text-gray-500 dark:text-gray-400">
                <p>© 2025 AVEENIX. All rights reserved.</p>
              </div>
            </div>

          </div>
        </div>
      )}
      
      {/* Services Modals */}
      <StoreLocatorModal 
        isOpen={isStoreLocatorOpen} 
        onClose={() => setIsStoreLocatorOpen(false)} 
      />
      <CustomerSupportModal 
        isOpen={isCustomerSupportOpen} 
        onClose={() => setIsCustomerSupportOpen(false)} 
      />
    </>
  );
}