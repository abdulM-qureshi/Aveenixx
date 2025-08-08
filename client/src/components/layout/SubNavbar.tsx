import { useState } from 'react';
import { 
  Smartphone, 
  Laptop, 
  Gamepad2, 
  Headphones, 
  Camera, 
  Tablet, 
  Watch, 
  Home, 
  ShirtIcon as Shirt, 
  Gift, 
  ShoppingBag,
  Menu,
  ChevronDown,
  ChevronUp
} from "lucide-react";

interface SubNavbarProps {
  showProductCategories?: boolean;
  customContent?: React.ReactNode;
  isCategoriesOpen?: boolean;
  setIsCategoriesOpen?: (open: boolean) => void;
}

export default function SubNavbar({ showProductCategories = true, customContent, isCategoriesOpen = false, setIsCategoriesOpen = () => {} }: SubNavbarProps) {

  const categories = [
    { name: "Athletic Shoes", href: "/categories/athletic-shoes" },
    { name: "Leather Shoes", href: "/categories/leather-shoes" },
    { name: "Boots", href: "/categories/boots" },
    { name: "Loafers", href: "/categories/loafers" },
    { name: "High Heels", href: "/categories/high-heels" },
    { name: "Sneakers", href: "/categories/sneakers", isHot: true },
    { name: "Sandals", href: "/categories/sandals" },
    { name: "Backpacks", href: "/categories/backpacks" },
    { name: "Belts", href: "/categories/belts" },
    { name: "Handbags", href: "/categories/handbags" }
  ];

  return (
    <div className="hidden md:block py-3 relative" style={{ backgroundColor: 'var(--primary-color)' }}>
      <div className={`mx-auto flex items-center text-sm font-medium overflow-visible text-black max-w-[1500px] px-4 min-h-[2rem] ${customContent ? 'justify-start' : 'justify-between'}`}>
        {customContent ? (
          customContent
        ) : showProductCategories && (
          <>
            {/* Left side - Categories Menu */}
            <div className="relative">
              <button
                onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
                className="flex items-center justify-between hover:text-white transition-all duration-300 whitespace-nowrap px-4 py-1.5 transform hover:scale-105 rounded w-56"
              >
                <div className="flex items-center">
                  <Menu className="w-4 h-4 mr-2" />
                  <span className="text-sm">All Categories</span>
                </div>
                {isCategoriesOpen ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>

              {/* Categories Dropdown */}
              {isCategoriesOpen && (
                <div className="absolute top-full left-0 mt-1 w-full bg-white dark:bg-gray-800 shadow-lg rounded-lg border z-50">
                  <div className="py-2">
                    <div className="px-4 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide border-b">
                      Browse Categories
                    </div>
                    {categories.map((category, index) => (
                      <a
                        key={index}
                        href={category.href}
                        className="flex items-center justify-between px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        <span>{category.name}</span>
                        {category.isHot && (
                          <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded font-medium">
                            Hot
                          </span>
                        )}
                      </a>
                    ))}
                    <div className="border-t mt-2 pt-2">
                      <a
                        href="/categories"
                        className="block px-4 py-2 text-sm font-medium text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        View All Categories →
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Center - Main Categories */}
            <div className="flex space-x-2 md:space-x-5">
              <a href="#" className="flex items-center hover:text-white transition-all duration-300 whitespace-nowrap px-2 py-1.5 transform hover:scale-105">
                <Laptop className="w-4 h-4 mr-1.5" /> 
                <span className="text-sm">Laptops</span>
              </a>
              <a href="#" className="flex items-center hover:text-white transition-all duration-300 whitespace-nowrap px-2 py-1.5 transform hover:scale-105">
                <Gamepad2 className="w-4 h-4 mr-1.5" /> 
                <span className="text-sm">Gaming</span>
              </a>
              <a href="#" className="flex items-center hover:text-white transition-all duration-300 whitespace-nowrap px-2 py-1.5 transform hover:scale-105">
                <Watch className="w-4 h-4 mr-1.5" /> 
                <span className="text-sm">Watches</span>
              </a>
              <a href="#" className="flex items-center hover:text-white transition-all duration-300 whitespace-nowrap px-2 py-1.5 transform hover:scale-105">
                <Headphones className="w-4 h-4 mr-1.5" /> 
                <span className="text-sm">Headphones</span>
              </a>
              <a href="#" className="flex items-center hover:text-white transition-all duration-300 whitespace-nowrap px-2 py-1.5 transform hover:scale-105">
                <Camera className="w-4 h-4 mr-1.5" /> 
                <span className="text-sm">Cameras</span>
              </a>
              <a href="#" className="flex items-center hover:text-white transition-all duration-300 whitespace-nowrap px-2 py-1.5 transform hover:scale-105">
                <Tablet className="w-4 h-4 mr-1.5" /> 
                <span className="text-sm">Tablets</span>
              </a>
              <a href="#" className="flex items-center hover:text-white transition-all duration-300 whitespace-nowrap px-2 py-1.5 transform hover:scale-105">
                <Home className="w-4 h-4 mr-1.5" /> 
                <span className="text-sm">Home & Garden</span>
              </a>
              <a href="#" className="flex items-center hover:text-white transition-all duration-300 whitespace-nowrap px-2 py-1.5 transform hover:scale-105">
                <Shirt className="w-4 h-4 mr-1.5" /> 
                <span className="text-sm">Fashion</span>
              </a>
              <a href="/shop" className="flex items-center hover:text-white transition-all duration-300 whitespace-nowrap px-2 py-1.5 transform hover:scale-105">
                <ShoppingBag className="w-4 h-4 mr-1.5" /> 
                <span className="text-sm">Shop</span>
              </a>
              <a href="#" className="flex items-center hover:text-white transition-all duration-300 whitespace-nowrap px-2 py-1.5 transform hover:scale-105">
                <Gift className="w-4 h-4 mr-1.5" /> 
                <span className="text-sm">Gifts</span>
              </a>
            </div>

            {/* Right side - Phones */}
            <div className="flex items-center">
              <a href="#" className="flex items-center hover:text-white transition-all duration-300 whitespace-nowrap px-2 py-1.5 transform hover:scale-105">
                <Smartphone className="w-4 h-4 mr-1.5" /> 
                <span className="text-sm">Phones</span>
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
