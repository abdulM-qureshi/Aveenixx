import { useState, useEffect } from "react";
import MainNavbar from "@/components/layout/MainNavbar";
import MobileOptimizedNavbar from "@/components/layout/MobileOptimizedNavbar";
import SubNavbar from "@/components/layout/SubNavbar";

export default function StickyHeader() {
  const [isSticky, setIsSticky] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };

    const checkMobile = () => {
      const isMobileWidth = window.innerWidth < 768;
      setIsMobile(isMobileWidth);
    };

    checkMobile();
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', checkMobile);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  return (
    <>
      {isMobile ? (
        <div className="sticky top-0 z-50">
          <MobileOptimizedNavbar />
        </div>
      ) : (
        <div className={`transition-all duration-300 ${isSticky ? 'fixed top-0 left-0 right-0 z-40 shadow-lg' : 'relative'}`}>
          <MainNavbar />
          <SubNavbar />
        </div>
      )}
    </>
  );
}