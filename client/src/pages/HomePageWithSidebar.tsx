import React, { useState } from "react";
import MainEcommerceLayout from "@/components/layout/MainEcommerceLayout";
import { CategorySidebar } from "@/components/category/CategorySidebar";
import { HeroBanner } from "@/components/home/HeroBanner";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export default function HomePageWithSidebar() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);

  return (
    <MainEcommerceLayout layoutType="full">
      <div className="flex w-full">
        {/* Sidebar */}
        {sidebarOpen && (
          <aside className="w-[240px] shrink-0 hidden md:block">
            <CategorySidebar />
          </aside>
        )}

        {/* Main Content */}
        <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "md:ml-4" : ""}`}>
          <HeroBanner reducedWidth={sidebarOpen} />
          {/* Additional homepage sections go here */}
        </div>
      </div>
    </MainEcommerceLayout>
  );
}