import React from "react";
import MainEcommerceLayout from "@/components/layout/MainEcommerceLayout";

const HomePageSimple = () => {
  return (
    <MainEcommerceLayout layoutType="full" subtitle="Home">
      <div className="max-w-[1500px] mx-auto px-4 pt-8">
        <h1 className="text-3xl font-bold mb-4">Welcome to Aveenix</h1>
        <p>This is a simplified homepage for testing sticky headers.</p>
        
        {/* Add scrollable content for testing */}
        <div className="mt-8 space-y-6">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Test Section 1</h2>
            <p>This content helps test the sticky header behavior.</p>
          </div>
          
          <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Test Section 2</h2>
            <p>Scroll to verify that all header components stay fixed.</p>
          </div>
          
          {/* Long content for scrolling */}
          <div className="h-[1500px] bg-gradient-to-b from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Scrollable Content</h2>
            <p>Keep scrolling to test the sticky header...</p>
          </div>
        </div>
      </div>
    </MainEcommerceLayout>
  );
};

export default HomePageSimple;