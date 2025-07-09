import { useState } from "react";
import { X, Menu, Bell, Search, Globe, Languages, DollarSign, Moon, Palette, Store, MapPin, Package, Zap, ShirtIcon as Shirt, Mountain, User, Crown, Flame, Waves, Briefcase, Circle, ShoppingBag, Shield, FileText, Lock, Scale, Map, ScrollText, Heart, UserCircle, LogOut, Clock, TrendingUp, ChevronDown, ChevronRight } from "lucide-react";
import { useTheme } from "../components/providers/ThemeProvider";
import { useAuth } from "../components/providers/AuthProvider";
import { mockCategories, featuredProducts, bestSellerProducts, hotProducts, flashSaleProducts } from "@/lib/products";

export default function TestMobile() {
  const { theme, setTheme, colorTheme, setColorTheme } = useTheme();
  const { user, isLoggedIn, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(true); // Always open for testing
  const [expandedSections, setExpandedSections] = useState<string[]>([]);
  const [notificationCount] = useState(3);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const toggleSection = (section: string) => {
    setExpandedSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const isExpanded = (section: string) => expandedSections.includes(section);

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
    };
    return iconMap[categoryName] || ShoppingBag;
  };

  const colorOptions = [
    { name: "Yellow", value: "#FACC15", category: "popular" },
    { name: "Blue", value: "#3B82F6", category: "popular" },
    { name: "Green", value: "#10B981", category: "popular" },
    { name: "Red", value: "#EF4444", category: "popular" },
    { name: "Purple", value: "#8B5CF6", category: "popular" },
    { name: "Orange", value: "#F97316", category: "popular" },
    { name: "Pink", value: "#EC4899", category: "extended" },
    { name: "Teal", value: "#14B8A6", category: "extended" },
    { name: "Indigo", value: "#6366F1", category: "extended" },
    { name: "Rose", value: "#F43F5E", category: "extended" },
    { name: "Emerald", value: "#059669", category: "extended" },
    { name: "Amber", value: "#F59E0B", category: "extended" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 p-4 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Mobile Menu Test</h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Test page for mobile menu overflow issues and improvements
        </p>
      </div>

      {/* Mobile Menu Test Container */}
      <div className="max-w-md mx-auto bg-white dark:bg-gray-800 shadow-xl h-screen flex flex-col">
        {/* Mobile Menu Header - Fixed */}
        <div className="flex items-center justify-between p-4 border-b dark:border-gray-700 bg-gray-100 dark:bg-gray-800 flex-shrink-0">
          <div className="flex items-center">
            <span className="bg-red-500 text-white px-3 py-2 rounded mr-3 font-bold text-xl">A</span>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-gray-900 dark:text-white leading-tight">AVEENIX</span>
              <span className="text-xs text-gray-500 dark:text-gray-400 -mt-1 self-end">Express</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="relative p-2 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                {notificationCount}
              </span>
            </button>
            <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Scrollable Content Area - Properly constrained */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 space-y-4 pb-6">
            {/* Search Bar */}
            <div className="relative">
              <form className="flex rounded-full p-1" style={{ backgroundColor: 'var(--primary-color)' }}>
                <input
                  type="text"
                  placeholder="Search for Products"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 px-4 py-2 bg-white dark:bg-gray-700 rounded-full text-sm focus:outline-none"
                />
                <button type="submit" className="p-2 rounded-full">
                  <Search className="w-5 h-5 text-white" />
                </button>
              </form>
            </div>

            {/* Categories Section */}
            <div className="border-b dark:border-gray-700 pb-4">
              <button
                onClick={() => toggleSection('categories')}
                className="flex items-center justify-between w-full py-2 text-left"
              >
                <span className="text-lg font-semibold text-gray-900 dark:text-white">Categories</span>
                {isExpanded('categories') ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
              </button>
              
              {isExpanded('categories') && (
                <div className="mt-2 space-y-2">
                  {mockCategories.slice(0, 8).map((category) => {
                    const IconComponent = getCategoryIcon(category.name);
                    return (
                      <div key={category.id} className="flex items-center py-2 px-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                        <IconComponent className="w-5 h-5 mr-3 text-gray-600 dark:text-gray-400" />
                        <span className="text-sm text-gray-900 dark:text-white">{category.name}</span>
                        {category.isHot && (
                          <span className="ml-auto text-xs bg-red-500 text-white px-2 py-1 rounded">HOT</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Best Sellers Section */}
            <div className="border-b dark:border-gray-700 pb-4">
              <button
                onClick={() => toggleSection('bestsellers')}
                className="flex items-center justify-between w-full py-2 text-left"
              >
                <span className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                  <Crown className="w-5 h-5 mr-2 text-yellow-500" />
                  Best Sellers
                </span>
                {isExpanded('bestsellers') ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
              </button>
              
              {isExpanded('bestsellers') && (
                <div className="mt-2 space-y-2">
                  {bestSellerProducts.slice(0, 5).map((product) => (
                    <div key={product.id} className="flex items-center py-2 px-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                      <img src={product.imageUrl} alt={product.name} className="w-10 h-10 rounded mr-3" />
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white">{product.name}</h4>
                        <p className="text-xs text-orange-500 font-semibold">${product.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Featured Products Section */}
            <div className="border-b dark:border-gray-700 pb-4">
              <button
                onClick={() => toggleSection('featured')}
                className="flex items-center justify-between w-full py-2 text-left"
              >
                <span className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                  <Package className="w-5 h-5 mr-2 text-green-500" />
                  Featured Products
                </span>
                {isExpanded('featured') ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
              </button>
              
              {isExpanded('featured') && (
                <div className="mt-2 space-y-2">
                  {featuredProducts.slice(0, 5).map((product) => (
                    <div key={product.id} className="flex items-center py-2 px-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                      <img src={product.imageUrl} alt={product.name} className="w-10 h-10 rounded mr-3" />
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white">{product.name}</h4>
                        <p className="text-xs text-green-500 font-semibold">${product.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Hot Products Section */}
            <div className="border-b dark:border-gray-700 pb-4">
              <button
                onClick={() => toggleSection('hot')}
                className="flex items-center justify-between w-full py-2 text-left"
              >
                <span className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                  <Flame className="w-5 h-5 mr-2 text-red-500" />
                  Hot Products
                </span>
                {isExpanded('hot') ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
              </button>
              
              {isExpanded('hot') && (
                <div className="mt-2 space-y-2">
                  {hotProducts.slice(0, 5).map((product) => (
                    <div key={product.id} className="flex items-center py-2 px-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                      <img src={product.imageUrl} alt={product.name} className="w-10 h-10 rounded mr-3" />
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white">{product.name}</h4>
                        <p className="text-xs text-red-500 font-semibold">${product.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Settings Section */}
            <div className="border-b dark:border-gray-700 pb-4">
              <button
                onClick={() => toggleSection('settings')}
                className="flex items-center justify-between w-full py-2 text-left"
              >
                <span className="text-lg font-semibold text-gray-900 dark:text-white">Settings</span>
                {isExpanded('settings') ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
              </button>
              
              {isExpanded('settings') && (
                <div className="mt-2 space-y-4">
                  {/* Theme Toggle */}
                  <div className="flex items-center justify-between py-2 px-3">
                    <span className="text-sm text-gray-900 dark:text-white flex items-center">
                      <Moon className="w-4 h-4 mr-2" />
                      Dark Mode
                    </span>
                    <button
                      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                      className={`relative w-12 h-6 rounded-full transition-colors ${theme === 'dark' ? 'bg-blue-500' : 'bg-gray-300'}`}
                    >
                      <div className={`absolute w-5 h-5 bg-white rounded-full top-0.5 transition-transform ${theme === 'dark' ? 'translate-x-6' : 'translate-x-0.5'}`} />
                    </button>
                  </div>
                  
                  {/* Color Theme */}
                  <div className="py-2 px-3">
                    <span className="text-sm text-gray-900 dark:text-white flex items-center mb-3">
                      <Palette className="w-4 h-4 mr-2" />
                      Color Theme
                    </span>
                    <div className="grid grid-cols-6 gap-2">
                      {colorOptions.map((color) => (
                        <button
                          key={color.name}
                          onClick={() => setColorTheme(color.value)}
                          className={`w-8 h-8 rounded-full border-2 transition-all ${
                            colorTheme === color.value ? 'border-gray-400 scale-110' : 'border-gray-200'
                          }`}
                          style={{ backgroundColor: color.value }}
                          title={color.name}
                        />
                      ))}
                    </div>
                  </div>
                  
                  {/* Language */}
                  <div className="flex items-center justify-between py-2 px-3">
                    <span className="text-sm text-gray-900 dark:text-white flex items-center">
                      <Languages className="w-4 h-4 mr-2" />
                      Language
                    </span>
                    <span className="text-sm text-gray-500">English</span>
                  </div>
                  
                  {/* Currency */}
                  <div className="flex items-center justify-between py-2 px-3">
                    <span className="text-sm text-gray-900 dark:text-white flex items-center">
                      <DollarSign className="w-4 h-4 mr-2" />
                      Currency
                    </span>
                    <span className="text-sm text-gray-500">USD</span>
                  </div>
                </div>
              )}
            </div>

            {/* Account Section */}
            <div className="border-b dark:border-gray-700 pb-4">
              <button
                onClick={() => toggleSection('account')}
                className="flex items-center justify-between w-full py-2 text-left"
              >
                <span className="text-lg font-semibold text-gray-900 dark:text-white">Account</span>
                {isExpanded('account') ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
              </button>
              
              {isExpanded('account') && (
                <div className="mt-2 space-y-2">
                  <div className="flex items-center py-2 px-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                    <UserCircle className="w-5 h-5 mr-3 text-gray-600 dark:text-gray-400" />
                    <span className="text-sm text-gray-900 dark:text-white">Profile</span>
                  </div>
                  <div className="flex items-center py-2 px-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                    <Heart className="w-5 h-5 mr-3 text-gray-600 dark:text-gray-400" />
                    <span className="text-sm text-gray-900 dark:text-white">Wishlist</span>
                  </div>
                  <div className="flex items-center py-2 px-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                    <Package className="w-5 h-5 mr-3 text-gray-600 dark:text-gray-400" />
                    <span className="text-sm text-gray-900 dark:text-white">Orders</span>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Links */}
            <div className="space-y-2">
              <div className="flex items-center py-2 px-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <Shield className="w-5 h-5 mr-3 text-gray-600 dark:text-gray-400" />
                <span className="text-sm text-gray-900 dark:text-white">Privacy Policy</span>
              </div>
              <div className="flex items-center py-2 px-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <FileText className="w-5 h-5 mr-3 text-gray-600 dark:text-gray-400" />
                <span className="text-sm text-gray-900 dark:text-white">Terms of Service</span>
              </div>
              <div className="flex items-center py-2 px-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <Map className="w-5 h-5 mr-3 text-gray-600 dark:text-gray-400" />
                <span className="text-sm text-gray-900 dark:text-white">Contact Us</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}