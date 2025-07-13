import { Shield, Eye, Lock, UserCheck, Globe, Mail } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function PrivacyPolicy() {
  const lastUpdated = "January 13, 2025";

  const sections = [
    {
      id: "information-collection",
      title: "Information We Collect",
      icon: <Eye className="w-5 h-5" />,
      content: [
        {
          subtitle: "Personal Information",
          text: "We collect information you provide directly to us, such as when you create an account, make a purchase, subscribe to our newsletter, or contact us for support. This may include your name, email address, phone number, billing address, shipping address, and payment information."
        },
        {
          subtitle: "Automatically Collected Information",
          text: "We automatically collect certain information when you use our platform, including your IP address, browser type, operating system, referring URLs, pages viewed, time spent on pages, and other usage data through cookies and similar technologies."
        },
        {
          subtitle: "Business Information",
          text: "For business accounts, we may collect additional information such as business name, tax ID, business address, and other information necessary to provide our services and comply with applicable laws."
        }
      ]
    },
    {
      id: "how-we-use",
      title: "How We Use Your Information",
      icon: <UserCheck className="w-5 h-5" />,
      content: [
        {
          subtitle: "Service Provision",
          text: "We use your information to provide, maintain, and improve our services, process transactions, send you transaction-related communications, and provide customer support."
        },
        {
          subtitle: "Communication",
          text: "We may use your contact information to send you updates about our services, promotional materials, and other information that may be of interest to you. You can opt out of marketing communications at any time."
        },
        {
          subtitle: "Analytics and Improvement",
          text: "We analyze usage patterns and feedback to improve our platform, develop new features, and enhance user experience."
        },
        {
          subtitle: "Legal Compliance",
          text: "We may use your information to comply with applicable laws, regulations, legal processes, or enforceable governmental requests."
        }
      ]
    },
    {
      id: "information-sharing",
      title: "Information Sharing and Disclosure",
      icon: <Globe className="w-5 h-5" />,
      content: [
        {
          subtitle: "Service Providers",
          text: "We may share your information with third-party service providers who perform services on our behalf, such as payment processing, data analysis, email delivery, hosting services, and customer service."
        },
        {
          subtitle: "Business Partners",
          text: "With your consent, we may share information with business partners to provide you with products or services you request or to support your business operations."
        },
        {
          subtitle: "Legal Requirements",
          text: "We may disclose your information if required by law, court order, or government request, or if we believe disclosure is necessary to protect our rights, property, or safety, or that of others."
        },
        {
          subtitle: "Business Transfers",
          text: "In the event of a merger, acquisition, or sale of assets, your information may be transferred to the acquiring entity, subject to the same privacy protections."
        }
      ]
    },
    {
      id: "data-security",
      title: "Data Security",
      icon: <Lock className="w-5 h-5" />,
      content: [
        {
          subtitle: "Security Measures",
          text: "We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction."
        },
        {
          subtitle: "Encryption",
          text: "We use industry-standard encryption to protect sensitive information during transmission and storage, including SSL/TLS encryption for data in transit and AES encryption for data at rest."
        },
        {
          subtitle: "Access Controls",
          text: "We limit access to personal information to employees, contractors, and agents who need to know that information to operate, develop, or improve our services."
        },
        {
          subtitle: "Regular Audits",
          text: "We regularly review and audit our security practices and update our security measures as needed to maintain the highest level of protection."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <Shield className="w-16 h-16 mx-auto text-blue-600 mb-6" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-4">
              Learn how we collect, use, and protect your personal information when you use the Aveenix platform.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              Last updated: {lastUpdated}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Introduction */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
              At Aveenix, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform and services.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              By using our services, you agree to the collection and use of information in accordance with this policy. We encourage you to read this policy carefully and contact us if you have any questions.
            </p>
          </CardContent>
        </Card>

        {/* Main Sections */}
        <div className="space-y-8">
          {sections.map((section) => (
            <Card key={section.id}>
              <CardHeader>
                <CardTitle className="flex items-center text-xl">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mr-3">
                    <div className="text-blue-600">
                      {section.icon}
                    </div>
                  </div>
                  {section.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {section.content.map((item, index) => (
                    <div key={index}>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                        {item.subtitle}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Sections */}
        <div className="space-y-8 mt-8">
          {/* Your Rights */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-xl">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mr-3">
                  <UserCheck className="w-5 h-5 text-green-600" />
                </div>
                Your Rights and Choices
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Access and Update</h4>
                  <p className="text-gray-600 dark:text-gray-400">You can access and update your account information at any time through your account settings.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Data Portability</h4>
                  <p className="text-gray-600 dark:text-gray-400">You have the right to request a copy of your personal data in a portable format.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Deletion</h4>
                  <p className="text-gray-600 dark:text-gray-400">You can request deletion of your account and personal data, subject to certain legal and business requirements.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Marketing Communications</h4>
                  <p className="text-gray-600 dark:text-gray-400">You can opt out of marketing communications at any time by clicking the unsubscribe link in our emails or updating your preferences in your account settings.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Cookies and Tracking */}
          <Card>
            <CardHeader>
              <CardTitle>Cookies and Tracking Technologies</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                We use cookies and similar tracking technologies to collect and use personal information about you. Cookies are small data files that are placed on your device when you visit our website.
              </p>
              <div className="space-y-3">
                <div>
                  <strong className="text-gray-900 dark:text-white">Essential Cookies:</strong>
                  <span className="text-gray-600 dark:text-gray-400 ml-2">Required for the platform to function properly.</span>
                </div>
                <div>
                  <strong className="text-gray-900 dark:text-white">Analytics Cookies:</strong>
                  <span className="text-gray-600 dark:text-gray-400 ml-2">Help us understand how you use our platform to improve user experience.</span>
                </div>
                <div>
                  <strong className="text-gray-900 dark:text-white">Marketing Cookies:</strong>
                  <span className="text-gray-600 dark:text-gray-400 ml-2">Used to deliver relevant advertisements and track campaign effectiveness.</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* International Transfers */}
          <Card>
            <CardHeader>
              <CardTitle>International Data Transfers</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Your information may be transferred to and processed in countries other than your own. We ensure that such transfers comply with applicable data protection laws and that your information receives adequate protection through appropriate safeguards such as standard contractual clauses or adequacy decisions.
              </p>
            </CardContent>
          </Card>

          {/* Changes to Policy */}
          <Card>
            <CardHeader>
              <CardTitle>Changes to This Privacy Policy</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                We may update this Privacy Policy from time to time to reflect changes in our practices or applicable laws. We will notify you of any material changes by posting the new Privacy Policy on this page and updating the "Last updated" date. We encourage you to review this Privacy Policy periodically for any changes.
              </p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900 dark:to-purple-900 border-blue-200 dark:border-blue-700">
            <CardContent className="p-8">
              <div className="flex items-center mb-4">
                <Mail className="w-6 h-6 text-blue-600 mr-3" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Contact Us About Privacy
                </h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                If you have any questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <div><strong>Email:</strong> privacy@aveenix.com</div>
                <div><strong>Address:</strong> Aveenix Privacy Office, 123 Business Ave, Suite 500, New York, NY 10001</div>
                <div><strong>Phone:</strong> +1 (555) 123-4567</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}