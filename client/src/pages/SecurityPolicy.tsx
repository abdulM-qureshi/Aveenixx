import { useState } from 'react';
import { 
  Shield, 
  Lock, 
  Key, 
  AlertTriangle, 
  CheckCircle,
  Eye,
  Server,
  UserCheck,
  Clock,
  Mail,
  Phone,
  Bell,
  FileText
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

export default function SecurityPolicy() {
  const [activeTab, setActiveTab] = useState('security');

  const tabs = [
    { id: 'security', label: 'Security Policy', icon: Shield },
    { id: 'data', label: 'Data Security', icon: Lock },
    { id: 'access', label: 'Access Control', icon: Key },
    { id: 'incident', label: 'Incident Response', icon: AlertTriangle },
    { id: 'compliance', label: 'Compliance', icon: FileText }
  ];

  const lastUpdated = "January 1, 2024";

  return (
    <MainEcommerceLayout 
      subtitle="Security Policy"
      showSearch={false}
      showEcommerceActions={false}
      showProductCategories={false}
    >
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-red-500 to-pink-600 py-20">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Security Policy
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Protecting your data and ensuring platform security is our top priority.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100">
                <Bell className="w-5 h-5 mr-2" />
                Report Security Issue
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900">
                <Eye className="w-5 h-5 mr-2" />
                Security Status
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
                          ? 'border-red-500 text-red-600 dark:text-red-400'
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

            {activeTab === 'security' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Shield className="w-5 h-5 mr-2 text-red-500" />
                      Security Policy Overview
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Our Security Commitment</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        AVEENIX is committed to maintaining the highest standards of security to protect our users' data and ensure the integrity of our platform. This policy outlines our security practices and procedures.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Security Principles</h3>
                      <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Confidentiality: Protecting sensitive information from unauthorized access
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Integrity: Ensuring data accuracy and preventing unauthorized modifications
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Availability: Maintaining system uptime and accessibility
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Accountability: Maintaining audit trails and monitoring systems
                        </li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Security Framework</h3>
                      <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                          ISO 27001 security management standards
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                          SOC 2 Type II compliance
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                          PCI DSS compliance for payment processing
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                          GDPR compliance for data protection
                        </li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Security Measures</h3>
                      <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
                        <p className="text-red-800 dark:text-red-200">
                          We implement multiple layers of security including encryption, firewalls, intrusion detection, regular security audits, and employee security training.
                        </p>
                      </div>
                    </section>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'data' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Lock className="w-5 h-5 mr-2 text-blue-500" />
                      Data Security
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Encryption</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        All data is encrypted in transit using TLS 1.3 and at rest using AES-256 encryption. Database encryption keys are managed through secure key management systems.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Data Classification</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        We classify data based on sensitivity levels (Public, Internal, Confidential, Restricted) and apply appropriate security controls for each classification.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Data Backup and Recovery</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Regular automated backups are performed and stored in geographically distributed, secure locations. Recovery procedures are tested regularly.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Data Retention</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Data is retained according to legal requirements and business needs, with secure deletion procedures when retention periods expire.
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
                      <Key className="w-5 h-5 mr-2 text-green-500" />
                      Access Control
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Multi-Factor Authentication</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        All user accounts and administrative access require multi-factor authentication (MFA) for enhanced security.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Role-Based Access Control</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Access permissions are granted based on job roles and responsibilities, following the principle of least privilege.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Access Monitoring</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        All access attempts are logged and monitored in real-time, with automated alerts for suspicious activities.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Regular Access Reviews</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Access rights are reviewed quarterly to ensure they remain appropriate and necessary for current job functions.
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
                      <AlertTriangle className="w-5 h-5 mr-2 text-orange-500" />
                      Incident Response
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Incident Response Team</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Our dedicated incident response team is available 24/7 to address security incidents and minimize potential impact.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Response Procedures</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        We follow established incident response procedures including identification, containment, eradication, recovery, and lessons learned.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Communication</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Users are notified of security incidents that may affect their data in accordance with legal requirements and best practices.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Vulnerability Management</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Regular vulnerability assessments and penetration testing are conducted to identify and address potential security weaknesses.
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
                      <FileText className="w-5 h-5 mr-2 text-purple-500" />
                      Compliance and Certifications
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Regulatory Compliance</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        We comply with relevant regulations including GDPR, CCPA, HIPAA (where applicable), and other data protection laws.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Industry Standards</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Our security practices align with industry standards such as ISO 27001, NIST Cybersecurity Framework, and OWASP guidelines.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Third-Party Audits</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Regular third-party security audits and penetration tests are conducted to validate our security controls and identify improvements.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Continuous Improvement</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        We continuously monitor security trends and update our policies and procedures to address emerging threats and requirements.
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
                  Security Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2">Security Team</h4>
                    <p className="text-gray-600 dark:text-gray-300 mb-2">
                      <Mail className="w-4 h-4 inline mr-2" />
                      security@aveenix.com
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      <Phone className="w-4 h-4 inline mr-2" />
                      +1 (555) 123-4567
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Emergency Security Line</h4>
                    <p className="text-gray-600 dark:text-gray-300 mb-2">
                      <AlertTriangle className="w-4 h-4 inline mr-2" />
                      24/7 Security Hotline
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      <Phone className="w-4 h-4 inline mr-2" />
                      +1 (555) 911-SAFE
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