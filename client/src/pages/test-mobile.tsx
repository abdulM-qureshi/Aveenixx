import { useState } from "react";
import { ShoppingCart, Bell, User, Menu } from "lucide-react";

export default function TestMobilePage() {
  const [notificationCount] = useState(3);

  return (
    <div className="min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold text-center py-4">Mobile Navbar Test Page</h1>
      
      {/* Test 1: Direct Mobile Navbar Implementation */}
      <div className="mb-8 bg-white p-4">
        <h2 className="text-lg font-semibold mb-4">Test 1: Direct Mobile Navbar</h2>
        <div className="sticky top-0 z-50 bg-gray-100 dark:bg-gray-800 px-4 py-4 shadow-md">
          <div className="mx-auto flex justify-between items-center max-w-full">
            <div className="flex items-center">
              <button className="lg:hidden p-2 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md">
                <Menu className="w-6 h-6" />
              </button>
              <div className="flex items-center ml-2">
                <span className="bg-red-500 text-white px-3 py-2 rounded mr-3 text-xl font-bold">A</span>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-gray-900 dark:text-white leading-tight">AVEENIX</span>
                  <div className="flex items-center space-x-2 -mt-1 self-end">
                    <span className="text-xs text-gray-500 dark:text-gray-400">Express</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="relative">
                <Bell className="w-6 h-6 text-gray-600 dark:text-gray-300 cursor-pointer hover:text-primary-color transition-colors" />
                {notificationCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {notificationCount}
                  </span>
                )}
              </div>

              <div className="flex items-center cursor-pointer">
                <User className="w-6 h-6 text-gray-600 dark:text-gray-300" />
              </div>

              <div className="relative flex items-center bg-yellow-200 p-1 rounded border-2 border-red-500">
                <ShoppingCart 
                  className="w-6 h-6 text-gray-600 dark:text-gray-300 cursor-pointer hover:text-primary-color transition-colors"
                />
                <span className="ml-1 text-sm font-bold text-red-600">$1,299.99</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Test 2: Simple Cart Value Test */}
      <div className="mb-8 bg-white p-4">
        <h2 className="text-lg font-semibold mb-4">Test 2: Simple Cart Value</h2>
        <div className="flex items-center space-x-3 p-4 bg-gray-100 rounded">
          <ShoppingCart className="w-6 h-6 text-gray-600" />
          <span className="text-sm font-bold text-red-600 bg-yellow-200 px-2 py-1 rounded">$1,299.99</span>
          <span className="text-sm text-gray-800">← Cart Value Should Be Here</span>
        </div>
      </div>

      {/* Test 3: Window Size Info */}
      <div className="mb-8 bg-white p-4">
        <h2 className="text-lg font-semibold mb-4">Test 3: Window Size Info</h2>
        <div className="text-sm space-y-2">
          <div>Window Width: <span id="window-width">Loading...</span></div>
          <div>Window Height: <span id="window-height">Loading...</span></div>
          <div>Is Mobile (&lt;768px): <span id="is-mobile">Loading...</span></div>
        </div>
      </div>

      {/* Test 4: Component Detection */}
      <div className="mb-8 bg-white p-4">
        <h2 className="text-lg font-semibold mb-4">Test 4: Component Detection</h2>
        <div className="text-sm space-y-2">
          <div>Current Page: Test Mobile Page</div>
          <div>Component: TestMobilePage</div>
          <div>Cart Value Status: <span className="text-green-600 font-bold">VISIBLE</span></div>
        </div>
      </div>

      <script dangerouslySetInnerHTML={{
        __html: `
          function updateWindowInfo() {
            document.getElementById('window-width').textContent = window.innerWidth + 'px';
            document.getElementById('window-height').textContent = window.innerHeight + 'px';
            document.getElementById('is-mobile').textContent = window.innerWidth < 768 ? 'YES' : 'NO';
          }
          
          updateWindowInfo();
          window.addEventListener('resize', updateWindowInfo);
        `
      }} />
    </div>
  );
}