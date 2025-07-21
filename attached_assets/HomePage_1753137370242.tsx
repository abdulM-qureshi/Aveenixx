
import React from "react";
import MainEcommerceLayout from "@/components/layout/MainEcommerceLayout";

const HomePage = () => {
  return (
    <MainEcommerceLayout layoutType="full" title="Aveenix Home">
      <div className="max-w-[1500px] mx-auto px-4 pt-8">
        <h1 className="text-3xl font-bold mb-4">Welcome to Aveenix</h1>
        <p>This is your homepage. All sticky headers should now work.</p>
        {/* Your original homepage sections go below */}
      </div>
    </MainEcommerceLayout>
  );
};

export default HomePage;
