import { useState } from "react";
import { X, ChevronDown, ChevronRight, Search, Globe, Languages, Moon, User, Store, MapPin, Package, FileText, Shield, Lock, Scale, Map, ScrollText, ShoppingBag } from "lucide-react";
import { useTheme } from "../components/providers/ThemeProvider";

export default function MenuTest() {
  const { theme, setTheme } = useTheme();
  const [expandedSections, setExpandedSections] = useState<string[]>([]);

  const toggleSection = (section: string) => {
    setExpandedSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const isExpanded = (section: string) => expandedSections.includes(section);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-4">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Mobile Menu Test - Reorganized</h1>
        
        {/* Test Mobile Menu Structure */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-4 space-y-4">
          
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
          <div className="bg-gradient-to-r from-yellow-600 to-orange-600 rounded-lg p-4 text-white">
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
              <div className="ml-4 text-gray-600 dark:text-gray-300">
                <p className="text-sm py-2">• Electronics</p>
                <p className="text-sm py-2">• Fashion</p>
                <p className="text-sm py-2">• Home & Garden</p>
              </div>
            )}
          </div>

          <div className="text-center text-sm text-green-600 font-medium py-2">
            🛍️ PRODUCT DISCOVERY SECTIONS 🛍️
          </div>

          {/* Best Sellers */}
          <div className="bg-gradient-to-r from-yellow-600 to-orange-600 rounded-lg p-4 text-white">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold text-lg">🏆 Best Sellers</h4>
              <div className="bg-white/20 px-2 py-1 rounded text-xs font-medium">
                Popular
              </div>
            </div>
            <p className="text-sm opacity-90">Top-rated customer favorites!</p>
          </div>

          {/* Featured Products */}
          <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg p-4 text-white">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold text-lg">⭐ Featured Products</h4>
              <div className="bg-white/20 px-2 py-1 rounded text-xs font-medium">
                Curated
              </div>
            </div>
            <p className="text-sm opacity-90">Hand-picked by our experts!</p>
          </div>

          {/* Hot Products */}
          <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-lg p-4 text-white">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold text-lg">🔥 Hot Products</h4>
              <div className="bg-white/20 px-2 py-1 rounded text-xs font-medium">
                Trending
              </div>
            </div>
            <p className="text-sm opacity-90">What's trending right now!</p>
          </div>

          {/* Flash Sale */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-4 text-white">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold text-lg">⚡ Flash Sale</h4>
              <div className="bg-white/20 px-2 py-1 rounded text-xs font-mono">
                23:45:12
              </div>
            </div>
            <p className="text-sm opacity-90">Limited time offers - Don't miss out!</p>
          </div>

          <div className="text-center text-sm text-blue-600 font-medium py-2 border-t border-gray-200 dark:border-gray-600">
            ⚙️ ACCOUNT & SYSTEM SECTIONS ⚙️
          </div>

          {/* Account Section - Now after Flash Sale */}
          <div>
            <button
              onClick={() => toggleSection('account')}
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
                <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white py-2 px-3 rounded-lg transition-colors">
                  <User className="w-4 h-4 mr-3" />
                  <span>My Account</span>
                </a>
                <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white py-2 px-3 rounded-lg transition-colors">
                  <Store className="w-4 h-4 mr-3" />
                  <span>Sellers</span>
                </a>
                <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white py-2 px-3 rounded-lg transition-colors">
                  <MapPin className="w-4 h-4 mr-3" />
                  <span>Track Order</span>
                </a>
                <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white py-2 px-3 rounded-lg transition-colors">
                  <Package className="w-4 h-4 mr-3" />
                  <span>My Orders</span>
                </a>
              </div>
            )}
          </div>

          {/* Settings Section - Now after Flash Sale */}
          <div>
            <button
              onClick={() => toggleSection('settings')}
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
                <div className="flex items-center justify-between py-2 px-3 rounded-lg">
                  <div className="flex items-center">
                    <Globe className="w-4 h-4 mr-3 text-gray-600 dark:text-gray-300" />
                    <span className="text-gray-600 dark:text-gray-300">Country</span>
                  </div>
                  <span className="text-sm text-gray-500">US</span>
                </div>
                <div className="flex items-center justify-between py-2 px-3 rounded-lg">
                  <div className="flex items-center">
                    <Languages className="w-4 h-4 mr-3 text-gray-600 dark:text-gray-300" />
                    <span className="text-gray-600 dark:text-gray-300">Language</span>
                  </div>
                  <span className="text-sm text-gray-500">English</span>
                </div>
                <div className="flex items-center justify-between py-2 px-3 rounded-lg">
                  <div className="flex items-center">
                    <Moon className="w-4 h-4 mr-3 text-gray-600 dark:text-gray-300" />
                    <span className="text-gray-600 dark:text-gray-300">Theme</span>
                  </div>
                  <button
                    onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                    className="text-sm font-medium text-blue-600 dark:text-blue-400 transition-colors"
                  >
                    {theme === 'light' ? 'Light' : 'Dark'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Legal & Policies - Now after Flash Sale */}
          <div>
            <button
              onClick={() => toggleSection('legal')}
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
                <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white py-2 px-3 rounded-lg transition-colors">
                  <FileText className="w-4 h-4 mr-3" />
                  <span>Cookie Policy</span>
                </a>
                <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white py-2 px-3 rounded-lg transition-colors">
                  <Shield className="w-4 h-4 mr-3" />
                  <span>Privacy Policy</span>
                </a>
                <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white py-2 px-3 rounded-lg transition-colors">
                  <Lock className="w-4 h-4 mr-3" />
                  <span>Security Policy</span>
                </a>
                <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white py-2 px-3 rounded-lg transition-colors">
                  <Store className="w-4 h-4 mr-3" />
                  <span>Seller Policy</span>
                </a>
                <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white py-2 px-3 rounded-lg transition-colors">
                  <Map className="w-4 h-4 mr-3" />
                  <span>Site Map</span>
                </a>
                <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white py-2 px-3 rounded-lg transition-colors">
                  <Scale className="w-4 h-4 mr-3" />
                  <span>Terms & Conditions</span>
                </a>
                <a href="#" className="flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white py-2 px-3 rounded-lg transition-colors">
                  <ScrollText className="w-4 h-4 mr-3" />
                  <span>Return Policy</span>
                </a>
              </div>
            )}
          </div>

        </div>

        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <h3 className="font-bold text-blue-900 dark:text-blue-100 mb-2">New Menu Organization:</h3>
          <ol className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
            <li>1. Search Bar</li>
            <li>2. Browse Products Banner</li>
            <li>3. Categories</li>
            <li>4. Best Sellers</li>
            <li>5. Featured Products</li>
            <li>6. Hot Products</li>
            <li>7. Flash Sale</li>
            <li className="border-t border-blue-200 dark:border-blue-700 pt-2 mt-2">8. Account (moved)</li>
            <li>9. Settings (moved)</li>
            <li>10. Legal & Policies (moved)</li>
          </ol>
        </div>
      </div>
    </div>
  );
}