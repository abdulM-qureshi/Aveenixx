import { useState } from 'react';
import { 
  Scale, 
  Shield, 
  FileText, 
  User, 
  CreditCard,
  AlertTriangle,
  CheckCircle,
  Clock,
  Mail,
  Phone,
  Gavel,
  Building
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

  // Sub-navigation component
  const termsNavigation = (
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

  const termsSections = [
    {
      icon: Scale,
      title: "Acceptance of Terms",
      description: "By using our services, you agree to be bound by these terms and conditions",
      info: "Effective immediately",
      action: "Read More"
    },
    {
      icon: User,
      title: "User Responsibilities",
      description: "Your obligations and responsibilities when using our platform",
      info: "All users",
      action: "View Details"
    },
    {
      icon: Shield,
      title: "Service Limitations",
      description: "Understanding the limitations and restrictions of our services",
      info: "Important notice",
      action: "Learn More"
    },
    {
      icon: Gavel,
      title: "Dispute Resolution",
      description: "How we handle disputes and legal matters between parties",
      info: "Legal process",
      action: "View Process"
    }
  ];

  const accountRequirements = [
    {
      requirement: "Valid Email Address",
      description: "Required for account creation and communication",
      status: "Required"
    },
    {
      requirement: "Age Verification",
      description: "Must be 18 years or older to create an account",
      status: "Required"
    },
    {
      requirement: "Accurate Information",
      description: "All account information must be truthful and up-to-date",
      status: "Required"
    },
    {
      requirement: "Security Compliance",
      description: "Must follow our security guidelines and password requirements",
      status: "Required"
    }
  ];

  return (
    <MainEcommerceLayout 
      subtitle="Terms of Service"
      showSearch={false}
      showEcommerceActions={false}
      showProductCategories={false}
      customSubNavContent={termsNavigation}
    >
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 8%, transparent)' }}></div>
        <div className="absolute inset-0 bg-gradient-to-r" style={{ background: `linear-gradient(to right, color-mix(in srgb, var(--primary-color) 5%, transparent), color-mix(in srgb, var(--primary-color) 10%, transparent))` }}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="p-3 rounded-full backdrop-blur-sm border" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 15%, rgba(255, 255, 255, 0.1))', borderColor: 'color-mix(in srgb, var(--primary-color) 30%, rgba(255, 255, 255, 0.3))' }}>
                <Scale className="w-8 h-8" style={{ color: 'var(--primary-color)' }} />
              </div>
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Terms of Service & Legal Policy
            </h1>
            <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
              Please read these terms carefully before using our services. These terms govern your use of our platform and services.
            </p>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-24 h-24 rounded-full -translate-x-12 -translate-y-12 animate-pulse" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 5%, transparent)' }}></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 rounded-full translate-x-16 translate-y-16 animate-pulse delay-1000" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 5%, transparent)' }}></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 rounded-full animate-bounce delay-500" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)' }}></div>
        <div className="absolute top-1/3 right-1/3 w-8 h-8 rounded-full animate-ping delay-700" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)' }}></div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-16">
        <div className="space-y-6">
          {/* Last Updated */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-5">
            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
              <Clock className="w-4 h-4 mr-2" style={{ color: 'var(--primary-color)' }} />
              Last updated: {lastUpdated}
            </div>
          </div>

          {activeTab === 'terms' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Scale className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                    Terms of Service Agreement
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Agreement Overview</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      These Terms of Service constitute a legally binding agreement between you and AVEENIX. By accessing or using our services, you agree to be bound by these terms and all applicable laws and regulations.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Service Description</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      AVEENIX provides a comprehensive e-commerce and business platform offering various services including marketplace functionality, business applications, and related services.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Acceptance of Terms</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      By using our services, you acknowledge that you have read, understood, and agree to be bound by these terms. If you do not agree to these terms, please do not use our services.
                    </p>
                  </section>
                </CardContent>
              </Card>

              {/* Terms Sections */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                    Key Terms & Conditions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {termsSections.map((section, index) => {
                      const Icon = section.icon;
                      return (
                        <div key={index} className="p-4 border rounded-lg hover:shadow-md transition-shadow" style={{ borderColor: 'color-mix(in srgb, var(--primary-color) 20%, #e5e7eb)' }}>
                          <div className="flex items-start space-x-3">
                            <div className="p-2 rounded-lg" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, #f9fafb)' }}>
                              <Icon className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold mb-1">{section.title}</h4>
                              <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{section.description}</p>
                              <div className="text-sm font-medium mb-3" style={{ color: 'var(--primary-color)' }}>{section.info}</div>
                              <Button size="sm" className="text-white hover:opacity-90" style={{ backgroundColor: 'var(--primary-color)' }}>
                                {section.action}
                              </Button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Mail className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                    Legal Team Contact
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-2">Legal Department</h4>
                      <p className="text-gray-600 dark:text-gray-300 mb-2">
                        <Mail className="w-4 h-4 inline mr-2" style={{ color: 'var(--primary-color)' }} />
                        legal@aveenix.com
                      </p>
                      <p className="text-gray-600 dark:text-gray-300">
                        <Phone className="w-4 h-4 inline mr-2" style={{ color: 'var(--primary-color)' }} />
                        +1 (555) 123-4567
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Business Address</h4>
                      <p className="text-gray-600 dark:text-gray-300 mb-2">
                        <Building className="w-4 h-4 inline mr-2" style={{ color: 'var(--primary-color)' }} />
                        123 Business Street, Suite 100
                      </p>
                      <p className="text-gray-600 dark:text-gray-300">
                        San Francisco, CA 94105
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'account' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                    Account Terms & Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Account Creation</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      To use our services, you must create an account with accurate and complete information. You are responsible for maintaining the confidentiality of your account credentials.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Account Requirements</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {accountRequirements.map((req, index) => (
                        <div key={index} className="p-4 border rounded-lg" style={{ borderColor: 'color-mix(in srgb, var(--primary-color) 20%, #e5e7eb)' }}>
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h4 className="font-semibold mb-1">{req.requirement}</h4>
                              <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{req.description}</p>
                            </div>
                            <div className="flex items-center">
                              <span className="text-sm font-medium" style={{ color: 'var(--primary-color)' }}>{req.status}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Account Security</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      You are responsible for maintaining the security of your account and for all activities that occur under your account. Notify us immediately of any unauthorized use.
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
                    <CreditCard className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                    Payment Terms & Conditions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Payment Processing</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      All payments are processed securely through our payment partners. We accept major credit cards, PayPal, and other payment methods as indicated at checkout.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Pricing & Fees</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Prices are subject to change without notice. All fees are non-refundable unless otherwise stated in our refund policy. You are responsible for all applicable taxes.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Billing & Refunds</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Billing occurs at the time of purchase or as specified in your subscription agreement. Refunds are handled according to our returns policy.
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
                    <FileText className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                    Usage Policy & Guidelines
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Acceptable Use</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      You may use our services only for lawful purposes and in accordance with these terms. You may not use our services in any way that violates applicable laws or regulations.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Prohibited Activities</h3>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        Using the service for illegal activities or fraud
                      </li>
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        Attempting to gain unauthorized access to our systems
                      </li>
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        Uploading malicious software or harmful content
                      </li>
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        Violating intellectual property rights
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Content Guidelines</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      All content you upload or share must comply with our content guidelines and applicable laws. We reserve the right to remove content that violates these terms.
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
                    <Shield className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                    Liability & Disclaimers
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Service Disclaimer</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Our services are provided "as is" without warranties of any kind. We do not guarantee that our services will be uninterrupted, error-free, or secure.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Limitation of Liability</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      In no event shall AVEENIX be liable for any indirect, incidental, special, consequential, or punitive damages arising out of your use of our services.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Indemnification</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      You agree to indemnify and hold harmless AVEENIX from any claims, damages, or expenses arising from your use of our services or violation of these terms.
                    </p>
                  </section>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </MainEcommerceLayout>
  );
}