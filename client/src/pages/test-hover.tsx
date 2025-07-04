import { FileText, Shield, Lock, Store, Map, ScrollText } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useEffect } from "react";

export default function TestHoverPage() {
  const { theme, colorTheme } = useTheme();
  
  // Force CSS variable refresh when theme changes
  useEffect(() => {
    // Force a re-render of CSS variables by temporarily removing and re-adding the class
    const root = document.documentElement;
    const currentClass = `theme-${colorTheme}`;
    root.classList.remove(currentClass);
    // Use requestAnimationFrame to ensure the removal happens first
    requestAnimationFrame(() => {
      root.classList.add(currentClass);
    });
  }, [colorTheme]);
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Hover Color Test Page
        </h1>
        
        <div className="bg-yellow-100 dark:bg-yellow-900/20 p-4 rounded-lg mb-8">
          <p className="text-yellow-800 dark:text-yellow-300">
            <strong>Current Theme:</strong> {theme} mode, <strong>Color:</strong> {colorTheme}
          </p>
          <p className="text-sm text-yellow-700 dark:text-yellow-400 mt-1">
            The hover color should match your selected color theme. If it's stuck on green, there's a theme sync issue.
          </p>
        </div>
        
        <div className="space-y-8">
          {/* Test Section 1: Using Tailwind Arbitrary Values (Current Method) */}
          <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Current Method: Tailwind Arbitrary Values
            </h2>
            <div className="space-y-2">
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-[var(--hover-color)] transition-colors flex items-center">
                <FileText className="w-4 h-4 mr-1" />
                Cookie Policy (Current Method)
              </a>
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-[var(--hover-color)] transition-colors flex items-center">
                <Shield className="w-4 h-4 mr-1" />
                Privacy Policy (Current Method)
              </a>
            </div>
          </div>

          {/* Test Section 2: Using CSS Utility Class (Proposed Fix) */}
          <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Proposed Fix: CSS Utility Class
            </h2>
            <div className="space-y-2">
              <a href="#" className="text-gray-600 dark:text-gray-400 hover-theme-color transition-colors flex items-center">
                <Lock className="w-4 h-4 mr-1" />
                Security Policy (New Method)
              </a>
              <a href="#" className="text-gray-600 dark:text-gray-400 hover-theme-color transition-colors flex items-center">
                <Store className="w-4 h-4 mr-1" />
                Seller Policy (New Method)
              </a>
            </div>
          </div>

          {/* Test Section 3: Testing Footer-like Layout */}
          <div className="bg-gray-100 dark:bg-gray-800 border-t border-gray-300 dark:border-gray-600 p-6 rounded-lg">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Footer Layout Test (New Method)
            </h2>
            <div className="flex flex-col md:flex-row justify-between items-center text-sm">
              <div className="flex space-x-6 mb-4 md:mb-0">
                <a href="#" className="text-gray-600 dark:text-gray-400 hover-theme-color transition-colors flex items-center">
                  <FileText className="w-4 h-4 mr-1" />
                  Cookie Policy
                </a>
                <a href="#" className="text-gray-600 dark:text-gray-400 hover-theme-color transition-colors flex items-center">
                  <Shield className="w-4 h-4 mr-1" />
                  Privacy Policy
                </a>
                <a href="#" className="text-gray-600 dark:text-gray-400 hover-theme-color transition-colors flex items-center">
                  <Lock className="w-4 h-4 mr-1" />
                  Security Policy
                </a>
              </div>
              
              <div className="text-center">
                <p className="text-gray-600 dark:text-gray-400">
                  © 2025 AVEENIX. All rights reserved.
                </p>
              </div>
              
              <div className="flex space-x-6 mt-4 md:mt-0">
                <a href="#" className="text-gray-600 dark:text-gray-400 hover-theme-color transition-colors flex items-center">
                  <Store className="w-4 h-4 mr-1" />
                  Seller Policy
                </a>
                <a href="#" className="text-gray-600 dark:text-gray-400 hover-theme-color transition-colors flex items-center">
                  <Map className="w-4 h-4 mr-1" />
                  Site Map
                </a>
                <a href="#" className="text-gray-600 dark:text-gray-400 hover-theme-color transition-colors flex items-center">
                  <ScrollText className="w-4 h-4 mr-1" />
                  Terms of Service
                </a>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg">
            <h2 className="text-xl font-semibold text-blue-900 dark:text-blue-300 mb-4">
              Test Instructions
            </h2>
            <ul className="space-y-2 text-blue-800 dark:text-blue-300">
              <li>1. Try hovering over the links in each section</li>
              <li>2. Switch between light and dark mode</li>
              <li>3. Change color themes using the theme picker</li>
              <li>4. Compare which method works better in both modes</li>
              <li>5. The "New Method" should respond to theme changes</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}