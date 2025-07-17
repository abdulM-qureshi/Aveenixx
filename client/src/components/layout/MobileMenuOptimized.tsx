import { useState, useEffect } from "react";
import { X, Menu, ChevronDown, ChevronRight, Globe, Languages, DollarSign, Moon, Palette, Store, MapPin, Package, ShoppingBag, UserCircle, LogOut, Headphones, User, Bell } from "lucide-react";
import { useLocation } from "wouter";
import { useTheme } from "../providers/ThemeProvider";
import { useAuth } from "../providers/AuthProvider";
import { useLocalization } from "../providers/LocalizationProvider";
import { featuredProducts, bestSellerProducts, hotProducts } from "@/lib/products";
import { legalPolicies } from "@/lib/policies";
import StoreLocatorModal from "../services/StoreLocatorModal";
import CustomerSupportModal from "../services/CustomerSupportModal";

// Common CSS classes to reduce redundancy
const BUTTON_CLASSES = "flex items-center text-gray-600 dark:text-gray-300 hover-color-text hover:bg-gray-100 dark:hover:bg-gray-700 py-1.5 px-2 rounded-lg transition-all duration-200 w-full text-left";
const SECTION_BUTTON_CLASSES = "flex items-center justify-between w-full text-left font-semibold mb-2 transition-colors focus:outline-none active:scale-95 px-3 py-2 rounded-lg text-white hover-color-bg";
const SELECTOR_CLASSES = "py-1.5 px-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200";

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

  // Product sections configuration
  const productSections = [
    { 
      title: "🏆 Best Sellers", 
      products: bestSellerProducts.slice(0, 3), 
      badge: "Top Rated"
    },
    { 
      title: "🔥 Hot Products", 
      products: hotProducts.slice(0, 3), 
      badge: "Trending"
    },
    { 
      title: "⭐ Featured", 
      products: featuredProducts.slice(0, 3), 
      badge: "New"
    }
  ];

  // Account menu items
  const accountItems = [
    { icon: Bell, label: "Notifications", action: () => { setLocation('/notifications'); closeMenu(); } },
    { icon: Package, label: "Track Order", action: () => { setLocation('/track-order'); closeMenu(); } },
    { icon: Store, label: "Store Locator", action: () => { setIsStoreLocatorOpen(true); closeMenu(); } },
    { icon: Headphones, label: "Customer Support", action: () => { setIsCustomerSupportOpen(true); closeMenu(); } },
    { icon: MapPin, label: "Shipping Info", action: () => { setLocation('/shipping-info'); closeMenu(); } },
    { icon: ShoppingBag, label: "Returns", action: () => { setLocation('/returns'); closeMenu(); } }
  ];

  // Define the helper function for rendering selectors
  const renderSelector = (IconComponent: any, label: string, selectedOption: any, options: any[], setSelectedOption: any, sectionKey: string) => (
    <div className={SELECTOR_CLASSES}>
      <button onClick={() => toggleSection(sectionKey)} className="flex items-center justify-between w-full">
        <div className="flex items-center">
          <IconComponent className="w-4 h-4 mr-2 theme-color" />
          <span className="text-gray-600 dark:text-gray-300 text-sm">{label}</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-xs text-gray-500">{selectedOption.flag || selectedOption.symbol}</span>
          <span className="text-xs text-gray-500">{selectedOption.code}</span>
          <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isExpanded(sectionKey) ? 'rotate-180' : ''}`} />
        </div>
      </button>
      
      {isExpanded(sectionKey) && (
        <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-600 max-h-32 overflow-y-auto">
          <div className="space-y-1">
            {options.map((option) => (
              <button
                key={option.code}
                onClick={() => {
                  setSelectedOption(option);
                  toggleSection(sectionKey);
                }}
                className={`w-full flex items-center justify-between p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                  (selectedOption.code === option.code || selectedOption.name === option.name) ? 'bg-gray-100 dark:bg-gray-700' : ''
                }`}
              >
                <div className="flex items-center space-x-2">
                  <span className="text-sm">{option.flag || option.symbol}</span>
                  <span className="text-sm text-gray-700 dark:text-gray-300">{option.name}</span>
                </div>
                <span className="text-xs text-gray-500">{option.code}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      <button
        onClick={openMenu}
        className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
      >
        <Menu className="w-6 h-6 theme-color" />
      </button>

      {isOpen && (
        <div
          className={`fixed inset-0 bg-black bg-opacity-50 transition-opacity duration-300 lg:hidden z-50 ${
            isAnimating ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={closeMenu}
        >
          <div
            className={`fixed top-0 left-0 h-full w-[400px] bg-white dark:bg-gray-900 shadow-xl transform transition-transform duration-300 ease-in-out ${
              isAnimating ? 'translate-x-0' : '-translate-x-full'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Menu</h2>
                <button
                  onClick={closeMenu}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <X className="w-6 h-6 theme-color" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {/* Product Sections */}
                {productSections.map((section, index) => (
                  <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{section.title}</h3>
                      <div className="bg-white/20 px-2 py-1 rounded text-xs font-medium">
                        {section.badge}
                      </div>
                    </div>
                    <div className="space-y-1">
                      {section.products.map((product, productIndex) => (
                        <a key={product.id} href="#" className="flex items-center space-x-3 p-2 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                          <img 
                            src={product.imageUrl} 
                            alt={product.name}
                            className="w-8 h-8 object-cover rounded-md bg-gray-200 dark:bg-gray-600"
                          />
                          <div className="flex-1 min-w-0">
                            <h5 className="text-xs font-medium text-gray-900 dark:text-white truncate">
                              {product.name}
                            </h5>
                            <p className="text-xs font-semibold theme-color">
                              ${product.price}
                            </p>
                          </div>
                          <span className="text-xs font-medium theme-color">#{productIndex + 1}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                ))}

              </div>
            </div>
          </div>
        </div>
      )}

      {/* Service Modals */}
      <StoreLocatorModal isOpen={isStoreLocatorOpen} onClose={() => setIsStoreLocatorOpen(false)} />
      <CustomerSupportModal isOpen={isCustomerSupportOpen} onClose={() => setIsCustomerSupportOpen(false)} />
    </>
  );
}