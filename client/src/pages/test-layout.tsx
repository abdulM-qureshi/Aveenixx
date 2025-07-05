import Layout from "../components/layout/Layout";
import { ShoppingBag, Users, TrendingUp, Star } from "lucide-react";

export default function TestLayoutPage() {
  return (
    <Layout>
      <div className="mx-auto px-4 py-8" style={{ maxWidth: '1500px' }}>
        {/* Test Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Test Layout Page
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            This page demonstrates how the layout system works. Notice how the header and footer 
            are automatically included without duplicating code.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900">
                <ShoppingBag className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="ml-4">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">1,234</h3>
                <p className="text-gray-600 dark:text-gray-400">Total Products</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-green-100 dark:bg-green-900">
                <Users className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="ml-4">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">5,678</h3>
                <p className="text-gray-600 dark:text-gray-400">Active Users</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-yellow-100 dark:bg-yellow-900">
                <TrendingUp className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div className="ml-4">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">89.2%</h3>
                <p className="text-gray-600 dark:text-gray-400">Growth Rate</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-purple-100 dark:bg-purple-900">
                <Star className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="ml-4">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">4.8</h3>
                <p className="text-gray-600 dark:text-gray-400">Rating</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Layout Benefits
            </h2>
            <ul className="space-y-3">
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                <span className="text-gray-600 dark:text-gray-400">
                  Consistent header and footer across all pages
                </span>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                <span className="text-gray-600 dark:text-gray-400">
                  Automatic theme switching integration
                </span>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                <span className="text-gray-600 dark:text-gray-400">
                  Mobile responsive design inheritance
                </span>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                <span className="text-gray-600 dark:text-gray-400">
                  Centralized layout management
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              How It Works
            </h2>
            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-semibold text-gray-900 dark:text-white">Step 1</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Wrap your page content in the Layout component
                </p>
              </div>
              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="font-semibold text-gray-900 dark:text-white">Step 2</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Layout automatically includes header and footer
                </p>
              </div>
              <div className="border-l-4 border-purple-500 pl-4">
                <h3 className="font-semibold text-gray-900 dark:text-white">Step 3</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Focus on your page content without worrying about layout
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Code Example */}
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Code Example
          </h2>
          <pre className="bg-gray-900 text-green-400 p-4 rounded text-sm overflow-x-auto">
{`// Before (repetitive)
export default function MyPage() {
  return (
    <>
      <HeaderUtility />
      <MainNavbar />
      <SubNavbar />
      <div>My content</div>
      <Footer />
    </>
  );
}

// After (clean)
export default function MyPage() {
  return (
    <Layout>
      <div>My content</div>
    </Layout>
  );
}`}
          </pre>
        </div>

        {/* Final Download Buttons */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">
            Final Capsule Download Buttons
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-center mb-6">
            Option 2 (Play Store Badge) applied - now active in main footer
          </p>
          
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <a href="#" className="bg-black text-white px-6 py-3 rounded-full flex items-center justify-center space-x-3 border border-gray-600 dark:border-gray-500 hover:border-[var(--hover-color)] hover:shadow-lg hover:shadow-[var(--hover-color)]/20 transition-all duration-200 w-full md:w-auto md:min-w-[180px] hover:text-[var(--hover-color)] transform hover:scale-105">
              <svg className="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/>
              </svg>
              <span className="text-base font-semibold whitespace-nowrap">Download on App Store</span>
            </a>
            <a href="#" className="bg-black text-white px-6 py-3 rounded-full flex items-center justify-center space-x-3 border border-gray-600 dark:border-gray-500 hover:border-[var(--hover-color)] hover:shadow-lg hover:shadow-[var(--hover-color)]/20 transition-all duration-200 w-full md:w-auto md:min-w-[180px] hover:text-[var(--hover-color)] transform hover:scale-105">
              <svg className="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
              </svg>
              <span className="text-base font-semibold whitespace-nowrap">Get it on Google Play</span>
            </a>
          </div>
        </div>

        {/* Newsletter Section Tests */}
        <div className="space-y-8">
          
          {/* Improved Newsletter Bar - Based on Current Design */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
              Improved Newsletter Bar
            </h2>
            
            {/* Current Style with Improvements */}
            <div className="bg-[var(--primary-color)] rounded-lg p-4 text-gray-900 mb-6">
              <div className="max-w-6xl mx-auto">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3 text-center lg:text-left">
                    <div className="bg-gray-900/10 rounded-full p-2">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                      </svg>
                    </div>
                    <div>
                      <span className="font-semibold text-lg">Sign up to Newsletter</span>
                      <span className="mx-1">and receive</span>
                      <span className="font-bold text-lg">$20 coupon</span>
                      <span className="hidden lg:inline ml-1">for first shopping</span>
                    </div>
                  </div>
                  
                  <div className="flex rounded-full bg-white shadow-lg w-full lg:w-auto max-w-md overflow-hidden">
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      className="flex-1 px-4 py-3 bg-transparent border-0 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-0 text-sm"
                    />
                    <button 
                      type="submit"
                      className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-full hover:bg-gray-800 transition-colors whitespace-nowrap text-sm -ml-1"
                    >
                      Get My $20 Coupon
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Alternative with Better Input Spacing */}
            <div className="bg-[var(--primary-color)] rounded-lg p-4 text-gray-900 mb-6">
              <div className="max-w-6xl mx-auto">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3 text-center lg:text-left">
                    <div className="bg-gray-900/10 rounded-full p-2">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                      </svg>
                    </div>
                    <div>
                      <span className="font-semibold text-lg">Sign up to Newsletter</span>
                      <span className="mx-1">and receive</span>
                      <span className="font-bold text-lg">$20 coupon</span>
                      <span className="hidden lg:inline ml-1">for first shopping</span>
                    </div>
                  </div>
                  
                  <div className="flex rounded-full bg-white shadow-lg w-full lg:w-auto max-w-md overflow-hidden border border-gray-200">
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      className="flex-1 px-4 py-3 bg-transparent border-0 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-0 text-sm"
                    />
                    <button 
                      type="submit"
                      className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-full hover:bg-gray-800 transition-colors whitespace-nowrap text-sm -ml-1"
                    >
                      Get My $20 Coupon
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Version with Better Typography */}
            <div className="bg-[var(--primary-color)] rounded-lg p-4 text-gray-900">
              <div className="max-w-6xl mx-auto">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3 text-center lg:text-left">
                    <div className="bg-gray-900/10 rounded-full p-2">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                      </svg>
                    </div>
                    <div>
                      <span className="font-semibold">Sign up to Newsletter</span>
                      <span className="mx-1">and receive</span>
                      <span className="font-bold">$20 coupon</span>
                      <span className="hidden lg:inline ml-1">for first shopping</span>
                    </div>
                  </div>
                  
                  <div className="flex rounded-full bg-white/95 backdrop-blur-sm shadow-lg w-full lg:w-auto max-w-md border border-gray-200 overflow-hidden">
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      className="flex-1 px-4 py-2.5 bg-transparent border-0 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-0 text-sm font-medium"
                    />
                    <button 
                      type="submit"
                      className="px-5 py-2.5 bg-gray-900 text-white font-semibold rounded-full hover:bg-gray-800 transition-all duration-200 whitespace-nowrap text-sm hover:shadow-lg -ml-1"
                    >
                      Get My $20 Coupon
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Newsletter Option 1: Modern Card Style */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
              Newsletter Option 1: Modern Card Style
            </h2>
            
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-center mb-6">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-3 mr-4">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                    </svg>
                  </div>
                  <div className="text-center">
                    <h3 className="text-2xl font-bold mb-2">Join Our Newsletter</h3>
                    <p className="text-white/90">Get exclusive deals and $20 off your first order</p>
                  </div>
                </div>
                
                <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    className="flex-1 px-4 py-3 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 placeholder-white/70 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                  />
                  <button 
                    type="submit"
                    className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-full hover:bg-gray-100 transition-colors whitespace-nowrap"
                  >
                    Subscribe Now
                  </button>
                </form>
                
                <div className="flex items-center justify-center mt-4 text-sm text-white/80">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M10,17L6,13L7.41,11.59L10,14.17L16.59,7.58L18,9L10,17Z"/>
                  </svg>
                  No spam, unsubscribe at any time
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter Option 2: Minimal Clean */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
              Newsletter Option 2: Minimal Clean
            </h2>
            
            <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-8 border border-gray-200 dark:border-gray-700">
              <div className="max-w-2xl mx-auto text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[var(--primary-color)] rounded-full mb-6">
                  <svg className="w-8 h-8 text-gray-900" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                </div>
                
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  Stay in the loop
                </h3>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                  Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
                </p>
                
                <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-6 py-4 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent"
                  />
                  <button 
                    type="submit"
                    className="px-8 py-4 bg-[var(--primary-color)] hover:bg-[var(--primary-color-dark)] text-gray-900 font-semibold rounded-lg transition-colors whitespace-nowrap"
                  >
                    Subscribe
                  </button>
                </form>
                
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                  Join 50,000+ subscribers. No spam, unsubscribe anytime.
                </p>
              </div>
            </div>
          </div>

          {/* Newsletter Option 3: Theme Color Bar */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
              Newsletter Option 3: Theme Color Bar
            </h2>
            
            <div className="bg-[var(--primary-color)] rounded-lg p-6 text-gray-900">
              <div className="max-w-6xl mx-auto">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                  <div className="flex items-center gap-4 text-center lg:text-left">
                    <div className="bg-gray-900/10 rounded-full p-3">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-1">Newsletter Signup</h3>
                      <p className="text-gray-900/80">Get $20 off your first purchase + exclusive deals</p>
                    </div>
                  </div>
                  
                  <form className="flex gap-2 w-full lg:w-auto">
                    <input
                      type="email"
                      placeholder="Your email address"
                      className="flex-1 lg:w-80 px-4 py-3 rounded-lg bg-white/90 border-0 text-gray-900 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-900/20"
                    />
                    <button 
                      type="submit"
                      className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition-colors whitespace-nowrap"
                    >
                      Subscribe
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}