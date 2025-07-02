import { useState, useEffect } from "react";
import MainNavbar from "@/components/layout/MainNavbar";
import SubNavbar from "@/components/layout/SubNavbar";

export default function StickyHeader() {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`transition-all duration-300 ${isSticky ? 'fixed top-0 left-0 right-0 z-40 shadow-lg' : 'relative'}`}>
      <MainNavbar />
      <SubNavbar />
    </div>
  );
}