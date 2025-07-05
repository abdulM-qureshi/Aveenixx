import { useState, useEffect } from "react";
import { X, Menu, ChevronDown, ChevronRight, Search, Globe, Languages, DollarSign, Moon, Palette, Store, MapPin, Package, Zap, ShirtIcon as Shirt, Mountain, User, Crown, Flame, Waves, Briefcase, Circle, ShoppingBag, Shield, FileText, Lock, Scale, Map, ScrollText } from "lucide-react";
import { useTheme } from "../providers/ThemeProvider";
import { mockCategories } from "@/lib/products";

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
          <div className={`fixed left-0 top-0 h-full w-4/5 sm:w-80 bg-white dark:bg-gray-800 shadow-xl flex flex-col z-50 transform transition-transform duration-300 ease-out ${isAnimating ? 'translate-x-0' : '-translate-x-full'}`}>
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
                  className="flex items-center justify-between w-full text-left font-semibold text-gray-900 dark:text-white mb-3"
                >
                  <span>Categories</span>
                  {isExpanded('categories') ? (
                    <ChevronDown className="w-5 h-5" />
                  ) : (
                    <ChevronRight className="w-5 h-5" />
                  )}
                </button>
                
                {isExpanded('categories') && (
                  <div className="space-y-2 ml-4">
                    {mockCategories.map((category) => (
                      <a
                        key={category.id}
                        href="#"
                        className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text py-2"
                        onClick={() => setIsOpen(false)}
                      >
                        {(() => {
                          const IconComponent = getCategoryIcon(category.name);
                          return <IconComponent className="w-4 h-4 mr-3" />;
                        })()}
                        <span>{category.name}</span>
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
                  className="flex items-center justify-between w-full text-left font-semibold text-gray-900 dark:text-white mb-3"
                >
                  <span>Settings</span>
                  {isExpanded('settings') ? (
                    <ChevronDown className="w-5 h-5" />
                  ) : (
                    <ChevronRight className="w-5 h-5" />
                  )}
                </button>
                
                {isExpanded('settings') && (
                  <div className="space-y-2 ml-4">
                    <div className="flex items-center justify-between py-2">
                      <div className="flex items-center">
                        <Globe className="w-4 h-4 mr-3 text-gray-500" />
                        <span className="text-gray-600 dark:text-gray-300">Country</span>
                      </div>
                      <span className="text-sm text-gray-500">US</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <div className="flex items-center">
                        <Languages className="w-4 h-4 mr-3 text-gray-500" />
                        <span className="text-gray-600 dark:text-gray-300">Language</span>
                      </div>
                      <span className="text-sm text-gray-500">English</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <div className="flex items-center">
                        <DollarSign className="w-4 h-4 mr-3 text-gray-500" />
                        <span className="text-gray-600 dark:text-gray-300">Currency</span>
                      </div>
                      <span className="text-sm text-gray-500">USD</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <div className="flex items-center">
                        <Moon className="w-4 h-4 mr-3 text-gray-500" />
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
                    <div className="flex items-center justify-between py-2">
                      <div className="flex items-center">
                        <Palette className="w-4 h-4 mr-3 text-gray-500" />
                        <span className="text-gray-600 dark:text-gray-300">Color Theme</span>
                      </div>
                      <button className="text-sm text-gray-500 hover:text-orange-500">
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
                  className="flex items-center justify-between w-full text-left font-semibold text-gray-900 dark:text-white mb-3"
                >
                  <span>Account</span>
                  {isExpanded('account') ? (
                    <ChevronDown className="w-5 h-5" />
                  ) : (
                    <ChevronRight className="w-5 h-5" />
                  )}
                </button>
                
                {isExpanded('account') && (
                  <div className="space-y-2 ml-4">
                    <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text py-2">
                      <User className="w-4 h-4 mr-3 text-gray-500" />
                      My Account
                    </a>
                    <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text py-2">
                      <Store className="w-4 h-4 mr-3 text-gray-500" />
                      Sellers
                    </a>
                    <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text py-2">
                      <MapPin className="w-4 h-4 mr-3 text-gray-500" />
                      Store Locator
                    </a>
                    <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text py-2">
                      <Package className="w-4 h-4 mr-3 text-gray-500" />
                      Track Order
                    </a>
                  </div>
                )}
              </div>

              {/* Legal & Policies */}
              <div>
                <button
                  onClick={() => toggleSection('legal')}
                  className="flex items-center justify-between w-full text-left font-semibold text-gray-900 dark:text-white mb-3"
                >
                  <span>Legal & Policies</span>
                  {isExpanded('legal') ? (
                    <ChevronDown className="w-5 h-5" />
                  ) : (
                    <ChevronRight className="w-5 h-5" />
                  )}
                </button>
                
                {isExpanded('legal') && (
                  <div className="space-y-2 ml-4">
                    <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text py-2">
                      <FileText className="w-4 h-4 mr-3 text-gray-500" />
                      Cookie Policy
                    </a>
                    <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text py-2">
                      <Shield className="w-4 h-4 mr-3 text-gray-500" />
                      Privacy Policy
                    </a>
                    <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text py-2">
                      <Lock className="w-4 h-4 mr-3 text-gray-500" />
                      Security Policy
                    </a>
                    <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text py-2">
                      <Store className="w-4 h-4 mr-3 text-gray-500" />
                      Seller Policy
                    </a>
                    <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text py-2">
                      <Map className="w-4 h-4 mr-3 text-gray-500" />
                      Site Map
                    </a>
                    <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text py-2">
                      <ScrollText className="w-4 h-4 mr-3 text-gray-500" />
                      Terms of Service
                    </a>
                  </div>
                )}
              </div>

            </div>

            {/* Footer Section - Fixed at bottom */}
            <div className="flex-shrink-0 p-4 border-t dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
              <div className="text-center text-xs text-gray-500 dark:text-gray-400 space-y-1">
                <p>© 2025 Aveenix. All rights reserved.</p>
                <p>Version 1.0.0</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}