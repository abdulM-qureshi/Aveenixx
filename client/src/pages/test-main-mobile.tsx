import { useState, useEffect } from "react";
import HeaderUtility from "@/components/layout/HeaderUtility";
import MainNavbar from "@/components/layout/MainNavbar";
import TestMainNavbar from "@/components/layout/TestMainNavbar";
import MobileOptimizedNavbar from "@/components/layout/MobileOptimizedNavbar";
import SubNavbar from "@/components/layout/SubNavbar";
import MobileMenu from "@/components/layout/MobileMenu";
import Footer from "@/components/layout/Footer";
import SidebarCategories from "@/components/home/SidebarCategories";
import HeroBannerCarousel from "@/components/home/HeroBannerCarousel";
import AdvertisingTiles from "@/components/home/AdvertisingTiles";
import TrustBadges from "@/components/home/TrustBadges";
import { useIsMobile } from "@/hooks/use-mobile";

export default function TestMainMobile() {
  const isMobile = useIsMobile();
  const [documentInfo, setDocumentInfo] = useState({
    viewportWidth: 0,
    viewportHeight: 0,
    bodyScrollHeight: 0,
    documentHeight: 0,
    hasViewportMeta: false,
    userAgent: ""
  });

  useEffect(() => {
    // Check viewport meta tag
    const viewportMeta = document.querySelector('meta[name="viewport"]');
    
    const updateDocumentInfo = () => {
      setDocumentInfo({
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        bodyScrollHeight: document.body.scrollHeight,
        documentHeight: document.documentElement.scrollHeight,
        hasViewportMeta: !!viewportMeta,
        userAgent: navigator.userAgent
      });
    };

    updateDocumentInfo();
    
    // Update on resize (Samsung devices change viewport height frequently)
    const handleResize = () => {
      updateDocumentInfo();
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="bg-white text-gray-900 dark:bg-gray-900 dark:text-white transition-colors duration-300">
      {/* Diagnostic Information */}
      <div className="fixed top-0 right-0 z-[60] bg-red-500 text-white text-xs p-2 opacity-90 max-w-xs">
        <div className="space-y-1">
          <div>Viewport: {documentInfo.viewportWidth}x{documentInfo.viewportHeight}</div>
          <div>Body Height: {documentInfo.bodyScrollHeight}px</div>
          <div>Doc Height: {documentInfo.documentHeight}px</div>
          <div>Viewport Meta: {documentInfo.hasViewportMeta ? '✓' : '✗'}</div>
          <div>Mobile: {isMobile ? '✓' : '✗'}</div>
          <div>Samsung: {documentInfo.userAgent.includes('Samsung') ? '✓' : '✗'}</div>
        </div>
      </div>

      {/* Test different header configurations */}
      <div className="space-y-4 p-4 bg-yellow-100 dark:bg-yellow-900">
        <h1 className="text-2xl font-bold">Main Mobile Page Test</h1>
        <p className="text-sm">Testing overflow issues on Samsung S23 and mobile menu interactions</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <h3 className="font-semibold">Configuration Tests:</h3>
            <div className="space-y-1">
              <div>• Sticky header with z-50</div>
              <div>• Mobile menu with z-50</div>
              <div>• Body overflow control</div>
              <div>• Global transitions</div>
              <div>• Touch event handling</div>
            </div>
          </div>
          
          <div className="space-y-2">
            <h3 className="font-semibold">Expected Issues:</h3>
            <div className="space-y-1">
              <div>• Content moving when menu opens</div>
              <div>• Background scrolling</div>
              <div>• Z-index conflicts</div>
              <div>• Viewport height changes</div>
              <div>• Touch interference</div>
            </div>
          </div>
        </div>
      </div>

      {/* Test Case 1: Original Structure */}
      <div className="border-2 border-blue-500 m-4 p-4">
        <h2 className="text-lg font-bold mb-4 text-blue-600">Test Case 1: Original Structure (Current Issue)</h2>
        
        {/* Original sticky header setup WITH SubNavbar (causes overflow) */}
        <div className="sticky top-0 z-50 bg-white dark:bg-gray-900 border-b-2 border-red-500">
          <HeaderUtility />
          <MainNavbar />
          <div className="bg-red-100 dark:bg-red-900 p-1">
            <p className="text-xs text-center text-red-800 dark:text-red-200">SubNavbar with horizontal overflow (causes Samsung S23 issues)</p>
          </div>
          <SubNavbar />
        </div>
        
        {/* Main content that might cause overflow */}
        <div className="mx-auto px-4 py-6 md:py-8" style={{ maxWidth: '1500px' }}>
          <div className="flex gap-6 lg:gap-8">
            {!isMobile && <SidebarCategories />}
            <div className="flex-1 space-y-8">
              <HeroBannerCarousel />
              <AdvertisingTiles />
              <TrustBadges />
              
              {/* Test content that might overflow */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Test Content Sections</h3>
                
                {/* Long content to test scrolling */}
                <div className="space-y-4">
                  {Array.from({ length: 5 }, (_, i) => (
                    <div key={i} className="border border-gray-300 p-4 rounded">
                      <h4 className="font-semibold">Content Block {i + 1}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        This is test content to simulate the real page structure and identify overflow issues.
                        The content needs to be long enough to trigger scrolling and potential conflicts with the mobile menu.
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Test Case 2: Fixed Structure */}
      <div className="border-2 border-green-500 m-4 p-4">
        <h2 className="text-lg font-bold mb-4 text-green-600">Test Case 2: Fixed Structure (Proposed Solution)</h2>
        
        {/* Fixed header WITHOUT SubNavbar and cart value (no overflow) */}
        <div className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b-2 border-green-500">
          <div className="bg-green-100 dark:bg-green-900 p-2">
            <p className="text-xs text-center text-green-800 dark:text-green-200">Fixed Header (z-40) - NO SubNavbar, NO cart value = No overflow</p>
          </div>
          <HeaderUtility />
          <TestMainNavbar />
          {/* SubNavbar and cart value removed to test overflow fix */}
        </div>
        
        {/* Controlled content area */}
        <div className="relative overflow-hidden">
          <div className="mx-auto px-4 py-6 md:py-8" style={{ maxWidth: '1500px' }}>
            <div className="flex gap-6 lg:gap-8">
              {!isMobile && <SidebarCategories />}
              <div className="flex-1 space-y-8">
                <div className="bg-green-100 dark:bg-green-900 p-4 rounded">
                  <h3 className="text-lg font-semibold">Fixed Content Area</h3>
                  <p className="text-sm">
                    This section has controlled overflow and should not interfere with mobile menu positioning.
                  </p>
                </div>
                
                {/* Controlled test content */}
                <div className="space-y-4">
                  {Array.from({ length: 3 }, (_, i) => (
                    <div key={i} className="border border-gray-300 p-4 rounded">
                      <h4 className="font-semibold">Fixed Content Block {i + 1}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        This content is in a controlled container that should not cause mobile menu issues.
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Test Case 3: Mobile-Only Structure (No SubNavbar) */}
      <div className="border-2 border-purple-500 m-4 p-4">
        <h2 className="text-lg font-bold mb-4 text-purple-600">Test Case 3: Mobile-Only Structure (No SubNavbar)</h2>
        
        {/* Mobile-optimized header WITHOUT SubNavbar, cart value, and search bar */}
        <div className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b-2 border-purple-500">
          <div className="bg-purple-100 dark:bg-purple-900 p-2">
            <p className="text-xs text-center text-purple-800 dark:text-purple-200">Mobile-Only Layout - NO SubNavbar, NO cart value, NO search bar (Should fix Samsung S23 issues)</p>
          </div>
          <HeaderUtility />
          <MobileOptimizedNavbar />
          {/* No SubNavbar, no cart value, no search bar - should prevent all overflow */}
        </div>
        
        {/* Simplified mobile content */}
        <div className="p-4 space-y-4">
          <HeroBannerCarousel />
          <AdvertisingTiles />
          
          <div className="bg-purple-50 dark:bg-purple-900 p-4 rounded">
            <h3 className="font-semibold">Mobile-Optimized Content</h3>
            <p className="text-sm">
              This section has no SubNavbar overflow and should work perfectly with the mobile menu.
            </p>
          </div>
          
          {/* Test content for scrolling */}
          <div className="space-y-4">
            {Array.from({ length: 3 }, (_, i) => (
              <div key={i} className="border border-gray-300 p-4 rounded">
                <h4 className="font-semibold">No-Overflow Content Block {i + 1}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  This content should not interfere with mobile menu since there's no SubNavbar overflow.
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Instructions for testing */}
      <div className="bg-gray-100 dark:bg-gray-800 p-4 m-4 rounded">
        <h3 className="font-bold mb-2">Testing Instructions:</h3>
        <div className="text-sm space-y-1">
          <div>1. <strong>Test Case 1 (Blue):</strong> Original with SubNavbar - should show overflow issues</div>
          <div>2. <strong>Test Case 2 (Green):</strong> Fixed z-index, no SubNavbar, no cart value - should be better</div>
          <div>3. <strong>Test Case 3 (Purple):</strong> Mobile-only, no SubNavbar, no cart value, no search bar - should be perfect</div>
          <div>4. Open mobile menu in each section and compare behavior</div>
          <div>5. Check if content moves differently in each test case</div>
          <div>6. Verify Samsung S23 specific issues are resolved</div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}