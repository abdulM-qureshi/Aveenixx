import Layout from "../components/layout/Layout";
import { useState, useEffect } from 'react';
import { Menu, X, Search, ChevronRight, Smartphone, Laptop, Gamepad2, Watch, Camera, Tablet, Home, ShirtIcon as Shirt, Gift, Zap, Mountain, User, Crown, Flame, Waves, Briefcase, Circle, ShoppingBag } from 'lucide-react';
import { useTheme } from "../components/providers/ThemeProvider";
import { mockCategories, featuredProducts, bestSellerProducts, hotProducts, flashSaleProducts } from "@/lib/products";

export default function TestMenuPage() {
  const { theme } = useTheme();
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
    <Layout>
      <div className="mx-auto px-4 py-8" style={{ maxWidth: '1500px' }}>
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Test Enhanced Mobile Menu</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Click the menu button below to test the continuous scrolling mobile menu experience.
          </p>
          
          {/* Test Menu Button */}
          <button
            onClick={openMenu}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            <Menu className="w-5 h-5 mr-2 inline" />
            Open Enhanced Mobile Menu
          </button>
        </div>

        {/* Enhanced Mobile Menu Overlay */}
        {isOpen && (
          <div className="fixed inset-0 z-50">
            {/* Backdrop */}
            <div 
              className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${isAnimating ? 'opacity-100' : 'opacity-0'}`}
              onClick={closeMenu}
            />
            
            {/* Menu Panel */}
            <div className={`fixed left-0 top-0 h-full w-full max-w-md bg-white dark:bg-gray-800 shadow-xl flex flex-col z-50 transform transition-transform duration-300 ease-out ${isAnimating ? 'translate-x-0' : '-translate-x-full'}`}>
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

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto">
                {/* Search Bar */}
                <div className="p-4">
                  <div className="relative">
                    <div className="flex rounded-full p-1" style={{ backgroundColor: 'var(--primary-color)' }}>
                      <input
                        type="text"
                        placeholder="Search for Products"
                        className="flex-1 px-4 py-3 bg-white dark:bg-gray-700 rounded-full text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 text-sm focus:outline-none"
                      />
                      <button className="px-5 py-3 rounded-full transition-colors flex items-center justify-center hover:bg-white/20">
                        <Search className="w-4 h-4 text-white" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Navigation Sections */}
                <div className="space-y-2 px-4">
                  {/* Categories */}
                  <div>
                    <button
                      onClick={() => toggleSection('categories')}
                      className="w-full flex items-center justify-between p-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
                    >
                      <span className="font-medium text-gray-900 dark:text-white">Categories</span>
                      <ChevronRight className={`w-5 h-5 text-gray-500 transition-transform ${isExpanded('categories') ? 'rotate-90' : ''}`} />
                    </button>
                    {isExpanded('categories') && (
                      <div className="ml-4 space-y-1 mt-2">
                        {mockCategories.slice(0, 8).map((category) => (
                          <a key={category.id} href="#" className="flex items-center p-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
                            {(() => {
                              const IconComponent = getCategoryIcon(category.name);
                              return <IconComponent className="w-4 h-4 mr-2" />;
                            })()}
                            {category.name}
                            {category.isHot && (
                              <span className="ml-auto bg-red-500 text-white text-xs px-2 py-1 rounded">Hot</span>
                            )}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Settings */}
                  <div>
                    <button
                      onClick={() => toggleSection('settings')}
                      className="w-full flex items-center justify-between p-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
                    >
                      <span className="font-medium text-gray-900 dark:text-white">Settings</span>
                      <ChevronRight className={`w-5 h-5 text-gray-500 transition-transform ${isExpanded('settings') ? 'rotate-90' : ''}`} />
                    </button>
                  </div>

                  {/* Account */}
                  <div>
                    <button
                      onClick={() => toggleSection('account')}
                      className="w-full flex items-center justify-between p-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
                    >
                      <span className="font-medium text-gray-900 dark:text-white">Account</span>
                      <ChevronRight className={`w-5 h-5 text-gray-500 transition-transform ${isExpanded('account') ? 'rotate-90' : ''}`} />
                    </button>
                  </div>

                  {/* Legal & Policies */}
                  <div>
                    <button
                      onClick={() => toggleSection('legal')}
                      className="w-full flex items-center justify-between p-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
                    >
                      <span className="font-medium text-gray-900 dark:text-white">Legal & Policies</span>
                      <ChevronRight className={`w-5 h-5 text-gray-500 transition-transform ${isExpanded('legal') ? 'rotate-90' : ''}`} />
                    </button>
                    {isExpanded('legal') && (
                      <div className="ml-4 space-y-1 mt-2">
                        <a href="#" className="block p-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="block p-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="block p-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">Shipping Info</a>
                        <a href="#" className="block p-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">Returns</a>
                      </div>
                    )}
                  </div>
                </div>

                {/* CONTINUOUS SCROLLING CONTENT STARTS HERE */}
                <div className="border-t dark:border-gray-700 mt-6">
                  {/* Browse Section Header */}
                  <div className="p-4 bg-gray-50 dark:bg-gray-900">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Browse Products</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Discover our latest collections</p>
                  </div>

                  {/* Quick Categories Grid */}
                  <div className="p-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Quick Categories</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <a href="#" className="flex items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors">
                        <Smartphone className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2" />
                        <span className="text-sm font-medium text-blue-900 dark:text-blue-100">Phones</span>
                      </a>
                      <a href="#" className="flex items-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors">
                        <Laptop className="w-5 h-5 text-green-600 dark:text-green-400 mr-2" />
                        <span className="text-sm font-medium text-green-900 dark:text-green-100">Laptops</span>
                      </a>
                      <a href="#" className="flex items-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors">
                        <Gamepad2 className="w-5 h-5 text-purple-600 dark:text-purple-400 mr-2" />
                        <span className="text-sm font-medium text-purple-900 dark:text-purple-100">Gaming</span>
                      </a>
                      <a href="#" className="flex items-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors">
                        <Watch className="w-5 h-5 text-orange-600 dark:text-orange-400 mr-2" />
                        <span className="text-sm font-medium text-orange-900 dark:text-orange-100">Watches</span>
                      </a>
                    </div>
                  </div>

                  {/* Best Sellers */}
                  <div className="p-4 border-t dark:border-gray-700">
                    <div className="flex items-center mb-3">
                      <h4 className="font-semibold text-gray-900 dark:text-white">Best Sellers</h4>
                      <span className="ml-2 bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full">Popular</span>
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
                            <p className="text-sm text-orange-600 dark:text-orange-400 font-semibold">
                              ${product.price}
                            </p>
                          </div>
                          <span className="text-xs text-orange-600 font-medium">#1</span>
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Featured Products */}
                  <div className="p-4 border-t dark:border-gray-700">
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
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Hot Products */}
                  <div className="p-4 border-t dark:border-gray-700">
                    <div className="flex items-center mb-3">
                      <h4 className="font-semibold text-gray-900 dark:text-white">Hot Products</h4>
                      <span className="ml-2 bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full animate-pulse">🔥 Trending</span>
                    </div>
                    <div className="space-y-3">
                      {hotProducts.map((product) => (
                        <a key={product.id} href="#" className="flex items-center space-x-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors border border-red-200 dark:border-red-800">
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
                  <div className="p-4 border-t dark:border-gray-700">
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
                        <a key={product.id} href="#" className="flex items-center space-x-3 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors border border-purple-200 dark:border-purple-800">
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
                                ${(product.price * 1.5).toFixed(2)}
                              </span>
                              <span className="text-xs bg-red-100 text-red-800 px-1 py-0.5 rounded">
                                -33%
                              </span>
                            </div>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Trending Now */}
                  <div className="p-4 border-t dark:border-gray-700">
                    <div className="flex items-center mb-3">
                      <h4 className="font-semibold text-gray-900 dark:text-white">Trending Now</h4>
                      <span className="ml-2 bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">📈 Popular</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg text-center">
                        <div className="text-lg font-bold text-blue-600 dark:text-blue-400">🎧</div>
                        <div className="text-xs font-medium text-blue-900 dark:text-blue-100">Audio Gear</div>
                      </div>
                      <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg text-center">
                        <div className="text-lg font-bold text-green-600 dark:text-green-400">💻</div>
                        <div className="text-xs font-medium text-green-900 dark:text-green-100">Tech Accessories</div>
                      </div>
                    </div>
                  </div>

                  {/* Newsletter Signup */}
                  <div className="p-4 border-t dark:border-gray-700">
                    <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                      <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Stay Updated</h4>
                      <p className="text-sm text-blue-700 dark:text-blue-300 mb-3">Get exclusive deals and new arrivals</p>
                      <div className="flex space-x-2">
                        <input 
                          type="email" 
                          placeholder="Your email"
                          className="flex-1 px-3 py-2 text-sm bg-white dark:bg-gray-700 rounded border border-blue-200 dark:border-blue-700 focus:outline-none focus:border-blue-500"
                        />
                        <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded hover:bg-blue-700 transition-colors">
                          Subscribe
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Copyright Footer - Fixed at bottom */}
              <div className="flex-shrink-0 p-4 border-t dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
                <div className="text-center text-xs text-gray-500 dark:text-gray-400">
                  <p>© 2025 AVEENIX. All rights reserved.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}