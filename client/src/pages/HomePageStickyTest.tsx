// client/src/pages/HomePageStickyTest.tsx
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

export default function HomePageStickyTest() {
  return (
    <MainEcommerceLayout layoutType="full">
      <div className="p-10 text-center">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Sticky Header Test Page</h1>
        <p className="mt-4 text-gray-600 dark:text-gray-300">
          This page is using the full sticky header layout. Scroll to see if the header behaves correctly.
        </p>
      </div>

      {/* Add scrollable content for testing */}
      <div className="h-[2000px] bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-[1500px] mx-auto px-4 py-8">
          <div className="space-y-8">
            <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow">
              <h2 className="text-lg font-semibold mb-4">Scroll Test Content</h2>
              <p>Keep scrolling to test if the header stays fixed at the top...</p>
            </div>
            
            <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg">
              <h3 className="font-medium mb-2">Header Components</h3>
              <p className="text-sm">The full layout includes HeaderUtility + MainNavbar + SubNavbar</p>
            </div>

            <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg">
              <h3 className="font-medium mb-2">Expected Behavior</h3>
              <p className="text-sm">All header sections should remain visible and fixed when scrolling</p>
            </div>
          </div>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}