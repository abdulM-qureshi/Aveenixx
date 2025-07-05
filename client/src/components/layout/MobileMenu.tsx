import { useState, useEffect } from "react";
import { X, Menu, ChevronDown, ChevronRight, Search, Globe, Languages, DollarSign, Moon, Palette, Store, MapPin, Package, Zap, ShirtIcon as Shirt, Mountain, User, Crown, Flame, Waves, Briefcase, Circle, ShoppingBag, Shield, FileText, Lock, Scale, Map, ScrollText } from "lucide-react";
import { useTheme } from "../providers/ThemeProvider";
import { mockCategories, featuredProducts, bestSellerProducts, hotProducts, flashSaleProducts } from "@/lib/products";

export default function MobileMenu() {
  const { theme, setTheme, colorTheme, setColorTheme } = useTheme();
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
                <span className="bg-red-500 text-white px-3 py-2 rounded mr-3 font-bold text-xl">A</span>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-gray-900 dark:text-white leading-tight">AVEENIX</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400 -mt-1 self-end">Express</span>
                </div>
              </div>
              <button
                onClick={closeMenu}
                className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Menu Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4" style={{ maxHeight: 'calc(100vh - 140px)' }}>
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

              {/* Browse Products Banner */}
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-4 text-white">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-lg flex items-center">
                    <ShoppingBag className="w-5 h-5 mr-2" />
                    Browse Products
                  </h4>
                  <div className="bg-white/20 px-2 py-1 rounded text-xs font-medium">
                    Popular
                  </div>
                </div>
                <p className="text-sm opacity-90">Discover our entire product catalog!</p>
              </div>

              {/* Categories Section */}
              <div>
                <button
                  onClick={() => toggleSection('categories')}
                  onTouchEnd={(e) => e.currentTarget.blur()}
                  className="flex items-center justify-between w-full text-left font-semibold mb-3 transition-colors focus:outline-none active:scale-95 px-4 py-3 rounded-lg text-white"
                  style={{ backgroundColor: 'var(--primary-color)' }}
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

              {/* Settings Section */}
              <div>
                <button
                  onClick={() => toggleSection('settings')}
                  onTouchEnd={(e) => e.currentTarget.blur()}
                  className="flex items-center justify-between w-full text-left font-semibold mb-3 transition-colors focus:outline-none active:scale-95 px-4 py-3 rounded-lg text-white bg-gradient-to-r from-blue-500 to-purple-600"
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

              {/* Account Section */}
              <div>
                <button
                  onClick={() => toggleSection('account')}
                  onTouchEnd={(e) => e.currentTarget.blur()}
                  className="flex items-center justify-between w-full text-left font-semibold mb-3 transition-colors focus:outline-none active:scale-95 px-4 py-3 rounded-lg text-white bg-gradient-to-r from-green-500 to-teal-600"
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
                  onTouchEnd={(e) => e.currentTarget.blur()}
                  className="flex items-center justify-between w-full text-left font-semibold mb-3 transition-colors focus:outline-none active:scale-95 px-4 py-3 rounded-lg text-white bg-gradient-to-r from-orange-500 to-red-600"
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

              {/* Continuous Content Section */}
              <div className="border-t dark:border-gray-700 pt-4 space-y-4">


                {/* Best Sellers */}
                <div>
                  <div className="bg-gradient-to-r from-yellow-600 to-orange-600 rounded-lg p-4 text-white mb-3">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-lg">🏆 Best Sellers</h4>
                      <div className="bg-white/20 px-2 py-1 rounded text-xs font-medium">
                        Popular
                      </div>
                    </div>
                    <p className="text-sm opacity-90">Top-rated customer favorites!</p>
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
                          <p className="text-sm font-semibold theme-color">
                            ${product.price}
                          </p>
                        </div>
                        <span className="text-xs font-medium theme-color">#1</span>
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
                          <p className="text-sm font-semibold theme-color">
                            ${product.price}
                          </p>
                        </div>
                        <span className="text-xs font-medium theme-color">NEW</span>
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
                          <p className="text-sm font-semibold theme-color">
                            ${product.price}
                          </p>
                        </div>
                        <span className="text-xs font-medium theme-color">HOT</span>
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
                            <p className="text-sm font-semibold theme-color">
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
                        <span className="text-xs font-medium theme-color">SALE</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Account Section - Moved after Flash Sale */}
                <div>
                  <button
                    onClick={() => toggleSection('account2')}
                    onTouchEnd={(e) => e.currentTarget.blur()}
                    className="flex items-center justify-between w-full text-left font-semibold mb-3 transition-colors focus:outline-none active:scale-95 px-4 py-3 rounded-lg text-white bg-gradient-to-r from-green-500 to-teal-600"
                  >
                    <span>Account</span>
                    {isExpanded('account2') ? (
                      <ChevronDown className="w-5 h-5 text-white" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-white" />
                    )}
                  </button>
                  
                  {isExpanded('account2') && (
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

                {/* Settings Section - Moved after Flash Sale */}
                <div>
                  <button
                    onClick={() => toggleSection('settings2')}
                    onTouchEnd={(e) => e.currentTarget.blur()}
                    className="flex items-center justify-between w-full text-left font-semibold mb-3 transition-colors focus:outline-none active:scale-95 px-4 py-3 rounded-lg text-white bg-gradient-to-r from-blue-500 to-purple-600"
                  >
                    <span>Settings</span>
                    {isExpanded('settings2') ? (
                      <ChevronDown className="w-5 h-5 text-white" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-white" />
                    )}
                  </button>
                  
                  {isExpanded('settings2') && (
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
                      <div className="py-2 px-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
                        <button 
                          onClick={() => toggleSection('colorPicker2')}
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
                            <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isExpanded('colorPicker2') ? 'rotate-180' : ''}`} />
                          </div>
                        </button>
                        
                        {isExpanded('colorPicker2') && (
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

                {/* Legal & Policies - Moved after Flash Sale */}
                <div>
                  <button
                    onClick={() => toggleSection('legal2')}
                    onTouchEnd={(e) => e.currentTarget.blur()}
                    className="flex items-center justify-between w-full text-left font-semibold mb-3 transition-colors focus:outline-none active:scale-95 px-4 py-3 rounded-lg text-white bg-gradient-to-r from-orange-500 to-red-600"
                  >
                    <span>Legal & Policies</span>
                    {isExpanded('legal2') ? (
                      <ChevronDown className="w-5 h-5 text-white" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-white" />
                    )}
                  </button>
                  
                  {isExpanded('legal2') && (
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