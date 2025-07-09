import { ReactNode, useState, useEffect } from "react";
import HeaderUtility from "./HeaderUtility";
import MainNavbar from "./MainNavbar";
import MobileOptimizedNavbar from "./MobileOptimizedNavbar";
import SubNavbar from "./SubNavbar";
import Footer from "./Footer";

interface LayoutProps {
  children: ReactNode;
  showSubNavbar?: boolean;
  className?: string;
}

export default function Layout({ 
  children, 
  showSubNavbar = true, 
  className = "" 
}: LayoutProps) {
  const [isMobile, setIsMobile] = useState(true); // Force mobile for testing

  useEffect(() => {
    const checkMobile = () => {
      const isMobileWidth = window.innerWidth < 768;
      console.log('Window width:', window.innerWidth, 'isMobile:', isMobileWidth);
      setIsMobile(isMobileWidth);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 overflow-x-hidden max-w-screen">
      {/* Header Section - Mobile optimized */}
      <header className="sticky top-0 z-40 bg-white dark:bg-gray-900">
        {isMobile ? (
          <>
            <HeaderUtility />
            <MobileOptimizedNavbar />
            {/* No SubNavbar on mobile */}
          </>
        ) : (
          <>
            <HeaderUtility />
            <MainNavbar />
            {showSubNavbar && <SubNavbar />}
          </>
        )}
      </header>

      {/* Main Content */}
      <main className={`flex-1 ${className}`}>
        {children}
      </main>

      {/* Footer Section */}
      <Footer />
    </div>
  );
}