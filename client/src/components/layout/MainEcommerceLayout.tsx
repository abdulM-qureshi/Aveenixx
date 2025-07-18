import MobileOptimizedNavbar from "@/components/layout/MobileOptimizedNavbar";
import HeaderUtility from "@/components/layout/HeaderUtility";
import MainNavbar from "@/components/layout/MainNavbar";
import SubNavbar from "@/components/layout/SubNavbar";
import Footer from "@/components/layout/Footer";
import { useIsMobile } from "@/hooks/use-mobile";
import { useState, useEffect } from "react";

interface MainEcommerceLayoutProps {
  children: React.ReactNode;
  showSearch?: boolean;
  showEcommerceActions?: boolean;
  showProductCategories?: boolean;
  subtitle?: string;
  customSubNavContent?: React.ReactNode;
}

export default function MainEcommerceLayout({ 
  children, 
  showSearch = true, 
  showEcommerceActions = true, 
  showProductCategories = true,
  subtitle = "Express",
  customSubNavContent
}: MainEcommerceLayoutProps) {
  const isMobile = useIsMobile();
  const [isActualMobile, setIsActualMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsActualMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Mobile or Desktop Navigation */}
      {isActualMobile ? (
        <MobileOptimizedNavbar subtitle={subtitle} />
      ) : (
        <>
          <HeaderUtility />
          <div className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
            <MainNavbar showSearch={showSearch} showEcommerceActions={showEcommerceActions} subtitle={subtitle} />
            <SubNavbar showProductCategories={showProductCategories} customContent={customSubNavContent} />
          </div>
        </>
      )}
      
      {/* Main Content Area with consistent background */}
      <div className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300 overflow-x-hidden">
        <div className={`mx-auto px-3 md:px-4 py-3 md:py-6 max-w-full md:max-w-[1500px] ${isActualMobile ? 'pt-[86px] pb-20' : ''}`}>
          {children}
        </div>
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}