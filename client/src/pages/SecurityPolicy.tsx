import { useState } from 'react';
import { 
  Shield, 
  Lock, 
  Database,
  AlertTriangle,
  FileText,
  CheckCircle,
  Clock,
  Mail,
  Phone,
  Globe,
  Key,
  Server,
  Eye,
  UserCheck
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

export default function SecurityPolicy() {
  const [activeTab, setActiveTab] = useState('security');

  const tabs = [
    { id: 'security', label: 'Security Framework', icon: Shield },
    { id: 'data', label: 'Data Protection', icon: Database },
    { id: 'access', label: 'Access Control', icon: Lock },
    { id: 'incident', label: 'Incident Response', icon: AlertTriangle },
    { id: 'compliance', label: 'Compliance', icon: FileText }
  ];

  const lastUpdated = "January 1, 2024";

  // Sub-navigation component
  const securityNavigation = (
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

  const securityMethods = [
    {
      icon: Shield,
      title: "SSL Encryption",
      description: "256-bit Secure Socket Layer protection for all data transmission",
      info: "Industry-standard encryption",
      action: "View Certificate"
    },
    {
      icon: Lock,
      title: "Two-Factor Authentication",
      description: "Multi-layer security with SMS and app-based verification",
      info: "Enhanced account protection",
      action: "Enable 2FA"
    },
    {
      icon: Database,
      title: "Data Encryption",
      description: "End-to-end encryption for all stored personal information",
      info: "AES-256 encryption",
      action: "Learn More"
    },
    {
      icon: Eye,
      title: "Security Monitoring",
      description: "24/7 automated threat detection and response systems",
      info: "Real-time protection",
      action: "View Status"
    }
  ];

  const complianceStandards = [
    {
      standard: "SOC 2 Type II",
      description: "Service Organization Control 2 certification for security, availability, and confidentiality",
      status: "Certified"
    },
    {
      standard: "ISO 27001",
      description: "International standard for information security management systems",
      status: "Certified"
    },
    {
      standard: "PCI DSS",
      description: "Payment Card Industry Data Security Standard compliance",
      status: "Compliant"
    },
    {
      standard: "GDPR",
      description: "General Data Protection Regulation compliance for EU users",
      status: "Compliant"
    }
  ];

  return (
    <MainEcommerceLayout 
      subtitle="Security Policy"
      showSearch={false}
      showEcommerceActions={false}
      showProductCategories={false}
      customSubNavContent={securityNavigation}
    >
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 8%, transparent)' }}></div>
        <div className="absolute inset-0 bg-gradient-to-r" style={{ background: `linear-gradient(to right, color-mix(in srgb, var(--primary-color) 5%, transparent), color-mix(in srgb, var(--primary-color) 10%, transparent))` }}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="p-3 rounded-full backdrop-blur-sm border" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 15%, rgba(255, 255, 255, 0.1))', borderColor: 'color-mix(in srgb, var(--primary-color) 30%, rgba(255, 255, 255, 0.3))' }}>
                <Shield className="w-8 h-8" style={{ color: 'var(--primary-color)' }} />
              </div>
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Security & Privacy Protection
            </h1>
            <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
              Your security is our top priority. Learn about our comprehensive security measures and data protection policies.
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

          {activeTab === 'security' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                    Security Framework Overview
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Multi-Layer Security</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Our comprehensive security framework employs multiple layers of protection to safeguard your data and ensure secure transactions across all our services.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Security Measures</h3>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        256-bit SSL encryption for all data transmission
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        Advanced firewall protection and intrusion detection
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        Regular security audits and penetration testing
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        24/7 security monitoring and incident response
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Continuous Protection</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Our security systems are continuously updated to protect against emerging threats and maintain the highest standards of data protection.
                    </p>
                  </section>
                </CardContent>
              </Card>

              {/* Security Methods */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Lock className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                    Security Technologies
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {securityMethods.map((method, index) => {
                      const Icon = method.icon;
                      return (
                        <div key={index} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow">
                          <div className="flex items-start space-x-3">
                            <div className="p-2 rounded-lg" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)' }}>
                              <Icon className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold mb-1">{method.title}</h4>
                              <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{method.description}</p>
                              <div className="text-sm font-medium mb-3" style={{ color: 'var(--primary-color)' }}>{method.info}</div>
                              <Button size="sm" className="text-white" style={{ backgroundColor: 'var(--primary-color)' }}>
                                {method.action}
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
                    Security Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-2">Security Team</h4>
                      <p className="text-gray-600 dark:text-gray-300 mb-2">
                        <Mail className="w-4 h-4 inline mr-2" style={{ color: 'var(--primary-color)' }} />
                        security@aveenix.com
                      </p>
                      <p className="text-gray-600 dark:text-gray-300">
                        <Phone className="w-4 h-4 inline mr-2" style={{ color: 'var(--primary-color)' }} />
                        +1 (555) 234-5678
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Emergency Response</h4>
                      <p className="text-gray-600 dark:text-gray-300 mb-2">
                        <Globe className="w-4 h-4 inline mr-2" style={{ color: 'var(--primary-color)' }} />
                        24/7 Security Hotline
                      </p>
                      <p className="text-gray-600 dark:text-gray-300">
                        <Mail className="w-4 h-4 inline mr-2" style={{ color: 'var(--primary-color)' }} />
                        incident@aveenix.com
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'data' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Database className="w-5 h-5 mr-2 text-red-500" />
                    Data Protection Standards
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Data Encryption</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      All personal data is encrypted using industry-standard AES-256 encryption both in transit and at rest. This ensures your information remains secure at all times.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Data Storage</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Your data is stored in secure, geographically distributed data centers with redundant backup systems and strict access controls.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Data Retention</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We retain personal data only for as long as necessary to provide our services or as required by law. Data is securely deleted when no longer needed.
                    </p>
                  </section>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'access' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Lock className="w-5 h-5 mr-2 text-red-500" />
                    Access Control Systems
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Multi-Factor Authentication</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      All user accounts are protected by multi-factor authentication options including SMS verification, authenticator apps, and biometric authentication.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Role-Based Access</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Internal access to systems is managed through role-based permissions, ensuring employees only have access to data necessary for their job functions.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Session Management</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      User sessions are securely managed with automatic timeouts, secure session tokens, and protection against session hijacking attacks.
                    </p>
                  </section>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'incident' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <AlertTriangle className="w-5 h-5 mr-2 text-red-500" />
                    Incident Response Procedures
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">24/7 Monitoring</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Our security operations center monitors all systems 24/7 for potential threats, unusual activity, and security incidents.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Rapid Response</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      When security incidents are detected, our response team is immediately notified and follows established procedures to contain and resolve the issue.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">User Notification</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      In the event of a security breach affecting user data, we will notify affected users promptly and provide guidance on protective actions.
                    </p>
                  </section>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'compliance' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-red-500" />
                    Compliance & Certifications
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Industry Standards</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We maintain compliance with leading industry security standards and undergo regular third-party audits to ensure adherence.
                    </p>
                  </section>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {complianceStandards.map((standard, index) => (
                      <div key={index} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">{standard.standard}</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{standard.description}</p>
                          </div>
                          <div className="flex items-center">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-1" />
                            <span className="text-sm font-medium text-green-600 dark:text-green-400">{standard.status}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </MainEcommerceLayout>
  );
}