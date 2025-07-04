import { ReactNode } from "react";
import Layout from "./Layout";

interface PageLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  showSubNavbar?: boolean;
  containerClass?: string;
  contentClass?: string;
}

export default function PageLayout({ 
  children, 
  title, 
  subtitle, 
  showSubNavbar = true,
  containerClass = "",
  contentClass = ""
}: PageLayoutProps) {
  return (
    <Layout showSubNavbar={showSubNavbar}>
      <div className={`mx-auto px-4 ${containerClass}`} style={{ maxWidth: '1500px' }}>
        {/* Page Header */}
        {(title || subtitle) && (
          <div className="py-6 border-b border-gray-200 dark:border-gray-700 mb-6">
            {title && (
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="text-gray-600 dark:text-gray-400">
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* Page Content */}
        <div className={contentClass}>
          {children}
        </div>
      </div>
    </Layout>
  );
}