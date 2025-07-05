import Layout from "../components/layout/Layout";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function TestShowcasePage() {
  return (
    <Layout>
      <div className="mx-auto px-4 py-8" style={{ maxWidth: '1500px' }}>
        <div className="flex gap-6">
          
          {/* Left Sidebar - Categories */}
          <div className="w-64 flex-shrink-0">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
              {/* All Categories Header */}
              <div className="bg-gray-900 text-white p-4 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 flex flex-col justify-center space-y-0.5">
                    <div className="w-full h-0.5 bg-white"></div>
                    <div className="w-full h-0.5 bg-white"></div>
                    <div className="w-full h-0.5 bg-white"></div>
                  </div>
                  <span className="font-semibold">All Categories</span>
                </div>
              </div>
              
              {/* Categories List */}
              <div className="bg-white dark:bg-gray-800">
                {[
                  { name: "Athletic Shoes", icon: "👟" },
                  { name: "Leather Shoes", icon: "👞" },
                  { name: "Boots", icon: "🥾" },
                  { name: "Loafers", icon: "🥿" },
                  { name: "High Heels", icon: "👠" },
                  { name: "Sneakers", icon: "🔥", badge: "Hot" },
                  { name: "Sandals", icon: "🩴" },
                  { name: "Backpacks", icon: "🎒" },
                  { name: "Belts", icon: "👔" },
                  { name: "Handbags", icon: "👜" },
                ].map((category, index) => (
                  <div key={index} className="border-b border-gray-100 dark:border-gray-700 last:border-b-0">
                    <a href="#" className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                      <div className="flex items-center space-x-3">
                        <span className="text-lg">{category.icon}</span>
                        <span className="text-gray-800 dark:text-gray-200 text-sm">{category.name}</span>
                      </div>
                      {category.badge && (
                        <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                          {category.badge}
                        </span>
                      )}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Content Area */}
          <div className="flex-1 space-y-6">
            
            {/* Main Banner - Home & Garden */}
            <div className="relative bg-gradient-to-r from-green-400 to-emerald-500 rounded-lg overflow-hidden h-80">
              <div className="absolute inset-0 bg-gradient-to-r from-green-400/90 to-emerald-500/90"></div>
              
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-10 right-20 w-32 h-32 bg-white rounded-full"></div>
                <div className="absolute bottom-10 right-10 w-24 h-24 bg-white rounded-lg rotate-45"></div>
                <div className="absolute top-1/2 right-1/3 w-16 h-32 bg-white rounded-full transform -translate-y-1/2"></div>
              </div>
              
              {/* Content */}
              <div className="relative z-10 p-8 h-full flex flex-col justify-center">
                <div className="max-w-md">
                  <h1 className="text-4xl font-bold text-white mb-2">
                    Home & Garden
                  </h1>
                  <p className="text-yellow-200 text-lg font-semibold mb-1">
                    Transform Your Space
                  </p>
                  <p className="text-white/90 mb-6">
                    Beautiful furniture and decor for every room
                  </p>
                  <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 px-6 rounded-full transition-colors">
                    Browse
                  </button>
                </div>
              </div>
              
              {/* Navigation Arrows */}
              <button className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 rounded-full p-2 backdrop-blur-sm transition-colors">
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>
              <button className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 rounded-full p-2 backdrop-blur-sm transition-colors">
                <ChevronRight className="w-6 h-6 text-white" />
              </button>
              
              {/* Carousel Indicators */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <div className="w-2 h-2 bg-white/50 rounded-full"></div>
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
              </div>
            </div>

            {/* Promotional Tiles */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Daily Deals */}
              <div className="bg-gradient-to-br from-orange-400 to-orange-500 rounded-lg p-6 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-full -translate-y-8 translate-x-8"></div>
                <div className="relative z-10">
                  <h3 className="text-lg font-bold mb-1">Daily Deals</h3>
                  <p className="text-sm mb-2 text-orange-100">Save up to 50% on selected items</p>
                  <button className="text-sm bg-white text-orange-500 px-3 py-1 rounded-full font-semibold hover:bg-orange-50 transition-colors">
                    View All Deals
                  </button>
                </div>
              </div>

              {/* Super Deals - Premium Tablets */}
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 text-white relative overflow-hidden">
                <div className="absolute bottom-0 right-0 w-20 h-20 bg-white/10 rounded-lg transform rotate-45 translate-x-10 translate-y-10"></div>
                <div className="relative z-10">
                  <div className="text-xs bg-purple-300 text-purple-800 px-2 py-1 rounded-full inline-block mb-2 font-semibold">
                    SUPER DEALS!
                  </div>
                  <h3 className="text-lg font-bold mb-1">PREMIUM TABLETS</h3>
                  <p className="text-sm mb-2 text-purple-100">UP TO 70% OFF!</p>
                  <button className="text-sm text-purple-200 hover:text-white transition-colors font-medium">
                    SHOP NOW →
                  </button>
                </div>
              </div>

              {/* Hot Sale - 4K Gaming Monitors */}
              <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-lg p-6 text-white relative overflow-hidden">
                <div className="absolute top-0 left-0 w-12 h-12 bg-red-500/20 rounded-full -translate-x-6 -translate-y-6"></div>
                <div className="relative z-10">
                  <div className="text-xs bg-red-500 text-white px-2 py-1 rounded-full inline-block mb-2 font-semibold">
                    HOT SALE!
                  </div>
                  <h3 className="text-lg font-bold mb-1">4K GAMING MONITORS</h3>
                  <p className="text-sm mb-2 text-gray-300">UP TO 55% OFF!</p>
                  <button className="text-sm text-gray-300 hover:text-white transition-colors font-medium">
                    SHOP NOW →
                  </button>
                </div>
              </div>

              {/* Best Seller - Wireless Headphones */}
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg p-6 text-white relative overflow-hidden">
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full transform -translate-x-12 translate-y-12"></div>
                <div className="relative z-10">
                  <div className="text-xs bg-orange-300 text-orange-800 px-2 py-1 rounded-full inline-block mb-2 font-semibold">
                    BEST SELLER
                  </div>
                  <h3 className="text-lg font-bold mb-1">WIRELESS HEADPHONES</h3>
                  <p className="text-sm mb-2 text-orange-100">UP TO 40% OFF!</p>
                  <button className="text-sm text-orange-200 hover:text-white transition-colors font-medium">
                    SHOP NOW →
                  </button>
                </div>
              </div>

            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
              {[
                { icon: "🔒", title: "Secure Payment", subtitle: "SSL Protected" },
                { icon: "🔐", title: "SSL Encrypted", subtitle: "Your data is safe" },
                { icon: "⚡", title: "Fast Shipping", subtitle: "Quick delivery" },
                { icon: "🚚", title: "Free Delivery", subtitle: "On orders over $50" },
                { icon: "🎁", title: "Earn Rewards", subtitle: "Points on every purchase" },
                { icon: "❓", title: "Help Centre", subtitle: "24/7 support" },
              ].map((badge, index) => (
                <div key={index} className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow">
                  <div className="text-2xl mb-2">{badge.icon}</div>
                  <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{badge.title}</h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400">{badge.subtitle}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </Layout>
  );
}