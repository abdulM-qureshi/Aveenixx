import { ReactNode } from "react";
import Layout from "./Layout";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BusinessLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  showSubNavbar?: boolean;
  sidebar?: ReactNode;
  actions?: ReactNode;
}

export default function BusinessLayout({ 
  children, 
  title, 
  subtitle, 
  breadcrumbs = [],
  showSubNavbar = false,
  sidebar,
  actions
}: BusinessLayoutProps) {
  return (
    <Layout showSubNavbar={showSubNavbar}>
      <div className="mx-auto px-4" style={{ maxWidth: '1500px' }}>
        {/* Breadcrumbs */}
        {breadcrumbs.length > 0 && (
          <nav className="flex items-center space-x-2 py-4 text-sm text-gray-600 dark:text-gray-400">
            <Home className="w-4 h-4" />
            <ChevronRight className="w-4 h-4" />
            {breadcrumbs.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                {item.href ? (
                  <a href={item.href} className="hover:text-[var(--hover-color)] transition-colors">
                    {item.label}
                  </a>
                ) : (
                  <span className="text-gray-900 dark:text-white font-medium">
                    {item.label}
                  </span>
                )}
                {index < breadcrumbs.length - 1 && <ChevronRight className="w-4 h-4" />}
              </div>
            ))}
          </nav>
        )}

        {/* Page Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center py-6 border-b border-gray-200 dark:border-gray-700 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {title}
            </h1>
            {subtitle && (
              <p className="text-gray-600 dark:text-gray-400">
                {subtitle}
              </p>
            )}
          </div>
          {actions && (
            <div className="mt-4 md:mt-0">
              {actions}
            </div>
          )}
        </div>

        {/* Main Content Area */}
        <div className={`${sidebar ? 'grid grid-cols-1 lg:grid-cols-4 gap-6' : ''}`}>
          {/* Sidebar */}
          {sidebar && (
            <div className="lg:col-span-1">
              <div className="sticky top-32">
                {sidebar}
              </div>
            </div>
          )}

          {/* Main Content */}
          <div className={sidebar ? 'lg:col-span-3' : 'w-full'}>
            {children}
          </div>
        </div>
      </div>
    </Layout>
  );
}