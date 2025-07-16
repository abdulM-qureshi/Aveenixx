import { useState, useEffect } from "react";
import { X, Menu, ChevronDown, ChevronRight, Globe, Languages, DollarSign, Moon, Palette, Store, MapPin, Package, ShoppingBag, UserCircle, LogOut, Headphones, User, Bell } from "lucide-react";
import { useLocation } from "wouter";
import { useTheme } from "../providers/ThemeProvider";
import { useAuth } from "../providers/AuthProvider";
import { useLocalization } from "../providers/LocalizationProvider";
import { featuredProducts, bestSellerProducts, hotProducts, flashSaleProducts } from "@/lib/products";
import { legalPolicies } from "@/lib/policies";
import StoreLocatorModal from "../services/StoreLocatorModal";
import CustomerSupportModal from "../services/CustomerSupportModal";

export default function MobileMenu() {
  const { theme, setTheme, colorTheme, setColorTheme } = useTheme();
  const { user, isLoggedIn, logout } = useAuth();
  const { selectedCountry, selectedLanguage, selectedCurrency, setSelectedCountry, setSelectedLanguage, setSelectedCurrency, countries, languages, currencies } = useLocalization();
  const [, setLocation] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>([]);
  const [isStoreLocatorOpen, setIsStoreLocatorOpen] = useState(false);
  const [isCustomerSupportOpen, setIsCustomerSupportOpen] = useState(false);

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
            <div className="flex items-center justify-between px-4 py-4 border-b dark:border-gray-700 flex-shrink-0 bg-gray-100 dark:bg-gray-800">
              <div className="flex items-center">
                <span className="bg-red-500 text-white px-2 py-1 rounded mr-2 font-bold text-xl">A</span>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-gray-900 dark:text-white leading-tight">AVEENIX</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400 -mt-1 self-end">Express</span>
                </div>
              </div>
              <button
                onClick={closeMenu}
                className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Menu Content */}
            <div className="flex-1 overflow-y-auto">
              <div className="p-2 space-y-2 pb-20">
                {/* Product Sections */}
                <div className="space-y-2">
                  {/* Best Sellers */}
                  <div>
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-1.5 text-white mb-1">
                      <div className="flex items-center justify-between mb-0.5">
                        <h4 className="font-bold text-sm">🏆 Best Sellers</h4>
                        <div className="bg-white/20 px-1.5 py-0.5 rounded text-xs font-medium">Popular</div>
                      </div>
                      <p className="text-xs opacity-90">Top-rated customer favorites!</p>
                    </div>
                    <div className="space-y-1">
                      {bestSellerProducts.slice(0, 5).map((product, index) => (
                        <a key={product.id} href="#" className="flex items-center space-x-2 p-1.5 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                          <img 
                            src={product.imageUrl} 
                            alt={product.name}
                            className="w-7 h-7 object-cover rounded-md bg-gray-200 dark:bg-gray-600"
                          />
                          <div className="flex-1 min-w-0">
                            <h5 className="text-xs font-medium text-gray-900 dark:text-white truncate">
                              {product.name}
                            </h5>
                            <p className="text-xs font-semibold theme-color">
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
                    <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg p-1.5 text-white mb-1">
                      <div className="flex items-center justify-between mb-0.5">
                        <h4 className="font-bold text-sm">⭐ Featured Products</h4>
                        <div className="bg-white/20 px-1.5 py-0.5 rounded text-xs font-medium">Curated</div>
                      </div>
                      <p className="text-xs opacity-90">Hand-picked by our experts!</p>
                    </div>
                    <div className="space-y-1">
                      {featuredProducts.slice(0, 5).map((product) => (
                        <a key={product.id} href="#" className="flex items-center space-x-2 p-1.5 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                          <img 
                            src={product.imageUrl} 
                            alt={product.name}
                            className="w-7 h-7 object-cover rounded-md bg-gray-200 dark:bg-gray-600"
                          />
                          <div className="flex-1 min-w-0">
                            <h5 className="text-xs font-medium text-gray-900 dark:text-white truncate">
                              {product.name}
                            </h5>
                            <p className="text-xs font-semibold theme-color">
                              ${product.price}
                            </p>
                          </div>
                          <span className="text-xs font-medium bg-green-100 text-green-800 px-1.5 py-0.5 rounded">NEW</span>
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Hot Products */}
                  <div>
                    <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-lg p-1.5 text-white mb-1">
                      <div className="flex items-center justify-between mb-0.5">
                        <h4 className="font-bold text-sm">🔥 Hot Products</h4>
                        <div className="bg-white/20 px-1.5 py-0.5 rounded text-xs font-medium animate-pulse">Trending</div>
                      </div>
                      <p className="text-xs opacity-90">Most popular items right now!</p>
                    </div>
                    <div className="space-y-1">
                      {hotProducts.slice(0, 5).map((product) => (
                        <a key={product.id} href="#" className="flex items-center space-x-2 p-1.5 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                          <img 
                            src={product.imageUrl} 
                            alt={product.name}
                            className="w-7 h-7 object-cover rounded-md bg-gray-200 dark:bg-gray-600"
                          />
                          <div className="flex-1 min-w-0">
                            <h5 className="text-xs font-medium text-gray-900 dark:text-white truncate">
                              {product.name}
                            </h5>
                            <p className="text-xs font-semibold theme-color">
                              ${product.price}
                            </p>
                          </div>
                          <span className="text-xs bg-orange-100 text-orange-800 px-1.5 py-0.5 rounded font-medium">HOT</span>
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Flash Sale */}
                  <div>
                    <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-1.5 text-white mb-1">
                      <div className="flex items-center justify-between mb-0.5">
                        <h4 className="font-bold text-sm">⚡ Flash Sale</h4>
                        <div className="bg-white/20 px-1.5 py-0.5 rounded text-xs font-mono">
                          23:45:12
                        </div>
                      </div>
                      <p className="text-xs opacity-90">Limited time offers - Don't miss out!</p>
                    </div>
                    <div className="space-y-1">
                      {flashSaleProducts.slice(0, 5).map((product) => (
                        <a key={product.id} href="#" className="flex items-center space-x-2 p-1.5 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                          <img 
                            src={product.imageUrl} 
                            alt={product.name}
                            className="w-7 h-7 object-cover rounded-md bg-gray-200 dark:bg-gray-600"
                          />
                          <div className="flex-1 min-w-0">
                            <h5 className="text-xs font-medium text-gray-900 dark:text-white truncate">
                              {product.name}
                            </h5>
                            <div className="flex items-center space-x-1">
                              <p className="text-xs font-semibold theme-color">
                                ${product.price}
                              </p>
                              <span className="text-xs text-gray-500 line-through">
                                ${(parseFloat(product.price) * 1.5).toFixed(2)}
                              </span>
                            </div>
                          </div>
                          <span className="text-xs bg-red-100 text-red-800 px-1.5 py-0.5 rounded font-medium">-33%</span>
                        </a>
                      ))}
                    </div>
                  </div>

                {/* Settings Section */}
                <div>
                  <button
                    onClick={() => toggleSection('settings')}
                    onTouchEnd={(e) => e.currentTarget.blur()}
                    className={`flex items-center justify-between w-full text-left font-semibold mb-1 transition-colors focus:outline-none active:scale-95 px-2 py-1.5 rounded-lg text-white hover-color-bg ${
                      isExpanded('settings') ? '' : 'bg-gray-600 dark:bg-gray-700'
                    }`}
                    style={isExpanded('settings') ? { backgroundColor: 'var(--primary-color)' } : {}}
                  >
                    <span>Settings</span>
                    {isExpanded('settings') ? (
                      <ChevronDown className="w-4 h-4 text-white" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-white" />
                    )}
                  </button>
                  
                  {isExpanded('settings') && (
                    <div className="space-y-1 ml-2">
                      {/* Country Selector */}
                      <div className="py-1.5 px-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
                        <button 
                          onClick={() => toggleSection('countrySelector')}
                          className="flex items-center justify-between w-full"
                        >
                          <div className="flex items-center">
                            <Globe className="w-4 h-4 mr-2 theme-color" />
                            <span className="text-gray-600 dark:text-gray-300">Country</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm">{selectedCountry.flag}</span>
                            <span className="text-sm text-gray-500">{selectedCountry.code}</span>
                            <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isExpanded('countrySelector') ? 'rotate-180' : ''}`} />
                          </div>
                        </button>
                        
                        {isExpanded('countrySelector') && (
                          <div className="mt-2.5 pt-2.5 border-t border-gray-200 dark:border-gray-600 max-h-40 overflow-y-auto">
                            <div className="space-y-1">
                              {countries.map((country) => (
                                <button
                                  key={country.code}
                                  onClick={() => {
                                    setSelectedCountry(country);
                                    toggleSection('countrySelector');
                                  }}
                                  className={`w-full flex items-center justify-between p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                                    selectedCountry.code === country.code ? 'bg-gray-100 dark:bg-gray-700' : ''
                                  }`}
                                >
                                  <div className="flex items-center space-x-2.5">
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
                      <div className="py-1.5 px-2.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
                        <button 
                          onClick={() => toggleSection('languageSelector')}
                          className="flex items-center justify-between w-full"
                        >
                          <div className="flex items-center">
                            <Languages className="w-4 h-4 mr-2.5 theme-color" />
                            <span className="text-gray-600 dark:text-gray-300">Language</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm">{selectedLanguage.flag}</span>
                            <span className="text-sm text-gray-500">{selectedLanguage.name}</span>
                            <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isExpanded('languageSelector') ? 'rotate-180' : ''}`} />
                          </div>
                        </button>
                        
                        {isExpanded('languageSelector') && (
                          <div className="mt-2.5 pt-2.5 border-t border-gray-200 dark:border-gray-600 max-h-40 overflow-y-auto">
                            <div className="space-y-1">
                              {languages.map((language) => (
                                <button
                                  key={language.code}
                                  onClick={() => {
                                    setSelectedLanguage(language);
                                    toggleSection('languageSelector');
                                  }}
                                  className={`w-full flex items-center justify-between p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                                    selectedLanguage.code === language.code ? 'bg-gray-100 dark:bg-gray-700' : ''
                                  }`}
                                >
                                  <div className="flex items-center space-x-2.5">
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
                      <div className="py-1.5 px-2.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
                        <button 
                          onClick={() => toggleSection('currencySelector')}
                          className="flex items-center justify-between w-full"
                        >
                          <div className="flex items-center">
                            <DollarSign className="w-4 h-4 mr-2.5 theme-color" />
                            <span className="text-gray-600 dark:text-gray-300">Currency</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-bold">{selectedCurrency.symbol}</span>
                            <span className="text-sm text-gray-500">{selectedCurrency.code}</span>
                            <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isExpanded('currencySelector') ? 'rotate-180' : ''}`} />
                          </div>
                        </button>
                        
                        {isExpanded('currencySelector') && (
                          <div className="mt-2.5 pt-2.5 border-t border-gray-200 dark:border-gray-600 max-h-40 overflow-y-auto">
                            <div className="space-y-1">
                              {currencies.map((currency) => (
                                <button
                                  key={currency.code}
                                  onClick={() => {
                                    setSelectedCurrency(currency);
                                    toggleSection('currencySelector');
                                  }}
                                  className={`w-full flex items-center justify-between p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                                    selectedCurrency.code === currency.code ? 'bg-gray-100 dark:bg-gray-700' : ''
                                  }`}
                                >
                                  <div className="flex items-center space-x-2.5">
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
                      <div className="flex items-center justify-between py-1.5 px-2.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
                        <div className="flex items-center">
                          <Moon className="w-4 h-4 mr-2.5 theme-color" />
                          <span className="text-gray-600 dark:text-gray-300">Dark Mode</span>
                        </div>
                        <button
                          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors border-2 ${
                            theme === "dark" 
                              ? "hover-color-bg border-gray-400 shadow-inner" 
                              : "bg-gray-300 border-gray-400 shadow-sm"
                          }`}
                        >
                          <span
                            className={`inline-block h-3 w-3 transform rounded-full transition-transform shadow-md ${
                              theme === "dark" 
                                ? "translate-x-6 bg-white" 
                                : "translate-x-1 bg-gray-700"
                            }`}
                          />
                        </button>
                      </div>
                      <div className="py-1.5 px-2.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
                        <button 
                          onClick={() => toggleSection('colorPicker')}
                          className="flex items-center justify-between w-full"
                        >
                          <div className="flex items-center">
                            <Palette className="w-4 h-4 mr-2.5 theme-color" />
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
                    className={`flex items-center justify-between w-full text-left font-semibold mb-1 transition-colors focus:outline-none active:scale-95 px-2.5 py-1.5 rounded-lg text-white hover-color-bg ${
                      isExpanded('account') ? '' : 'bg-gray-600 dark:bg-gray-700'
                    }`}
                    style={isExpanded('account') ? { backgroundColor: 'var(--primary-color)' } : {}}
                  >
                    <span>Account</span>
                    {isExpanded('account') ? (
                      <ChevronDown className="w-4 h-4 text-white" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-white" />
                    )}
                  </button>
                  
                  {isExpanded('account') && (
                    <div className="space-y-1 ml-1.5">
                      {isLoggedIn ? (
                        <>
                          <div className="flex items-center text-gray-600 dark:text-gray-300 py-1.5 px-2 rounded-lg bg-gray-100 dark:bg-gray-700">
                            {user?.avatar ? (
                              <img 
                                src={user.avatar} 
                                alt={user.name}
                                className="w-4 h-4 mr-2 rounded-full"
                              />
                            ) : (
                              <UserCircle className="w-4 h-4 mr-2 theme-color" />
                            )}
                            <span className="flex-1 font-medium text-sm">Welcome, {user?.name}!</span>
                          </div>
                          <button 
                            onClick={() => { setLocation('/account'); closeMenu(); }}
                            className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-1.5 px-2 rounded-lg transition-all duration-200 w-full text-left"
                          >
                            <User className="w-4 h-4 mr-2 theme-color" />
                            <span className="flex-1 text-sm">My Account</span>
                          </button>
                          <button 
                            onClick={logout}
                            className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-1.5 px-2 rounded-lg transition-all duration-200 w-full text-left"
                          >
                            <LogOut className="w-4 h-4 mr-2 theme-color" />
                            <span className="flex-1 text-sm">Logout</span>
                          </button>
                        </>
                      ) : (
                        <>
                          <button 
                            onClick={() => { setLocation('/login'); closeMenu(); }}
                            className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-1.5 px-2 rounded-lg transition-all duration-200 w-full text-left"
                          >
                            <User className="w-4 h-4 mr-2 theme-color" />
                            <span className="flex-1 text-sm">Login</span>
                          </button>
                          <button 
                            onClick={() => { setLocation('/account'); closeMenu(); }}
                            className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-1.5 px-2 rounded-lg transition-all duration-200 w-full text-left"
                          >
                            <UserCircle className="w-4 h-4 mr-2 theme-color" />
                            <span className="flex-1 text-sm">My Account</span>
                          </button>
                        </>
                      )}
                      {[
                        { icon: Bell, label: "Notifications", action: () => { setLocation('/notifications'); closeMenu(); } },
                        { icon: Store, label: "Sellers", action: () => {} },
                        { icon: MapPin, label: "Store Locator", action: () => { setIsStoreLocatorOpen(true); setIsOpen(false); } },
                        { icon: Package, label: "Track Order", action: () => {} },
                        { icon: ShoppingBag, label: "Shop", action: () => {} },
                        { icon: Headphones, label: "Customer Support", action: () => { setIsCustomerSupportOpen(true); setIsOpen(false); } }
                      ].map((item, index) => (
                        <button 
                          key={index}
                          onClick={item.action}
                          className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-1.5 px-2 rounded-lg transition-all duration-200 w-full text-left"
                        >
                          <item.icon className="w-4 h-4 mr-2 theme-color" />
                          <span className="flex-1 text-sm">{item.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Legal */}
                <div>
                  <button
                    onClick={() => toggleSection('legal')}
                    onTouchEnd={(e) => e.currentTarget.blur()}
                    className={`flex items-center justify-between w-full text-left font-semibold mb-1 transition-colors focus:outline-none active:scale-95 px-2.5 py-1.5 rounded-lg text-white hover-color-bg ${
                      isExpanded('legal') ? '' : 'bg-gray-600 dark:bg-gray-700'
                    }`}
                    style={isExpanded('legal') ? { backgroundColor: 'var(--primary-color)' } : {}}
                  >
                    <span>Legal</span>
                    {isExpanded('legal') ? (
                      <ChevronDown className="w-4 h-4 text-white" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-white" />
                    )}
                  </button>
                  
                  {isExpanded('legal') && (
                    <div className="space-y-1 ml-1.5 pb-4">
                      {legalPolicies.map((policy) => {
                        const IconComponent = policy.icon;
                        return (
                          <a 
                            key={policy.id}
                            href={policy.href} 
                            className="flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-1.5 px-2 rounded-lg transition-all duration-200 w-full text-left"
                          >
                            <IconComponent className="w-4 h-4 mr-2 theme-color" />
                            <span className="flex-1 text-sm">{policy.name}</span>
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Settings Section - Duplicated after Legal */}
                <div>
                  <button
                    onClick={() => toggleSection('settings2')}
                    onTouchEnd={(e) => e.currentTarget.blur()}
                    className={`flex items-center justify-between w-full text-left font-semibold mb-1 transition-colors focus:outline-none active:scale-95 px-2 py-1.5 rounded-lg text-white hover-color-bg ${
                      isExpanded('settings2') ? '' : 'bg-gray-600 dark:bg-gray-700'
                    }`}
                    style={isExpanded('settings2') ? { backgroundColor: 'var(--primary-color)' } : {}}
                  >
                    <span>Settings</span>
                    {isExpanded('settings2') ? (
                      <ChevronDown className="w-4 h-4 text-white" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-white" />
                    )}
                  </button>
                  
                  {isExpanded('settings2') && (
                    <div className="space-y-1 ml-2">
                      {/* Country Selector */}
                      <div className="py-1.5 px-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
                        <button 
                          onClick={() => toggleSection('countrySelector2')}
                          className="flex items-center justify-between w-full"
                        >
                          <div className="flex items-center">
                            <Globe className="w-4 h-4 mr-2 theme-color" />
                            <span className="text-gray-600 dark:text-gray-300">Country</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm">{selectedCountry.flag}</span>
                            <span className="text-sm text-gray-500">{selectedCountry.code}</span>
                            <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isExpanded('countrySelector2') ? 'rotate-180' : ''}`} />
                          </div>
                        </button>
                        
                        {isExpanded('countrySelector2') && (
                          <div className="mt-2.5 pt-2.5 border-t border-gray-200 dark:border-gray-600 max-h-40 overflow-y-auto">
                            <div className="space-y-1">
                              {countries.map((country) => (
                                <button
                                  key={country.code}
                                  onClick={() => {
                                    setSelectedCountry(country);
                                    toggleSection('countrySelector2');
                                  }}
                                  className={`w-full flex items-center justify-between p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                                    selectedCountry.code === country.code ? 'bg-gray-100 dark:bg-gray-700' : ''
                                  }`}
                                >
                                  <div className="flex items-center space-x-2.5">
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
                      <div className="py-1.5 px-2.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
                        <button 
                          onClick={() => toggleSection('languageSelector2')}
                          className="flex items-center justify-between w-full"
                        >
                          <div className="flex items-center">
                            <Languages className="w-4 h-4 mr-2.5 theme-color" />
                            <span className="text-gray-600 dark:text-gray-300">Language</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm">{selectedLanguage.flag}</span>
                            <span className="text-sm text-gray-500">{selectedLanguage.name}</span>
                            <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isExpanded('languageSelector2') ? 'rotate-180' : ''}`} />
                          </div>
                        </button>
                        
                        {isExpanded('languageSelector2') && (
                          <div className="mt-2.5 pt-2.5 border-t border-gray-200 dark:border-gray-600 max-h-40 overflow-y-auto">
                            <div className="space-y-1">
                              {languages.map((language) => (
                                <button
                                  key={language.code}
                                  onClick={() => {
                                    setSelectedLanguage(language);
                                    toggleSection('languageSelector2');
                                  }}
                                  className={`w-full flex items-center justify-between p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                                    selectedLanguage.code === language.code ? 'bg-gray-100 dark:bg-gray-700' : ''
                                  }`}
                                >
                                  <div className="flex items-center space-x-2.5">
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
                      <div className="py-1.5 px-2.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
                        <button 
                          onClick={() => toggleSection('currencySelector2')}
                          className="flex items-center justify-between w-full"
                        >
                          <div className="flex items-center">
                            <DollarSign className="w-4 h-4 mr-2.5 theme-color" />
                            <span className="text-gray-600 dark:text-gray-300">Currency</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm">{selectedCurrency.symbol}</span>
                            <span className="text-sm text-gray-500">{selectedCurrency.code}</span>
                            <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isExpanded('currencySelector2') ? 'rotate-180' : ''}`} />
                          </div>
                        </button>
                        
                        {isExpanded('currencySelector2') && (
                          <div className="mt-2.5 pt-2.5 border-t border-gray-200 dark:border-gray-600 max-h-40 overflow-y-auto">
                            <div className="space-y-1">
                              {currencies.map((currency) => (
                                <button
                                  key={currency.code}
                                  onClick={() => {
                                    setSelectedCurrency(currency);
                                    toggleSection('currencySelector2');
                                  }}
                                  className={`w-full flex items-center justify-between p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                                    selectedCurrency.code === currency.code ? 'bg-gray-100 dark:bg-gray-700' : ''
                                  }`}
                                >
                                  <div className="flex items-center space-x-2.5">
                                    <span className="text-lg">{currency.symbol}</span>
                                    <span className="text-sm text-gray-700 dark:text-gray-300">{currency.name}</span>
                                  </div>
                                  <span className="text-xs text-gray-500">{currency.code}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center justify-between py-1.5 px-2.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
                        <div className="flex items-center">
                          <Moon className="w-4 h-4 mr-2.5 theme-color" />
                          <span className="text-gray-600 dark:text-gray-300">Dark Mode</span>
                        </div>
                        <button
                          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors border-2 ${
                            theme === "dark" 
                              ? "hover-color-bg border-gray-400 shadow-inner" 
                              : "bg-gray-300 border-gray-400 shadow-sm"
                          }`}
                        >
                          <span
                            className={`inline-block h-3 w-3 transform rounded-full transition-transform shadow-md ${
                              theme === "dark" 
                                ? "translate-x-6 bg-white" 
                                : "translate-x-1 bg-gray-700"
                            }`}
                          />
                        </button>
                      </div>
                      <div className="py-1.5 px-2.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
                        <button 
                          onClick={() => toggleSection('colorPicker2')}
                          className="flex items-center justify-between w-full"
                        >
                          <div className="flex items-center">
                            <Palette className="w-4 h-4 mr-2.5 theme-color" />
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

              </div>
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