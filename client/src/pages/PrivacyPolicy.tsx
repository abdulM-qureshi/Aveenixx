import { useState } from 'react';
import { 
  Shield, 
  Eye, 
  Lock, 
  Database, 
  Share2,
  Settings,
  AlertTriangle,
  CheckCircle,
  Clock,
  Mail,
  Phone,
  Globe
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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

  return (
    <MainEcommerceLayout 
      subtitle="Privacy Policy"
      showSearch={false}
      showEcommerceActions={false}
      showProductCategories={false}
    >
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-blue-500 to-purple-600 py-20">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Your privacy is important to us. Learn how we collect, use, and protect your data.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100">
                <Mail className="w-5 h-5 mr-2" />
                Contact Privacy Team
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900">
                <Settings className="w-5 h-5 mr-2" />
                Privacy Settings
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24">
          {/* Tab Navigation */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm mb-6">
            <div className="border-b border-gray-200 dark:border-gray-700">
              <div className="flex overflow-x-auto scrollbar-hide">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center px-6 py-4 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
                        activeTab === tab.id
                          ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                          : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
                      }`}
                    >
                      <Icon className="w-5 h-5 mr-2" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Content Sections */}
          <div className="space-y-6">
            {/* Last Updated */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-5">
              <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                <Clock className="w-4 h-4 mr-2" />
                Last updated: {lastUpdated}
              </div>
            </div>

            {activeTab === 'privacy' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Shield className="w-5 h-5 mr-2 text-blue-500" />
                      Privacy Policy Overview
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Our Commitment to Privacy</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        At AVEENIX, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our services.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Information We Collect</h3>
                      <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Personal information you provide (name, email, phone number)
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Usage data and analytics
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Device and browser information
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Location data (with your consent)
                        </li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">How We Use Your Information</h3>
                      <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                          To provide and improve our services
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                          To personalize your experience
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                          To communicate with you about our services
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                          To comply with legal obligations
                        </li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Data Protection Measures</h3>
                      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                        <p className="text-blue-800 dark:text-blue-200">
                          We implement industry-standard security measures including encryption, secure servers, and regular security audits to protect your personal information.
                        </p>
                      </div>
                    </section>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'collection' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Database className="w-5 h-5 mr-2 text-green-500" />
                      Data Collection
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Personal Information</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        We collect personal information you voluntarily provide when creating an account, making purchases, or contacting us.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Automatically Collected Information</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        We automatically collect certain information about your device and how you interact with our services, including IP address, browser type, and usage patterns.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Cookies and Tracking</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        We use cookies and similar tracking technologies to enhance your experience and analyze site usage. You can control cookie preferences through your browser settings.
                      </p>
                    </section>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'usage' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Eye className="w-5 h-5 mr-2 text-purple-500" />
                      Data Usage
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Service Provision</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        We use your data to provide, maintain, and improve our services, including processing transactions and providing customer support.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Personalization</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Your data helps us personalize your experience, recommend relevant products, and customize content to your preferences.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Analytics and Improvements</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        We analyze usage patterns to understand how our services are used and to make improvements to functionality and user experience.
                      </p>
                    </section>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'sharing' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Share2 className="w-5 h-5 mr-2 text-orange-500" />
                      Data Sharing
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Service Providers</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        We may share your data with trusted third-party service providers who assist in delivering our services, such as payment processors and hosting providers.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Legal Requirements</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        We may disclose your information if required by law, court order, or governmental request, or to protect our rights and safety.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Business Transfers</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        In the event of a merger, acquisition, or sale of assets, your personal information may be transferred to the new entity.
                      </p>
                    </section>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'rights' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Settings className="w-5 h-5 mr-2 text-red-500" />
                      Your Privacy Rights
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Access and Portability</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        You have the right to access your personal data and request a copy of your information in a portable format.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Correction and Deletion</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        You can request corrections to inaccurate information or deletion of your personal data, subject to legal requirements.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Marketing Preferences</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        You can opt out of marketing communications at any time by clicking unsubscribe links or updating your preferences.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Data Processing Objection</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        You have the right to object to certain types of data processing, including direct marketing and automated decision-making.
                      </p>
                    </section>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Mail className="w-5 h-5 mr-2 text-blue-500" />
                  Privacy Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2">Privacy Officer</h4>
                    <p className="text-gray-600 dark:text-gray-300 mb-2">
                      <Mail className="w-4 h-4 inline mr-2" />
                      privacy@aveenix.com
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      <Phone className="w-4 h-4 inline mr-2" />
                      +1 (555) 123-4567
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">International Privacy</h4>
                    <p className="text-gray-600 dark:text-gray-300 mb-2">
                      <Globe className="w-4 h-4 inline mr-2" />
                      GDPR Compliance Officer
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      <Mail className="w-4 h-4 inline mr-2" />
                      gdpr@aveenix.com
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}