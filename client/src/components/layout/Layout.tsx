import { ReactNode } from "react";
import HeaderUtility from "./HeaderUtility";
import MainNavbar from "./MainNavbar";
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
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900">
      {/* Header Section */}
      <header className="sticky top-0 z-40 bg-white dark:bg-gray-900">
        <HeaderUtility />
        <MainNavbar />
        {showSubNavbar && <SubNavbar />}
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