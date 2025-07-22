import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

export default function StickyHeaderTestPage() {
  return (
    <MainEcommerceLayout layoutType="full">
      <div className="max-w-[1500px] mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Sticky Header Test Page</h1>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
            Sticky Header Functionality Test
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            This page tests the sticky header behavior with the full header layout including:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300 mb-6">
            <li>HeaderUtility (24px height) - Country/Language/Currency dropdowns</li>
            <li>MainNavbar (32px height) - Logo, search, navigation, cart</li>
            <li>SubNavbar (24px height) - Product categories</li>
            <li>Total sticky header height: 104px</li>
          </ul>
          
          <div className="bg-yellow-100 dark:bg-yellow-900 border border-yellow-400 rounded p-4">
            <p className="text-yellow-800 dark:text-yellow-200">
              <strong>Test Instructions:</strong> Scroll down to verify that the header remains fixed at the top of the screen.
              The header should maintain its full functionality while scrolling.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-blue-50 dark:bg-blue-900 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-3 text-blue-900 dark:text-blue-100">Header Components</h3>
            <ul className="space-y-2 text-blue-800 dark:text-blue-200">
              <li>• HeaderUtility with dropdown positioning fixes</li>
              <li>• MainNavbar with search and navigation</li>
              <li>• SubNavbar with product categories</li>
            </ul>
          </div>
          
          <div className="bg-green-50 dark:bg-green-900 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-3 text-green-900 dark:text-green-100">Fixed Issues</h3>
            <ul className="space-y-2 text-green-800 dark:text-green-200">
              <li>• Dropdown positioning (fixed → relative)</li>
              <li>• Responsive behavior across screen sizes</li>
              <li>• Z-index layering for proper stacking</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Long scrollable content to test sticky behavior */}
      <div className="bg-gradient-to-b from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-[1500px] mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Scroll Test Content</h2>
          
          {Array.from({ length: 20 }, (_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-lg p-6 mb-6 shadow">
              <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">
                Content Section {i + 1}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                This is test content section {i + 1}. As you scroll through this content, 
                the header should remain stuck to the top of the viewport. The header contains 
                three main sections that should all remain visible and functional.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Feature {i * 3 + 1}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Sample feature description</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Feature {i * 3 + 2}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Sample feature description</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Feature {i * 3 + 3}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Sample feature description</p>
                </div>
              </div>
            </div>
          ))}
          
          <div className="bg-purple-100 dark:bg-purple-900 border border-purple-400 rounded-lg p-8 text-center">
            <h3 className="text-xl font-bold mb-4 text-purple-900 dark:text-purple-100">
              End of Test Content
            </h3>
            <p className="text-purple-800 dark:text-purple-200">
              If you can see the full header at the top while viewing this section, 
              the sticky header is working correctly!
            </p>
          </div>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}