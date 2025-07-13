import { FileText, Scale, Shield, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function TermsOfService() {
  const lastUpdated = "January 13, 2025";
  const effectiveDate = "January 13, 2025";

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <Scale className="w-16 h-16 mx-auto text-blue-600 mb-6" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Terms of Service
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-4">
              Read the terms and conditions for using the Aveenix platform and services.
            </p>
            <div className="text-sm text-gray-500 dark:text-gray-500 space-y-1">
              <p>Last updated: {lastUpdated}</p>
              <p>Effective date: {effectiveDate}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Introduction */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Agreement to Terms</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
              These Terms of Service ("Terms") govern your use of the Aveenix platform and services operated by Aveenix Inc. ("we," "us," or "our"). By accessing or using our services, you agree to be bound by these Terms.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              If you disagree with any part of these terms, then you may not access or use our services. These Terms constitute a legally binding agreement between you and Aveenix.
            </p>
          </CardContent>
        </Card>

        {/* Definitions */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="w-5 h-5 mr-2" />
              Definitions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <strong className="text-gray-900 dark:text-white">"Platform"</strong>
                <span className="text-gray-600 dark:text-gray-400 ml-2">refers to the Aveenix software, website, applications, and related services.</span>
              </div>
              <div>
                <strong className="text-gray-900 dark:text-white">"User" or "you"</strong>
                <span className="text-gray-600 dark:text-gray-400 ml-2">refers to any individual or entity that accesses or uses our Platform.</span>
              </div>
              <div>
                <strong className="text-gray-900 dark:text-white">"Content"</strong>
                <span className="text-gray-600 dark:text-gray-400 ml-2">includes text, data, information, images, and other materials posted, uploaded, or transmitted through the Platform.</span>
              </div>
              <div>
                <strong className="text-gray-900 dark:text-white">"Services"</strong>
                <span className="text-gray-600 dark:text-gray-400 ml-2">encompasses all features, functionalities, and services provided through the Platform.</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Account Terms */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Account Terms</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Account Creation</h4>
                <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    You must provide accurate and complete information when creating an account
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    You are responsible for maintaining the security of your account credentials
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    You must be at least 18 years old or have parental consent to use our services
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    One person or legal entity may maintain only one account
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Account Responsibilities</h4>
                <p className="text-gray-600 dark:text-gray-400 mb-3">
                  You are responsible for all activity that occurs under your account. You must notify us immediately of any unauthorized use of your account or any other breach of security.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Acceptable Use */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="w-5 h-5 mr-2" />
              Acceptable Use
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">You May:</h4>
                <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    Use our Platform for lawful business and personal purposes
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    Upload content that you own or have permission to use
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    Integrate our Platform with third-party services as permitted
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    Contact our support team for assistance
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">You May Not:</h4>
                <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                  <li className="flex items-start">
                    <XCircle className="w-4 h-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                    Use our Platform for any illegal or unauthorized purpose
                  </li>
                  <li className="flex items-start">
                    <XCircle className="w-4 h-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                    Attempt to gain unauthorized access to our systems or other users' accounts
                  </li>
                  <li className="flex items-start">
                    <XCircle className="w-4 h-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                    Upload malicious code, viruses, or harmful content
                  </li>
                  <li className="flex items-start">
                    <XCircle className="w-4 h-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                    Violate intellectual property rights or upload infringing content
                  </li>
                  <li className="flex items-start">
                    <XCircle className="w-4 h-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                    Use the Platform to spam, harass, or engage in fraudulent activities
                  </li>
                  <li className="flex items-start">
                    <XCircle className="w-4 h-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                    Reverse engineer, decompile, or attempt to extract source code
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Terms */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Payment and Billing</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Fees and Charges</h4>
                <p className="text-gray-600 dark:text-gray-400">
                  Certain features of our Platform require payment of fees. You agree to pay all applicable fees and charges incurred in connection with your use of our services.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Billing</h4>
                <p className="text-gray-600 dark:text-gray-400">
                  We use third-party payment processors to handle billing and payments. You authorize us to charge your selected payment method for all fees and charges.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Refunds</h4>
                <p className="text-gray-600 dark:text-gray-400">
                  Refund policies vary by service type and are detailed in our separate refund policy. Generally, fees are non-refundable except as required by law.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Intellectual Property */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Intellectual Property</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Our Rights</h4>
                <p className="text-gray-600 dark:text-gray-400">
                  The Platform and its original content, features, and functionality are and will remain the exclusive property of Aveenix and its licensors. The Platform is protected by copyright, trademark, and other laws.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Your Content</h4>
                <p className="text-gray-600 dark:text-gray-400">
                  You retain ownership of content you upload to our Platform. By uploading content, you grant us a worldwide, non-exclusive, royalty-free license to use, display, and distribute your content in connection with our services.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Limitation of Liability */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2" />
              Limitation of Liability
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4 mb-4">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                <strong>Important:</strong> Please read this section carefully as it limits our liability to you.
              </p>
            </div>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
              To the maximum extent permitted by applicable law, in no event shall Aveenix be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Our total liability to you for all claims arising out of or relating to these Terms or our services shall not exceed the amount you paid to us in the twelve (12) months preceding the claim.
            </p>
          </CardContent>
        </Card>

        {/* Termination */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Termination</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">By You</h4>
                <p className="text-gray-600 dark:text-gray-400">
                  You may terminate your account at any time by contacting our support team or through your account settings.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">By Us</h4>
                <p className="text-gray-600 dark:text-gray-400">
                  We may terminate or suspend your account immediately, without prior notice, if you breach these Terms or for any other reason at our sole discretion.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Effect of Termination</h4>
                <p className="text-gray-600 dark:text-gray-400">
                  Upon termination, your right to use our Platform will cease immediately. Data retention and deletion will be handled according to our Privacy Policy.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Governing Law */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Governing Law and Dispute Resolution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Governing Law</h4>
                <p className="text-gray-600 dark:text-gray-400">
                  These Terms shall be governed by and construed in accordance with the laws of the State of New York, without regard to its conflict of law provisions.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Dispute Resolution</h4>
                <p className="text-gray-600 dark:text-gray-400">
                  Any disputes arising out of or relating to these Terms or our services shall be resolved through binding arbitration in accordance with the Commercial Arbitration Rules of the American Arbitration Association.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Changes to Terms */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Changes to Terms</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              We reserve the right to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days notice prior to any new terms taking effect. Your continued use of our Platform after any such changes constitutes your acceptance of the new Terms.
            </p>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900 dark:to-purple-900 border-blue-200 dark:border-blue-700">
          <CardContent className="p-8">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Contact Us About These Terms
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              If you have any questions about these Terms of Service, please contact us:
            </p>
            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <div><strong>Email:</strong> legal@aveenix.com</div>
              <div><strong>Address:</strong> Aveenix Legal Department, 123 Business Ave, Suite 500, New York, NY 10001</div>
              <div><strong>Phone:</strong> +1 (555) 123-4567</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}