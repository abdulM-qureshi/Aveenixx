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
  Building,
  ShieldCheck,
  Gift,
  Cookie
} from 'lucide-react';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';
import { useState } from 'react';

export default function TermsOfService() {
  const lastUpdated = "January 1, 2024";
  const [activeTab, setActiveTab] = useState('terms');

  // Sub-navigation component
  const termsNavigation = (
    <>
      {[
        { id: 'terms', label: 'Terms of Service', icon: Scale },
        { id: 'buyer-protection', label: 'Buyer Protection', icon: ShieldCheck },
        { id: 'cashback-program', label: 'Cashback Program', icon: Gift },
        { id: 'cookie-policy', label: 'Cookie Policy', icon: Cookie }
      ].map((tab) => {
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

          {/* Terms of Service Tab */}
          {activeTab === 'terms' && (
            <div className="space-y-6">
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
                      These Terms and Conditions ("Terms") govern your use of the Aveenix website, mobile application, and software-as-a-service products (collectively referred to as the "Services"). By accessing and using our Services, you agree to comply with and be bound by these Terms. If you do not agree with these Terms, please do not use our Services.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Use of Services</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      You may use our Services only for lawful purposes and in accordance with these Terms. Any activity that violates federal, state, local, or international laws, or is otherwise prohibited, is strictly prohibited.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Accounts and Registration</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      To access certain features, you may be required to create an account. When registering, you agree to provide accurate and complete information. You are responsible for maintaining the confidentiality of your account credentials, and you agree to notify us immediately of any unauthorized access or breach of security.
                    </p>
                  </section>
                </div>
              </div>

              {/* Payment and Fees */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
                <div className="space-y-6">
                  <div className="flex items-center mb-4">
                    <CreditCard className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Payment and Fees</h2>
                  </div>
                  
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Payment Terms</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      By purchasing products or services through our Services, you agree to pay all applicable fees and charges. Payments will be processed by third-party payment processors such as PayPal and Stripe, and may include service fees depending on your selected payment method.
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      For Affiliate, Dropshipping, Branded, and Multi Vendor products, payment processing is handled by the respective suppliers or third parties. You may be subject to additional charges as outlined by these vendors.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Payment Disputes and Chargebacks</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      In the event of a chargeback or payment dispute, Aveenix reserves the right to suspend your account until the issue is resolved. If the chargeback is deemed unjustified, you may be held liable for fees and costs incurred.
                    </p>
                  </section>
                </div>
              </div>

              {/* Intellectual Property */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
                <div className="space-y-6">
                  <div className="flex items-center mb-4">
                    <Shield className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Intellectual Property</h2>
                  </div>
                  
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Ownership</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      All content on our Services, including but not limited to software, text, images, audio, and video, is owned by Aveenix or its licensors and is protected by intellectual property laws. Unauthorized copying, distribution, or modification of any content is prohibited unless expressly authorized in writing.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">User Content</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      If you upload, submit, or share content on our platform (such as product reviews, comments, etc.), you retain ownership of your content. However, you grant Aveenix a non-exclusive, transferable, sub-licensable, royalty-free license to use, modify, and distribute your content in connection with our Services and business.
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      You warrant that your content does not infringe on any third-party rights, is lawful, and does not contain harmful or offensive material.
                    </p>
                  </section>
                </div>
              </div>

              {/* Prohibited Activities */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
                <div className="space-y-6">
                  <div className="flex items-center mb-4">
                    <AlertTriangle className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Prohibited Activities</h2>
                  </div>
                  
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Restricted Activities</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      You agree not to use the Services for the following activities:
                    </p>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        Engaging in fraudulent, unlawful, or harmful activities
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        Impersonating any person or entity
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        Uploading or submitting illegal, defamatory, or harmful content
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        Violating the intellectual property rights of others
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        Introducing harmful malware or malicious content
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        Disrupting or interfering with the operation of the Services
                      </li>
                    </ul>
                  </section>
                </div>
              </div>

              {/* Third-Party Services */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
                <div className="space-y-6">
                  <div className="flex items-center mb-4">
                    <Building className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Third-Party Services</h2>
                  </div>
                  
                  <section>
                    <h3 className="text-lg font-semibold mb-3">External Services</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Our platform may include links to third-party websites or services, such as Affiliate links, Dropshipping suppliers, or Multi Vendor vendors. These third parties have their own Terms and Conditions, which you should review before engaging with them. Aveenix is not responsible for the content or practices of these third-party services.
                    </p>
                  </section>
                </div>
              </div>

              {/* Returns and Refunds */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
                <div className="space-y-6">
                  <div className="flex items-center mb-4">
                    <Gift className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Returns and Refunds Policy</h2>
                  </div>
                  
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Return Policy</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We offer a Returns and Refunds Policy for all eligible products. Please review the policy for detailed instructions regarding returns, refunds, and exchanges.
                    </p>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        <strong>Affiliate Products:</strong> Products linked through our Affiliate Program are subject to the return policies of the respective affiliate partner
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        <strong>Dropshipping:</strong> Returns for dropshipping products may be subject to the supplier's return policy, which may differ from ours
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        <strong>Branded Products:</strong> Returns for branded products are governed by the manufacturer's policy
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        <strong>Multi Vendor Products:</strong> Each vendor in our multi vendor marketplace may have its own return policy, which will be available for review at checkout
                      </li>
                    </ul>
                  </section>
                </div>
              </div>

              {/* Liability and Termination */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
                <div className="space-y-6">
                  <div className="flex items-center mb-4">
                    <Gavel className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Liability and Termination</h2>
                  </div>
                  
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Limitation of Liability</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      To the fullest extent permitted by law, Aveenix will not be liable for any indirect, incidental, or consequential damages arising from your use or inability to use the Services, including but not limited to product availability, delays, or third-party services.
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      In the case of Affiliate and Dropshipping products, Aveenix is not responsible for issues related to product quality, delivery, or any other issue stemming from third-party suppliers.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Termination</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Aveenix reserves the right to terminate or suspend your access to our Services for any reason, including breach of these Terms. If your account is terminated, you may not be entitled to any refunds.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Force Majeure</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Aveenix will not be held liable for failure or delay in fulfilling orders or performing any obligation due to causes beyond our control, including natural disasters, pandemics, labor strikes, or government actions.
                    </p>
                  </section>
                </div>
              </div>

              {/* Contact Us */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
                <div className="space-y-6">
                  <div className="flex items-center mb-4">
                    <Mail className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Contact Us</h2>
                  </div>
                  
                  <section>
                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                      If you have questions about these Terms of Service or need legal assistance, please contact us:
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {/* Email Support */}
                      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 text-center">
                        <div className="flex justify-center mb-4">
                          <div className="w-14 h-14 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--primary-color)' }}>
                            <Mail className="w-7 h-7 text-white" />
                          </div>
                        </div>
                        <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">Email Support</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Get help via email</p>
                        <p className="text-sm font-medium mb-2" style={{ color: 'var(--primary-color)' }}>
                          Contact us by email
                        </p>
                        <div className="flex items-center justify-center text-xs text-gray-500">
                          <Clock className="w-3 h-3 mr-1" />
                          Within 24 hours
                        </div>
                      </div>

                      {/* Phone Support */}
                      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 text-center">
                        <div className="flex justify-center mb-4">
                          <div className="w-14 h-14 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--primary-color)' }}>
                            <Phone className="w-7 h-7 text-white" />
                          </div>
                        </div>
                        <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">Phone Support</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Speak with our team</p>
                        <p className="text-sm font-medium mb-2" style={{ color: 'var(--primary-color)' }}>
                          Call us directly
                        </p>
                        <div className="flex items-center justify-center text-xs text-gray-500">
                          <Clock className="w-3 h-3 mr-1" />
                          Mon-Fri 9AM-6PM EST
                        </div>
                      </div>

                      {/* Live Chat */}
                      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 text-center">
                        <div className="flex justify-center mb-4">
                          <div className="w-14 h-14 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--primary-color)' }}>
                            <div className="w-7 h-7 bg-white rounded flex items-center justify-center">
                              <div className="w-4 h-4 border-2 border-current rounded" style={{ color: 'var(--primary-color)' }}></div>
                            </div>
                          </div>
                        </div>
                        <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">Live Chat</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Chat with support</p>
                        <p className="text-sm font-medium mb-2" style={{ color: 'var(--primary-color)' }}>
                          Available on our platform
                        </p>
                        <div className="flex items-center justify-center text-xs text-gray-500">
                          <Clock className="w-3 h-3 mr-1" />
                          Real-time assistance
                        </div>
                      </div>

                      {/* Legal Support */}
                      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 text-center">
                        <div className="flex justify-center mb-4">
                          <div className="w-14 h-14 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--primary-color)' }}>
                            <Scale className="w-7 h-7 text-white" />
                          </div>
                        </div>
                        <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">Legal Support</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">For legal inquiries</p>
                        <p className="text-sm font-medium mb-2" style={{ color: 'var(--primary-color)' }}>
                          Legal assistance
                        </p>
                        <div className="flex items-center justify-center text-xs text-gray-500">
                          <Clock className="w-3 h-3 mr-1" />
                          Within 48 hours
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
              </div>
            </div>
          )}

          {/* Buyer Protection Tab */}
          {activeTab === 'buyer-protection' && (
            <div className="space-y-6">
              {/* Buyer Protection */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
                <div className="space-y-6">
                  <div className="flex items-center mb-4">
                    <ShieldCheck className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Buyer Protection Program</h2>
                  </div>
                  
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Protection Overview</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Our Buyer Protection Program ensures that every purchase on the Aveenix platform is covered by comprehensive guarantees. We're committed to providing you with a safe, secure, and satisfactory shopping experience.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">What's Covered</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div className="flex items-start space-x-3">
                          <div className="p-2 rounded-lg" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)' }}>
                            <CheckCircle className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">Item Not Received</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300">Full refund if your item doesn't arrive</p>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div className="flex items-start space-x-3">
                          <div className="p-2 rounded-lg" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)' }}>
                            <CheckCircle className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">Item Not As Described</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300">Protection if item differs from description</p>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div className="flex items-start space-x-3">
                          <div className="p-2 rounded-lg" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)' }}>
                            <CheckCircle className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">Damaged Items</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300">Coverage for items damaged during shipping</p>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div className="flex items-start space-x-3">
                          <div className="p-2 rounded-lg" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)' }}>
                            <CheckCircle className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">Fraudulent Sellers</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300">Protection against unauthorized sellers</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">How to File a Claim</h3>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold text-white" style={{ backgroundColor: 'var(--primary-color)' }}>1</div>
                        <p className="text-gray-600 dark:text-gray-300">Contact the seller within 7 days of receiving your item</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold text-white" style={{ backgroundColor: 'var(--primary-color)' }}>2</div>
                        <p className="text-gray-600 dark:text-gray-300">If unresolved, file a claim through your order history</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold text-white" style={{ backgroundColor: 'var(--primary-color)' }}>3</div>
                        <p className="text-gray-600 dark:text-gray-300">Our team will investigate and resolve within 5-7 business days</p>
                      </div>
                    </div>
                  </section>
                </div>
              </div>
            </div>
          )}

          {/* Cashback Program Tab */}
          {activeTab === 'cashback-program' && (
            <div className="space-y-6">
              {/* Cashback Program */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
                <div className="space-y-6">
                  <div className="flex items-center mb-4">
                    <Gift className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Cashback Rewards Program</h2>
                  </div>
                  
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Program Overview</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Earn cashback on every purchase with our rewards program. The more you shop, the more you earn back. Join millions of satisfied customers who are already earning rewards on their purchases.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Cashback Rates</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg text-center">
                        <div className="text-2xl font-bold mb-2" style={{ color: 'var(--primary-color)' }}>2%</div>
                        <div className="font-semibold mb-1">Standard Rate</div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">On all purchases</p>
                      </div>
                      <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg text-center">
                        <div className="text-2xl font-bold mb-2" style={{ color: 'var(--primary-color)' }}>5%</div>
                        <div className="font-semibold mb-1">Featured Categories</div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Electronics, Fashion, Home</p>
                      </div>
                      <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg text-center">
                        <div className="text-2xl font-bold mb-2" style={{ color: 'var(--primary-color)' }}>10%</div>
                        <div className="font-semibold mb-1">Special Promotions</div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Limited time offers</p>
                      </div>
                    </div>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">How It Works</h3>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold text-white" style={{ backgroundColor: 'var(--primary-color)' }}>1</div>
                        <p className="text-gray-600 dark:text-gray-300">Make a purchase on any eligible item</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold text-white" style={{ backgroundColor: 'var(--primary-color)' }}>2</div>
                        <p className="text-gray-600 dark:text-gray-300">Cashback is automatically calculated and credited to your account</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold text-white" style={{ backgroundColor: 'var(--primary-color)' }}>3</div>
                        <p className="text-gray-600 dark:text-gray-300">Use cashback for future purchases or request payout</p>
                      </div>
                    </div>
                  </section>
                </div>
              </div>
            </div>
          )}

          {/* Cookie Policy Tab */}
          {activeTab === 'cookie-policy' && (
            <div className="space-y-6">
              {/* Cookie Policy */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
                <div className="space-y-6">
                  <div className="flex items-center mb-4">
                    <Cookie className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Cookie Policy</h2>
                  </div>
                  
                  <section>
                    <h3 className="text-lg font-semibold mb-3">What Are Cookies</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Cookies are small text files that are stored on your device when you visit our website. They help us provide you with a better user experience by remembering your preferences and analyzing how you use our platform.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Types of Cookies We Use</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div className="flex items-start space-x-3">
                          <div className="p-2 rounded-lg" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)' }}>
                            <Settings className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">Essential Cookies</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300">Required for basic site functionality</p>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div className="flex items-start space-x-3">
                          <div className="p-2 rounded-lg" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)' }}>
                            <FileText className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">Performance Cookies</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300">Help us analyze site performance</p>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div className="flex items-start space-x-3">
                          <div className="p-2 rounded-lg" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)' }}>
                            <User className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">Preference Cookies</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300">Remember your settings and preferences</p>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div className="flex items-start space-x-3">
                          <div className="p-2 rounded-lg" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)' }}>
                            <Shield className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">Marketing Cookies</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300">Deliver relevant advertisements</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Managing Your Cookie Preferences</h3>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        <p className="text-gray-600 dark:text-gray-300">You can manage cookies through your browser settings</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        <p className="text-gray-600 dark:text-gray-300">Use our cookie preference center to customize your experience</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        <p className="text-gray-600 dark:text-gray-300">Essential cookies cannot be disabled as they're required for site functionality</p>
                      </div>
                    </div>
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