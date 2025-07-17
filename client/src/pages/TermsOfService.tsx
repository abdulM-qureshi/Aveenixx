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
  Settings,
  Gavel,
  Building
} from 'lucide-react';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

export default function TermsOfService() {
  const lastUpdated = "January 1, 2024";

  // Sub-navigation component
  const termsNavigation = (
    <>
      <button
        className="flex items-center space-x-2 py-2 px-4 text-sm font-semibold transition-all duration-200 whitespace-nowrap text-white"
      >
        <Scale className="w-4 h-4" />
        <span>Terms of Service</span>
      </button>
    </>
  );

  return (
    <MainEcommerceLayout 
      subtitle="Terms of Service"
      showSearch={false}
      showEcommerceActions={false}
      showProductCategories={false}
      customSubNavContent={termsNavigation}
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
                <Scale className="w-8 h-8" style={{ color: 'var(--primary-color)' }} />
              </div>
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Terms of Service
            </h1>
            <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
              Comprehensive terms and conditions governing your use of our services, including account requirements, payment terms, and user responsibilities.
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

          {/* Terms of Service */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
            <div className="space-y-6">
              <div className="flex items-center mb-4">
                <Scale className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Terms of Service Agreement</h2>
              </div>
              
              <section>
                <h3 className="text-lg font-semibold mb-3">Agreement Overview</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  These Terms of Service ("Terms") govern your use of the Aveenix platform and services. By accessing or using our services, you agree to be bound by these Terms and our Privacy Policy.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">Service Description</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Aveenix provides an e-commerce platform that connects buyers and sellers, facilitating transactions and providing various business tools and services. Our platform includes marketplace functionality, payment processing, and business management tools.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">Acceptance of Terms</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <div className="p-2 rounded-lg" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)' }}>
                        <CheckCircle className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Binding Agreement</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300">By using our services, you agree to these terms</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <div className="p-2 rounded-lg" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)' }}>
                        <User className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Legal Capacity</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300">You must be legally able to enter into contracts</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>

          {/* Account Terms */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
            <div className="space-y-6">
              <div className="flex items-center mb-4">
                <User className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Account Terms</h2>
              </div>
              
              <section>
                <h3 className="text-lg font-semibold mb-3">Account Creation</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  To use certain features of our platform, you must create an account. You are responsible for maintaining the security of your account and for all activities that occur under your account.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">Account Requirements</h3>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                    You must be at least 18 years old to create an account
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                    You must provide accurate and complete information
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                    You must maintain the security of your login credentials
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                    You must comply with all applicable laws and regulations
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">Account Responsibilities</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  You are responsible for all activities that occur under your account. You must notify us immediately of any unauthorized use of your account or any security breaches.
                </p>
              </section>
            </div>
          </div>

          {/* Payment Terms */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
            <div className="space-y-6">
              <div className="flex items-center mb-4">
                <CreditCard className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Payment Terms</h2>
              </div>
              
              <section>
                <h3 className="text-lg font-semibold mb-3">Payment Processing</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  We use secure third-party payment processors to handle transactions. By making a purchase, you agree to the payment terms of our payment processors in addition to these Terms.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">Pricing and Fees</h3>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                    All prices are displayed in USD unless otherwise specified
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                    Prices may change without notice, but will not affect pending orders
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                    Additional fees may apply for certain services
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                    Taxes and duties are calculated at checkout where applicable
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">Refunds and Returns</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Our refund and return policies are detailed in our Returns Policy. By making a purchase, you acknowledge that you have read and agree to our return and refund terms.
                </p>
              </section>
            </div>
          </div>

          {/* Usage Policy */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
            <div className="space-y-6">
              <div className="flex items-center mb-4">
                <FileText className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Usage Policy</h2>
              </div>
              
              <section>
                <h3 className="text-lg font-semibold mb-3">Acceptable Use</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  You may use our services only for lawful purposes and in accordance with these Terms. You agree not to use our services in any way that could damage, disable, or impair our platform.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">Prohibited Activities</h3>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                  <li className="flex items-start">
                    <AlertTriangle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                    Violating any applicable laws or regulations
                  </li>
                  <li className="flex items-start">
                    <AlertTriangle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                    Infringing on intellectual property rights
                  </li>
                  <li className="flex items-start">
                    <AlertTriangle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                    Transmitting harmful or malicious content
                  </li>
                  <li className="flex items-start">
                    <AlertTriangle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                    Attempting to gain unauthorized access to our systems
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">Content Guidelines</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Any content you submit to our platform must comply with our content guidelines. We reserve the right to remove any content that violates these guidelines or our community standards.
                </p>
              </section>
            </div>
          </div>

          {/* Liability */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
            <div className="space-y-6">
              <div className="flex items-center mb-4">
                <Shield className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Liability & Disclaimers</h2>
              </div>
              
              <section>
                <h3 className="text-lg font-semibold mb-3">Limitation of Liability</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  To the fullest extent permitted by law, Aveenix shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our services.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">Service Disclaimers</h3>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                    Services are provided "as is" without warranties
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                    We do not guarantee uninterrupted service availability
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                    Third-party content and services are not under our control
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                    Users are responsible for their own actions and content
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">Indemnification</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  You agree to indemnify and hold harmless Aveenix from any claims, damages, or expenses arising from your use of our services or violation of these Terms.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">Dispute Resolution</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Any disputes arising from these Terms or your use of our services will be resolved through binding arbitration in accordance with the rules of the American Arbitration Association.
                </p>
              </section>
            </div>
          </div>

          {/* Contact Us Options */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
            <div className="space-y-6">
              <div className="flex items-center mb-4">
                <Mail className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Contact Us</h2>
              </div>
              <div className="space-y-4">
                <p className="text-gray-600 dark:text-gray-300">
                  If you have questions about these Terms of Service or need legal assistance, please contact us:
                </p>
                
                {/* Contact Method Tiles */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Email Support */}
                  <div 
                    className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 cursor-pointer hover:shadow-md transition-all duration-200 hover:border-opacity-50 text-center"
                    style={{ 
                      borderColor: 'color-mix(in srgb, var(--primary-color) 20%, #d1d5db)'
                    }}
                    onClick={() => window.location.href = '/contact'}
                  >
                    <div className="flex justify-center mb-4">
                      <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'var(--primary-color)' }}>
                        <Mail className="w-7 h-7 text-white" />
                      </div>
                    </div>
                    <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">Email Support</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Get help via email</p>
                    <p className="text-sm font-medium" style={{ color: 'var(--primary-color)' }}>
                      Contact us by email
                    </p>
                    <div className="flex items-center justify-center mt-3 text-xs text-gray-500">
                      <Clock className="w-3 h-3 mr-1" />
                      Within 24 hours
                    </div>
                  </div>

                  {/* Phone Support */}
                  <div 
                    className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 cursor-pointer hover:shadow-md transition-all duration-200 hover:border-opacity-50 text-center"
                    style={{ 
                      borderColor: 'color-mix(in srgb, var(--primary-color) 20%, #d1d5db)'
                    }}
                    onClick={() => window.location.href = '/contact'}
                  >
                    <div className="flex justify-center mb-4">
                      <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'var(--primary-color)' }}>
                        <Phone className="w-7 h-7 text-white" />
                      </div>
                    </div>
                    <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">Phone Support</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Speak with our team</p>
                    <p className="text-sm font-medium" style={{ color: 'var(--primary-color)' }}>
                      Call us directly
                    </p>
                    <div className="flex items-center justify-center mt-3 text-xs text-gray-500">
                      <Clock className="w-3 h-3 mr-1" />
                      Mon-Fri 9AM-6PM EST
                    </div>
                  </div>

                  {/* Live Chat */}
                  <div 
                    className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 cursor-pointer hover:shadow-md transition-all duration-200 hover:border-opacity-50 text-center"
                    style={{ 
                      borderColor: 'color-mix(in srgb, var(--primary-color) 20%, #d1d5db)'
                    }}
                    onClick={() => window.location.href = '/contact'}
                  >
                    <div className="flex justify-center mb-4">
                      <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'var(--primary-color)' }}>
                        <div className="w-7 h-7 bg-white rounded flex items-center justify-center">
                          <div className="w-4 h-4 border-2 border-current rounded" style={{ color: 'var(--primary-color)' }}></div>
                        </div>
                      </div>
                    </div>
                    <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">Live Chat</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Chat with support</p>
                    <p className="text-sm font-medium" style={{ color: 'var(--primary-color)' }}>
                      Available on our platform
                    </p>
                    <div className="flex items-center justify-center mt-3 text-xs text-gray-500">
                      <Clock className="w-3 h-3 mr-1" />
                      Real-time assistance
                    </div>
                  </div>

                  {/* Legal Team */}
                  <div 
                    className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 cursor-pointer hover:shadow-md transition-all duration-200 hover:border-opacity-50 text-center"
                    style={{ 
                      borderColor: 'color-mix(in srgb, var(--primary-color) 20%, #d1d5db)'
                    }}
                    onClick={() => window.location.href = '/contact'}
                  >
                    <div className="flex justify-center mb-4">
                      <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'var(--primary-color)' }}>
                        <Gavel className="w-7 h-7 text-white" />
                      </div>
                    </div>
                    <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">Legal Team</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Legal questions</p>
                    <p className="text-sm font-medium" style={{ color: 'var(--primary-color)' }}>
                      Legal department
                    </p>
                    <div className="flex items-center justify-center mt-3 text-xs text-gray-500">
                      <Clock className="w-3 h-3 mr-1" />
                      Business hours
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}