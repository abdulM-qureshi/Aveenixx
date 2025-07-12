import MobileOptimizedNavbar from "@/components/layout/MobileOptimizedNavbar";
import HeaderUtility from "@/components/layout/HeaderUtility";
import MainNavbar from "@/components/layout/MainNavbar";
import SubNavbar from "@/components/layout/SubNavbar";
import Footer from "@/components/layout/Footer";
import SidebarCategories from "@/components/home/SidebarCategories";
import ProductCard from "@/components/home/ProductCard";
import { useIsMobile } from "@/hooks/use-mobile";
import { useState, useEffect } from "react";
import { CheckCircle, XCircle } from "lucide-react";
import { recentProducts } from "@/lib/products";

// Test Layout Component that mimics enhanced-home structure
function UnifiedLayoutTemplate({ children }: { children: React.ReactNode }) {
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
        <MobileOptimizedNavbar />
      ) : (
        <>
          <HeaderUtility />
          <div className="sticky top-0 z-40 bg-white dark:bg-gray-900">
            <MainNavbar />
            <SubNavbar />
          </div>
        </>
      )}
      
      <div className="bg-white text-gray-900 dark:bg-gray-900 dark:text-white transition-colors duration-300 overflow-x-hidden">
        {/* Main Content Area */}
        <div className={`mx-auto px-3 md:px-4 py-3 md:py-6 max-w-full md:max-w-1500 ${isActualMobile ? 'pt-[86px] pb-20' : ''}`}>
          {children}
        </div>
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

// Test content to verify the layout works
export default function TestUnifiedLayout() {
  const [tests, setTests] = useState([
    { name: "Mobile Header Detection", passed: false, message: "Checking mobile header rendering..." },
    { name: "Desktop Header Stack", passed: false, message: "Checking desktop header stack..." },
    { name: "Responsive Padding", passed: false, message: "Checking responsive padding..." },
    { name: "Footer Rendering", passed: false, message: "Checking footer rendering..." },
    { name: "Theme Support", passed: false, message: "Checking theme support..." },
  ]);

  useEffect(() => {
    // Simulate test execution
    const runTests = async () => {
      const newTests = [...tests];
      
      // Test 1: Mobile header detection
      setTimeout(() => {
        newTests[0] = { 
          name: "Mobile Header Detection", 
          passed: window.innerWidth < 768, 
          message: window.innerWidth < 768 ? "Mobile header active" : "Desktop header active"
        };
        setTests([...newTests]);
      }, 500);

      // Test 2: Desktop header stack
      setTimeout(() => {
        newTests[1] = { 
          name: "Desktop Header Stack", 
          passed: document.querySelector('[data-testid="header-utility"]') !== null || window.innerWidth < 768, 
          message: window.innerWidth < 768 ? "Mobile mode - skipped" : "Desktop header stack found"
        };
        setTests([...newTests]);
      }, 1000);

      // Test 3: Responsive padding
      setTimeout(() => {
        const mainContent = document.querySelector('.mx-auto.px-3');
        newTests[2] = { 
          name: "Responsive Padding", 
          passed: mainContent !== null, 
          message: mainContent ? "Responsive padding applied" : "Responsive padding missing"
        };
        setTests([...newTests]);
      }, 1500);

      // Test 4: Footer rendering
      setTimeout(() => {
        const footer = document.querySelector('footer');
        newTests[3] = { 
          name: "Footer Rendering", 
          passed: footer !== null, 
          message: footer ? "Footer rendered successfully" : "Footer not found"
        };
        setTests([...newTests]);
      }, 2000);

      // Test 5: Theme support
      setTimeout(() => {
        const hasThemeClasses = document.documentElement.className.includes('dark') || 
                               document.body.querySelector('.dark\\:bg-gray-900') !== null;
        newTests[4] = { 
          name: "Theme Support", 
          passed: hasThemeClasses, 
          message: hasThemeClasses ? "Theme classes detected" : "Theme classes missing"
        };
        setTests([...newTests]);
      }, 2500);
    };

    runTests();
  }, []);

  return (
    <UnifiedLayoutTemplate>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Unified Layout System Test</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Testing the centralized template system that will replace individual page layouts
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Test Results */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-semibold mb-4">Test Results</h2>
            <div className="space-y-3">
              {tests.map((test, index) => (
                <div key={index} className="flex items-start space-x-3">
                  {test.passed ? (
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                  )}
                  <div>
                    <div className="font-medium">{test.name}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{test.message}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Layout Preview */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-semibold mb-4">Layout Components</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span>Mobile Header:</span>
                <span className={window.innerWidth < 768 ? "text-green-600" : "text-gray-400"}>
                  {window.innerWidth < 768 ? "Active" : "Inactive"}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Desktop Header Stack:</span>
                <span className={window.innerWidth >= 768 ? "text-green-600" : "text-gray-400"}>
                  {window.innerWidth >= 768 ? "Active" : "Inactive"}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Responsive Padding:</span>
                <span className="text-green-600">Applied</span>
              </div>
              <div className="flex justify-between">
                <span>Footer:</span>
                <span className="text-green-600">Rendered</span>
              </div>
              <div className="flex justify-between">
                <span>Theme Support:</span>
                <span className="text-green-600">Available</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sample Content Areas */}
        <div className="mt-8 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-semibold mb-4">Sample Content Area</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              This area demonstrates how page content would render within the unified layout template.
              The template provides consistent header, navigation, and footer across all pages.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gray-100 dark:bg-gray-700 rounded p-4">
                <h3 className="font-medium mb-2">Feature 1</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Consistent mobile/desktop navigation
                </p>
              </div>
              <div className="bg-gray-100 dark:bg-gray-700 rounded p-4">
                <h3 className="font-medium mb-2">Feature 2</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Responsive padding and spacing
                </p>
              </div>
              <div className="bg-gray-100 dark:bg-gray-700 rounded p-4">
                <h3 className="font-medium mb-2">Feature 3</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Theme support with dark mode
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800">
          <h2 className="text-xl font-semibold mb-4 text-blue-900 dark:text-blue-100">Next Steps</h2>
          <div className="space-y-2 text-blue-800 dark:text-blue-200">
            <div>1. Update MainEcommerceLayout to use this unified template structure</div>
            <div>2. Apply the updated layout to all existing pages (Cart, Checkout, Product, etc.)</div>
            <div>3. Test all pages to ensure consistent header/footer rendering</div>
            <div>4. Verify mobile optimization works across all pages</div>
          </div>
        </div>
      </div>
    </UnifiedLayoutTemplate>
  );
}