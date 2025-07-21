import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

export default function HomePageStickyTest() {
  return (
    <MainEcommerceLayout layoutType="full">
      <div className="max-w-[1500px] mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-4">Sticky Header Test Page</h1>
        <p>This is a test page to isolate sticky header behavior on the homepage.</p>
      </div>

      {/* Simulate scrollable content */}
      <div className="h-[2000px] bg-gray-100 dark:bg-gray-800">
        <div className="max-w-[1500px] mx-auto px-4 py-4">
          <p>Scroll down to test sticky behavior...</p>
          <div className="mt-8 p-4 bg-white dark:bg-gray-700 rounded-lg">
            <h2 className="text-lg font-semibold mb-2">Test Content</h2>
            <p>This page demonstrates the sticky header functionality with a full layout.</p>
            <p className="mt-4">The header should remain fixed at the top when you scroll down.</p>
          </div>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}