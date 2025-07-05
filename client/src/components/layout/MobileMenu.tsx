import { useState, useEffect } from "react";
import { X, Menu, ChevronDown, ChevronRight, Search, Globe, Languages, DollarSign, Moon, Palette, Store, MapPin, Package, Zap, ShirtIcon as Shirt, Mountain, User, Crown, Flame, Waves, Briefcase, Circle, ShoppingBag, Shield, FileText, Lock, Scale, Map, ScrollText } from "lucide-react";
import { useTheme } from "../providers/ThemeProvider";
import { mockCategories, featuredProducts, bestSellerProducts, hotProducts, flashSaleProducts } from "@/lib/products";

export default function MobileMenu() {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>([]);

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
    setTimeout(() => setIsAnimating(true), 10);
  };

  const closeMenu = () => {
    setIsAnimating(false);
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
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div 
            className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${isAnimating ? 'opacity-100' : 'opacity-0'}`}
            onClick={closeMenu}
          />
          
          {/* Menu Panel */}
          <div className={`fixed left-0 top-0 h-full w-full bg-white dark:bg-gray-800 shadow-xl flex flex-col z-50 transform transition-transform duration-300 ease-out ${isAnimating ? 'translate-x-0' : '-translate-x-full'}`}>
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b dark:border-gray-700 flex-shrink-0">
              <div className="flex items-center">
                <span className="bg-red-500 text-white px-3 py-2 rounded mr-3 font-bold text-lg">A</span>
                <span className="text-2xl font-bold text-gray-900 dark:text-white">AVEENIX</span>
              </div>
              <button
                onClick={closeMenu}
                className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Menu Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6" style={{ maxHeight: 'calc(100vh - 140px)' }}>
              {/* Search Bar */}
              <div className="relative">
                <div className="flex rounded-full p-1" style={{ backgroundColor: 'var(--primary-color)' }}>
                  <input
                    type="text"
                    placeholder="Search for Products"
                    className="flex-1 px-4 py-2 bg-white dark:bg-gray-700 rounded-full text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 text-sm focus:outline-none"
                  />
                  <button className="p-2 rounded-full transition-colors hover:bg-white/20">
                    <Search className="w-5 h-5 text-white hover:text-white/80 transition-colors" />
                  </button>
                </div>
              </div>

              {/* Categories Section */}
              <div>
                <button
                  onClick={() => toggleSection('categories')}
                  className="flex items-center justify-between w-full text-left font-semibold text-gray-900 dark:text-white mb-3 hover-color-text transition-colors"
                >
                  <span>Categories</span>
                  {isExpanded('categories') ? (
                    <ChevronDown className="w-5 h-5 theme-color" />
                  ) : (
                    <ChevronRight className="w-5 h-5 theme-color" />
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

              {/* Settings Section */}
              <div>
                <button
                  onClick={() => toggleSection('settings')}
                  className="flex items-center justify-between w-full text-left font-semibold text-gray-900 dark:text-white mb-3 hover-color-text transition-colors"
                >
                  <span>Settings</span>
                  {isExpanded('settings') ? (
                    <ChevronDown className="w-5 h-5 theme-color" />
                  ) : (
                    <ChevronRight className="w-5 h-5 theme-color" />
                  )}
                </button>
                
                {isExpanded('settings') && (
                  <div className="space-y-2 ml-4">
                    <div className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
                      <div className="flex items-center">
                        <Globe className="w-4 h-4 mr-3 theme-color" />
                        <span className="text-gray-600 dark:text-gray-300">Country</span>
                      </div>
                      <span className="text-sm text-gray-500">US</span>
                    </div>
                    <div className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
                      <div className="flex items-center">
                        <Languages className="w-4 h-4 mr-3 theme-color" />
                        <span className="text-gray-600 dark:text-gray-300">Language</span>
                      </div>
                      <span className="text-sm text-gray-500">English</span>
                    </div>
                    <div className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
                      <div className="flex items-center">
                        <DollarSign className="w-4 h-4 mr-3 theme-color" />
                        <span className="text-gray-600 dark:text-gray-300">Currency</span>
                      </div>
                      <span className="text-sm text-gray-500">USD</span>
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
                    <div className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
                      <div className="flex items-center">
                        <Palette className="w-4 h-4 mr-3 theme-color" />
                        <span className="text-gray-600 dark:text-gray-300">Color Theme</span>
                      </div>
                      <button className="text-sm text-gray-500 hover-color-text">
                        Yellow
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Account Section */}
              <div>
                <button
                  onClick={() => toggleSection('account')}
                  className="flex items-center justify-between w-full text-left font-semibold text-gray-900 dark:text-white mb-3 hover-color-text transition-colors"
                >
                  <span>Account</span>
                  {isExpanded('account') ? (
                    <ChevronDown className="w-5 h-5 theme-color" />
                  ) : (
                    <ChevronRight className="w-5 h-5 theme-color" />
                  )}
                </button>
                
                {isExpanded('account') && (
                  <div className="space-y-2 ml-4">
                    <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-2 px-3 rounded-lg transition-all duration-200 active:bg-gray-200 dark:active:bg-gray-600">
                      <User className="w-4 h-4 mr-3 theme-color" />
                      <span className="flex-1">My Account</span>
                    </a>
                    <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-2 px-3 rounded-lg transition-all duration-200 active:bg-gray-200 dark:active:bg-gray-600">
                      <Store className="w-4 h-4 mr-3 theme-color" />
                      <span className="flex-1">Sellers</span>
                    </a>
                    <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-2 px-3 rounded-lg transition-all duration-200 active:bg-gray-200 dark:active:bg-gray-600">
                      <MapPin className="w-4 h-4 mr-3 theme-color" />
                      <span className="flex-1">Store Locator</span>
                    </a>
                    <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-2 px-3 rounded-lg transition-all duration-200 active:bg-gray-200 dark:active:bg-gray-600">
                      <Package className="w-4 h-4 mr-3 theme-color" />
                      <span className="flex-1">Track Order</span>
                    </a>
                  </div>
                )}
              </div>

              {/* Legal & Policies */}
              <div>
                <button
                  onClick={() => toggleSection('legal')}
                  className="flex items-center justify-between w-full text-left font-semibold text-gray-900 dark:text-white mb-3 hover-color-text transition-colors"
                >
                  <span>Legal & Policies</span>
                  {isExpanded('legal') ? (
                    <ChevronDown className="w-5 h-5 theme-color" />
                  ) : (
                    <ChevronRight className="w-5 h-5 theme-color" />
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

              {/* Continuous Content Section */}
              <div className="border-t dark:border-gray-700 pt-4 space-y-4">
                {/* Browse Products Header */}
                <div className="text-center">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Browse Products</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Discover amazing deals and new arrivals</p>
                </div>

                {/* Best Sellers */}
                <div>
                  <div className="flex items-center mb-3">
                    <h4 className="font-semibold text-gray-900 dark:text-white">Best Sellers</h4>
                    <span className="ml-2 text-xs px-2 py-1 rounded-full text-white" style={{ backgroundColor: 'var(--primary-color)' }}>Popular</span>
                  </div>
                  <div className="space-y-3">
                    {bestSellerProducts.map((product) => (
                      <a key={product.id} href="#" className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                        <img 
                          src={product.imageUrl} 
                          alt={product.name}
                          className="w-12 h-12 object-cover rounded-lg bg-gray-200 dark:bg-gray-600"
                        />
                        <div className="flex-1 min-w-0">
                          <h5 className="text-sm font-medium text-gray-900 dark:text-white truncate">
                            {product.name}
                          </h5>
                          <p className="text-sm font-semibold" style={{ color: 'var(--primary-color)' }}>
                            ${product.price}
                          </p>
                        </div>
                        <span className="text-xs font-medium" style={{ color: 'var(--primary-color)' }}>#1</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Featured Products */}
                <div>
                  <div className="flex items-center mb-3">
                    <h4 className="font-semibold text-gray-900 dark:text-white">Featured Products</h4>
                    <span className="ml-2 bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">Curated</span>
                  </div>
                  <div className="space-y-3">
                    {featuredProducts.slice(0, 4).map((product) => (
                      <a key={product.id} href="#" className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                        <img 
                          src={product.imageUrl} 
                          alt={product.name}
                          className="w-12 h-12 object-cover rounded-lg bg-gray-200 dark:bg-gray-600"
                        />
                        <div className="flex-1 min-w-0">
                          <h5 className="text-sm font-medium text-gray-900 dark:text-white truncate">
                            {product.name}
                          </h5>
                          <p className="text-sm text-green-600 dark:text-green-400 font-semibold">
                            ${product.price}
                          </p>
                        </div>
                        <span className="text-xs font-medium text-green-600">NEW</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Hot Products */}
                <div>
                  <div className="flex items-center mb-3">
                    <h4 className="font-semibold text-gray-900 dark:text-white">Hot Products</h4>
                    <span className="ml-2 bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full animate-pulse">🔥 Trending</span>
                  </div>
                  <div className="space-y-3">
                    {hotProducts.map((product) => (
                      <a key={product.id} href="#" className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                        <img 
                          src={product.imageUrl} 
                          alt={product.name}
                          className="w-12 h-12 object-cover rounded-lg bg-gray-200 dark:bg-gray-600"
                        />
                        <div className="flex-1 min-w-0">
                          <h5 className="text-sm font-medium text-gray-900 dark:text-white truncate">
                            {product.name}
                          </h5>
                          <p className="text-sm text-red-600 dark:text-red-400 font-semibold">
                            ${product.price}
                          </p>
                        </div>
                        <span className="text-xs text-red-600 font-medium">HOT</span>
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
                  <div className="space-y-3">
                    {flashSaleProducts.map((product) => (
                      <a key={product.id} href="#" className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                        <img 
                          src={product.imageUrl} 
                          alt={product.name}
                          className="w-12 h-12 object-cover rounded-lg bg-gray-200 dark:bg-gray-600"
                        />
                        <div className="flex-1 min-w-0">
                          <h5 className="text-sm font-medium text-gray-900 dark:text-white truncate">
                            {product.name}
                          </h5>
                          <div className="flex items-center space-x-2">
                            <p className="text-sm text-red-600 dark:text-red-400 font-semibold">
                              ${product.price}
                            </p>
                            <span className="text-xs text-gray-500 line-through">
                              ${(parseFloat(product.price) * 1.5).toFixed(2)}
                            </span>
                            <span className="text-xs bg-red-100 text-red-800 px-1 py-0.5 rounded">
                              -33%
                            </span>
                          </div>
                        </div>
                        <span className="text-xs text-purple-600 font-medium">SALE</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Newsletter Section */}
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Stay Updated</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Get exclusive deals and new arrivals</p>
                  <div className="flex space-x-2">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="flex-1 px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors">
                      Subscribe
                    </button>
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
    </>
  );
}