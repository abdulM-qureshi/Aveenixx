import MobileOptimizedNavbar from "@/components/layout/MobileOptimizedNavbar";
import StickyHeader from "@/components/layout/StickyHeader";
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
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      {/* Mobile or Desktop Navigation */}
      {isActualMobile ? (
        <MobileOptimizedNavbar subtitle={subtitle} />
      ) : (
        <StickyHeader 
          showSearch={showSearch}
          showEcommerceActions={showEcommerceActions}
          showProductCategories={showProductCategories}
          subtitle={subtitle}
          customSubNavContent={customSubNavContent}
        />
      )}
      
      {/* Main Content Area - exact height calculation: HeaderUtility(24px) + MainNavbar(32px) + SubNavbar(24px) = 80px + 24px buffer = 104px */}
      <main className={`flex-1 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300 overflow-x-hidden ${isActualMobile ? 'pt-[86px]' : 'pt-[104px]'}`}>
        <div className={`mx-auto px-3 md:px-4 max-w-full md:max-w-[1500px] ${isActualMobile ? 'pb-3 py-3' : 'py-6'}`}>
          {children}
        </div>
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}