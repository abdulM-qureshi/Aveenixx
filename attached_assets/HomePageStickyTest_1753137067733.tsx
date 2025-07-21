// client/src/pages/HomePageStickyTest.tsx
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

export default function HomePageStickyTest() {
  return (
    <MainEcommerceLayout title="Sticky Test" layoutType="full">
      <div className="p-10 text-center">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Sticky Header Test Page</h1>
        <p className="mt-4 text-gray-600 dark:text-gray-300">
          This page is using the full sticky header layout. Scroll to see if the header behaves correctly.
        </p>
      </div>
    </MainEcommerceLayout>
  );
}
