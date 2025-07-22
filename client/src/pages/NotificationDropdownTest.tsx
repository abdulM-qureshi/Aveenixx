import MainEcommerceLayout from "@/components/layout/MainEcommerceLayout";
import SimpleNotificationDropdown from "@/components/test/SimpleNotificationDropdown";

export default function NotificationDropdownTest() {
  return (
    <MainEcommerceLayout layoutType="generic">
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Notification Dropdown Test Page
          </h1>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg mb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
              Simple Notification Dropdown Test
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              This is a clean test page to verify dropdown functionality without homepage interference.
              Click the notification bell below to test the dropdown positioning.
            </p>
            
            <div className="flex justify-center items-center py-8 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg">
              <div className="text-center">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  Test notification dropdown below:
                </p>
                <SimpleNotificationDropdown />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
              Test Instructions
            </h3>
            <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
              <li>Click the notification bell (🔔) to open the dropdown</li>
              <li>Verify the dropdown appears directly below the button</li>
              <li>Test on different screen sizes to ensure responsive positioning</li>
              <li>Click outside the dropdown to close it</li>
              <li>Check that the dropdown scrolls properly if needed</li>
            </ul>
          </div>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}