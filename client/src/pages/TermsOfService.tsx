import { useState } from 'react';
import { 
  Scale, 
  Shield, 
  FileText, 
  User, 
  CreditCard,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Clock,
  Mail,
  Phone
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

export default function TermsOfService() {
  const [activeTab, setActiveTab] = useState('terms');

  const tabs = [
    { id: 'terms', label: 'Terms of Service', icon: Scale },
    { id: 'account', label: 'Account Terms', icon: User },
    { id: 'payment', label: 'Payment Terms', icon: CreditCard },
    { id: 'usage', label: 'Usage Policy', icon: FileText },
    { id: 'liability', label: 'Liability', icon: Shield }
  ];

  const lastUpdated = "January 1, 2024";

  return (
    <MainEcommerceLayout 
      subtitle="Legal Policy"
      showSearch={false}
      showEcommerceActions={false}
      showProductCategories={false}
    >
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-yellow-400 to-orange-500 py-20">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
              <Scale className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Terms of Service
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Please read these terms carefully before using our services
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100">
                <Mail className="w-5 h-5 mr-2" />
                Contact Legal Team
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900">
                <Phone className="w-5 h-5 mr-2" />
                Call Support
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
                          ? 'border-yellow-400 text-yellow-600 dark:text-yellow-400'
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

            {activeTab === 'terms' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Scale className="w-5 h-5 mr-2 text-yellow-500" />
                      Terms of Service
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">1. Acceptance of Terms</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        By accessing and using AVEENIX services, you accept and agree to be bound by the terms and provision of this agreement.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">2. Description of Service</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        AVEENIX provides a comprehensive e-commerce platform and business solutions including but not limited to online marketplace, digital services, and business applications.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">3. User Responsibilities</h3>
                      <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Provide accurate and complete information
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Maintain account security and confidentiality
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Comply with all applicable laws and regulations
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Respect intellectual property rights
                        </li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">4. Prohibited Activities</h3>
                      <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                        <li className="flex items-start">
                          <AlertTriangle className="w-4 h-4 mr-2 text-red-500 mt-0.5" />
                          Fraudulent or deceptive practices
                        </li>
                        <li className="flex items-start">
                          <AlertTriangle className="w-4 h-4 mr-2 text-red-500 mt-0.5" />
                          Violation of intellectual property rights
                        </li>
                        <li className="flex items-start">
                          <AlertTriangle className="w-4 h-4 mr-2 text-red-500 mt-0.5" />
                          Harmful or malicious activities
                        </li>
                        <li className="flex items-start">
                          <AlertTriangle className="w-4 h-4 mr-2 text-red-500 mt-0.5" />
                          Spam or unauthorized marketing
                        </li>
                      </ul>
                    </section>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'account' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <User className="w-5 h-5 mr-2 text-blue-500" />
                      Account Terms
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Account Creation</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        To access certain features, you must create an account with accurate, complete, and current information.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Account Security</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        You are responsible for maintaining the confidentiality of your account credentials and all activities under your account.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Account Suspension</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        We reserve the right to suspend or terminate accounts that violate our terms of service or engage in prohibited activities.
                      </p>
                    </section>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'payment' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <CreditCard className="w-5 h-5 mr-2 text-green-500" />
                      Payment Terms
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Payment Processing</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        All payments are processed securely through our trusted payment partners including Stripe and PayPal.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Pricing and Fees</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Prices are subject to change without notice. All fees are non-refundable unless otherwise stated.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Billing and Invoicing</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Invoices are generated automatically and sent to your registered email address. Payment is due within 30 days.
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
                      <FileText className="w-5 h-5 mr-2 text-purple-500" />
                      Usage Policy
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Acceptable Use</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Use our services only for lawful purposes and in accordance with these terms and applicable laws.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Content Guidelines</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        All content must be appropriate, accurate, and comply with our community standards.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Resource Limits</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Usage is subject to reasonable limits to ensure fair access for all users.
                      </p>
                    </section>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'liability' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Shield className="w-5 h-5 mr-2 text-red-500" />
                      Liability and Disclaimers
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Limitation of Liability</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        AVEENIX shall not be liable for any indirect, incidental, special, consequential, or punitive damages.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Service Availability</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        We strive for 99.9% uptime but cannot guarantee uninterrupted service availability.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Indemnification</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Users agree to indemnify and hold harmless AVEENIX from any claims arising from their use of our services.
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
                  Legal Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2">Legal Department</h4>
                    <p className="text-gray-600 dark:text-gray-300 mb-2">
                      <Mail className="w-4 h-4 inline mr-2" />
                      legal@aveenix.com
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      <Phone className="w-4 h-4 inline mr-2" />
                      +1 (555) 123-4567
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Business Address</h4>
                    <p className="text-gray-600 dark:text-gray-300">
                      AVEENIX Legal Department<br />
                      123 Business Ave<br />
                      New York, NY 10001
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