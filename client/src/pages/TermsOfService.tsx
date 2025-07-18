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
      <button
        onClick={() => setActiveTab('terms')}
        className={`flex items-center space-x-2 py-2 px-4 text-sm font-semibold transition-all duration-200 whitespace-nowrap rounded-lg ${
          activeTab === 'terms' ? 'text-white bg-white bg-opacity-30 shadow-md' : 'text-white hover:bg-white hover:bg-opacity-20'
        }`}
      >
        <Scale className="w-4 h-4" />
        <span>Terms of Service</span>
      </button>
      <button
        onClick={() => setActiveTab('buyer-protection')}
        className={`flex items-center space-x-2 py-2 px-4 text-sm font-semibold transition-all duration-200 whitespace-nowrap rounded-lg ${
          activeTab === 'buyer-protection' ? 'text-white bg-white bg-opacity-30 shadow-md' : 'text-white hover:bg-white hover:bg-opacity-20'
        }`}
      >
        <ShieldCheck className="w-4 h-4" />
        <span>Buyer Protection</span>
      </button>
      <button
        onClick={() => setActiveTab('cashback-program')}
        className={`flex items-center space-x-2 py-2 px-4 text-sm font-semibold transition-all duration-200 whitespace-nowrap rounded-lg ${
          activeTab === 'cashback-program' ? 'text-white bg-white bg-opacity-30 shadow-md' : 'text-white hover:bg-white hover:bg-opacity-20'
        }`}
      >
        <Gift className="w-4 h-4" />
        <span>Cashback Program</span>
      </button>
      <button
        onClick={() => setActiveTab('cookie-policy')}
        className={`flex items-center space-x-2 py-2 px-4 text-sm font-semibold transition-all duration-200 whitespace-nowrap rounded-lg ${
          activeTab === 'cookie-policy' ? 'text-white bg-white bg-opacity-30 shadow-md' : 'text-white hover:bg-white hover:bg-opacity-20'
        }`}
      >
        <Cookie className="w-4 h-4" />
        <span>Cookie Policy</span>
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