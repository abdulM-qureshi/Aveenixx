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

        {/* Download Buttons Test Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">
            Google Play Icon Options
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-center mb-6">
            Choose your preferred Google Play icon style
          </p>
          
          {/* Option 1: Simple Play Triangle */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Option 1: Simple Play Triangle</h3>
            <div className="flex flex-col md:flex-row justify-center gap-4">
              <a href="#" className="bg-black text-white px-6 py-3 rounded-full flex items-center justify-center space-x-3 border border-gray-600 dark:border-gray-500 hover:border-[var(--hover-color)] hover:shadow-lg hover:shadow-[var(--hover-color)]/20 transition-all duration-200 w-full md:w-auto md:min-w-[180px] hover:text-[var(--hover-color)] transform hover:scale-105">
                <svg className="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
                <span className="text-base font-semibold whitespace-nowrap">Get it on Google Play</span>
              </a>
            </div>
          </div>

          {/* Option 2: Play Store Badge */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Option 2: Play Store Badge</h3>
            <div className="flex flex-col md:flex-row justify-center gap-4">
              <a href="#" className="bg-black text-white px-6 py-3 rounded-full flex items-center justify-center space-x-3 border border-gray-600 dark:border-gray-500 hover:border-[var(--hover-color)] hover:shadow-lg hover:shadow-[var(--hover-color)]/20 transition-all duration-200 w-full md:w-auto md:min-w-[180px] hover:text-[var(--hover-color)] transform hover:scale-105">
                <svg className="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                </svg>
                <span className="text-base font-semibold whitespace-nowrap">Get it on Google Play</span>
              </a>
            </div>
          </div>

          {/* Option 3: Android Robot */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Option 3: Android Robot</h3>
            <div className="flex flex-col md:flex-row justify-center gap-4">
              <a href="#" className="bg-black text-white px-6 py-3 rounded-full flex items-center justify-center space-x-3 border border-gray-600 dark:border-gray-500 hover:border-[var(--hover-color)] hover:shadow-lg hover:shadow-[var(--hover-color)]/20 transition-all duration-200 w-full md:w-auto md:min-w-[180px] hover:text-[var(--hover-color)] transform hover:scale-105">
                <svg className="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.6,9.48L16.57,8.45C16.17,8.05 15.54,8.05 15.13,8.45L14.1,9.48L15.13,10.52C15.54,10.92 16.17,10.92 16.57,10.52L17.6,9.48M21.61,2.39C21.61,2.39 16.66,2.39 16.66,2.39C16.66,2.39 16.66,7.34 16.66,7.34C16.66,7.95 17.05,8.34 17.66,8.34C18.27,8.34 18.66,7.95 18.66,7.34C18.66,7.34 18.66,2.39 18.66,2.39C18.66,2.39 21.61,2.39 21.61,2.39M6.5,17.5C6.5,19.71 8.29,21.5 10.5,21.5C12.71,21.5 14.5,19.71 14.5,17.5C14.5,15.29 12.71,13.5 10.5,13.5C8.29,13.5 6.5,15.29 6.5,17.5M9.5,17.5C9.5,16.95 9.95,16.5 10.5,16.5C11.05,16.5 11.5,16.95 11.5,17.5C11.5,18.05 11.05,18.5 10.5,18.5C9.95,18.5 9.5,18.05 9.5,17.5Z"/>
                </svg>
                <span className="text-base font-semibold whitespace-nowrap">Get it on Google Play</span>
              </a>
            </div>
          </div>

          {/* Option 4: Download with Arrow */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Option 4: Download Arrow</h3>
            <div className="flex flex-col md:flex-row justify-center gap-4">
              <a href="#" className="bg-black text-white px-6 py-3 rounded-full flex items-center justify-center space-x-3 border border-gray-600 dark:border-gray-500 hover:border-[var(--hover-color)] hover:shadow-lg hover:shadow-[var(--hover-color)]/20 transition-all duration-200 w-full md:w-auto md:min-w-[180px] hover:text-[var(--hover-color)] transform hover:scale-105">
                <svg className="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z"/>
                </svg>
                <span className="text-base font-semibold whitespace-nowrap">Get it on Google Play</span>
              </a>
            </div>
          </div>

          {/* Option 5: Mobile Phone */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Option 5: Mobile Phone</h3>
            <div className="flex flex-col md:flex-row justify-center gap-4">
              <a href="#" className="bg-black text-white px-6 py-3 rounded-full flex items-center justify-center space-x-3 border border-gray-600 dark:border-gray-500 hover:border-[var(--hover-color)] hover:shadow-lg hover:shadow-[var(--hover-color)]/20 transition-all duration-200 w-full md:w-auto md:min-w-[180px] hover:text-[var(--hover-color)] transform hover:scale-105">
                <svg className="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17,19H7V5H17M17,1H7C5.89,1 5,1.89 5,3V21C5,22.11 5.89,23 7,23H17C18.11,23 19,22.11 19,21V3C19,1.89 18.11,1 17,1Z"/>
                </svg>
                <span className="text-base font-semibold whitespace-nowrap">Get it on Google Play</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}