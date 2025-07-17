import { useState } from 'react';
import { 
  Shield, 
  Eye, 
  Lock, 
  Database, 
  Share2,
  Settings,
  CheckCircle,
  Clock,
  Mail,
  Phone,
  Globe
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

export default function PrivacyPolicy() {
  const [activeTab, setActiveTab] = useState('privacy');

  const tabs = [
    { id: 'privacy', label: 'Privacy Policy', icon: Shield },
    { id: 'collection', label: 'Data Collection', icon: Database },
    { id: 'usage', label: 'Data Usage', icon: Eye },
    { id: 'sharing', label: 'Data Sharing', icon: Share2 },
    { id: 'rights', label: 'Your Rights', icon: Settings }
  ];

  const lastUpdated = "January 1, 2024";

  // Sub-navigation component
  const privacyNavigation = (
    <>
      {tabs.map((tab) => {
        const IconComponent = tab.icon;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center space-x-2 py-2 px-4 text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
              activeTab === tab.id
                ? 'text-white'
                : 'text-black hover:text-white'
            }`}
          >
            <IconComponent className="w-4 h-4" />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </>
  );

  return (
    <MainEcommerceLayout 
      subtitle="Privacy Policy"
      showSearch={false}
      showEcommerceActions={false}
      showProductCategories={false}
      customSubNavContent={privacyNavigation}
    >
      {/* Hero Section */}
      <div className="relative bg-gray-50 dark:bg-gray-800 overflow-hidden">
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(135deg, color-mix(in srgb, var(--primary-color) 15%, transparent) 0%, color-mix(in srgb, var(--primary-color) 8%, transparent) 50%, color-mix(in srgb, var(--primary-color) 12%, transparent) 100%)'
        }}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="p-3 rounded-full backdrop-blur-sm border" style={{
                backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, white)',
                borderColor: 'color-mix(in srgb, var(--primary-color) 20%, #d1d5db)'
              }}>
                <Shield className="w-8 h-8" style={{ color: 'var(--primary-color)' }} />
              </div>
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
              Privacy Policy
            </h1>
            <p className="text-base md:text-lg text-gray-700 max-w-2xl mx-auto">
              Your privacy is important to us. Learn how we collect, use, and protect your data.
            </p>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-24 h-24 bg-white/20 rounded-full -translate-x-12 -translate-y-12 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/20 rounded-full translate-x-16 translate-y-16 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/25 rounded-full animate-bounce delay-500"></div>
        <div className="absolute top-1/3 right-1/3 w-8 h-8 bg-white/25 rounded-full animate-ping delay-700"></div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-16">
        <div className="space-y-6">
          {/* Last Updated */}
          <div className="border-b pb-4" style={{ borderColor: 'color-mix(in srgb, var(--primary-color) 20%, #e5e7eb)' }}>
            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
              <Clock className="w-4 h-4 mr-2" style={{ color: 'var(--primary-color)' }} />
              Last updated: {lastUpdated}
            </div>
          </div>

          {activeTab === 'privacy' && (
            <div className="space-y-8">
              <div className="border-b pb-6" style={{ borderColor: 'color-mix(in srgb, var(--primary-color) 20%, #e5e7eb)' }}>
                <div className="flex items-center mb-4">
                  <Shield className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Privacy Policy Overview</h2>
                </div>
                <div className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Our Commitment to Privacy</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      At AVEENIX, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our services.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Information We Collect</h3>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        Personal identification information (name, email, phone number)
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        Usage data and analytics information
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        Device information and IP addresses
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        Cookies and tracking technologies
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">How We Use Your Information</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We use the information we collect to provide, maintain, and improve our services, process transactions, communicate with you, and ensure the security of our platform.
                    </p>
                  </section>
                </div>
              </div>

              {/* Contact Information */}
              <div className="border-b pb-6" style={{ borderColor: 'color-mix(in srgb, var(--primary-color) 20%, #e5e7eb)' }}>
                <div className="flex items-center mb-4">
                  <Mail className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Privacy Contact Information</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">Privacy Officer</h4>
                    <p className="text-gray-600 dark:text-gray-300 mb-2">
                      <Mail className="w-4 h-4 inline mr-2" style={{ color: 'var(--primary-color)' }} />
                      privacy@aveenix.com
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      <Phone className="w-4 h-4 inline mr-2" style={{ color: 'var(--primary-color)' }} />
                      +1 (555) 123-4567
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">International Privacy</h4>
                    <p className="text-gray-600 dark:text-gray-300 mb-2">
                      <Globe className="w-4 h-4 inline mr-2" style={{ color: 'var(--primary-color)' }} />
                      GDPR Compliance Officer
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      <Mail className="w-4 h-4 inline mr-2" style={{ color: 'var(--primary-color)' }} />
                      gdpr@aveenix.com
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'collection' && (
            <div className="space-y-8">
              <div className="border-b pb-6" style={{ borderColor: 'color-mix(in srgb, var(--primary-color) 20%, #e5e7eb)' }}>
                <div className="flex items-center mb-4">
                  <Database className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Data Collection Methods</h2>
                </div>
                <div className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Information You Provide</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We collect information you directly provide to us, such as when you create an account, make a purchase, or contact customer support.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Automatically Collected Information</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We automatically collect certain information when you use our services, including usage patterns, device information, and location data.
                    </p>
                  </section>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'usage' && (
            <div className="space-y-8">
              <div className="border-b pb-6" style={{ borderColor: 'color-mix(in srgb, var(--primary-color) 20%, #e5e7eb)' }}>
                <div className="flex items-center mb-4">
                  <Eye className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">How We Use Your Data</h2>
                </div>
                <div className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Service Provision</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We use your information to provide, maintain, and improve our services, process transactions, and provide customer support.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Communication</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We may use your information to send you important updates, promotional materials, and respond to your inquiries.
                    </p>
                  </section>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'sharing' && (
            <div className="space-y-8">
              <div className="border-b pb-6" style={{ borderColor: 'color-mix(in srgb, var(--primary-color) 20%, #e5e7eb)' }}>
                <div className="flex items-center mb-4">
                  <Share2 className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Data Sharing Practices</h2>
                </div>
                <div className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Third-Party Service Providers</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We may share your information with trusted third-party service providers who help us operate our business and provide services to you.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Legal Requirements</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We may disclose your information when required by law or to protect our rights, property, or safety.
                    </p>
                  </section>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'rights' && (
            <div className="space-y-8">
              <div className="border-b pb-6" style={{ borderColor: 'color-mix(in srgb, var(--primary-color) 20%, #e5e7eb)' }}>
                <div className="flex items-center mb-4">
                  <Settings className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Your Privacy Rights</h2>
                </div>
                <div className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Access and Control</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      You have the right to access, update, or delete your personal information. You can also control how we use your data for marketing purposes.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Data Portability</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      You have the right to request a copy of your data in a portable format and transfer it to another service provider.
                    </p>
                  </section>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </MainEcommerceLayout>
  );
}