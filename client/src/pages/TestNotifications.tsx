import { Bell, CheckCircle } from 'lucide-react';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

export default function TestNotifications() {
  return (
    <MainEcommerceLayout 
      subtitle="Test Notifications"
      showEcommerceActions={false}
      showProductCategories={false}
    >
      <div className="max-w-4xl mx-auto px-4 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full mb-4">
            <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Test Notifications Page
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Desktop navigation from header dropdown is working correctly!
          </p>
        </div>

        {/* Success Message */}
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6 mb-8">
          <div className="flex items-start space-x-3">
            <Bell className="w-6 h-6 text-green-600 dark:text-green-400 mt-0.5" />
            <div>
              <h3 className="text-lg font-semibold text-green-800 dark:text-green-200 mb-2">
                Navigation Test Successful
              </h3>
              <p className="text-green-700 dark:text-green-300">
                You successfully navigated from the desktop header notification dropdown to this test page. 
                This confirms that the routing system is working properly for the notifications functionality.
              </p>
            </div>
          </div>
        </div>

        {/* Test Details */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Test Details
          </h2>
          <div className="space-y-3 text-gray-600 dark:text-gray-400">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>Desktop header dropdown navigation</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>Routing system functionality</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>MainEcommerceLayout integration</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>Dark mode compatibility</span>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
          <p className="text-blue-700 dark:text-blue-300 text-center">
            Since this test page loaded successfully, the main notifications page should also work. 
            The issue might be with the specific route or component registration.
          </p>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}