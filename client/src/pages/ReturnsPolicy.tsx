import { 
  RotateCcw, 
  Package, 
  CreditCard, 
  RefreshCw,
  Truck,
  CheckCircle,
  Clock,
  Mail,
  Phone,
  Settings
} from 'lucide-react';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

export default function ReturnsPolicy() {
  const lastUpdated = "January 1, 2024";

  // Sub-navigation component
  const returnsNavigation = (
    <>
      <button
        className="flex items-center space-x-2 py-2 px-4 text-sm font-semibold transition-all duration-200 whitespace-nowrap text-white"
      >
        <RotateCcw className="w-4 h-4" />
        <span>Returns Policy</span>
      </button>
    </>
  );

  return (
    <MainEcommerceLayout 
      subtitle="Returns Policy"
      showSearch={false}
      showEcommerceActions={false}
      showProductCategories={false}
      customSubNavContent={returnsNavigation}
    >
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 8%, transparent)' }}></div>
        <div className="absolute inset-0 bg-gradient-to-r" style={{ background: `linear-gradient(to right, color-mix(in srgb, var(--primary-color) 5%, transparent), color-mix(in srgb, var(--primary-color) 10%, transparent))` }}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="p-3 rounded-full backdrop-blur-sm border" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 15%, rgba(255, 255, 255, 0.1))', borderColor: 'color-mix(in srgb, var(--primary-color) 30%, rgba(255, 255, 255, 0.3))' }}>
                <RotateCcw className="w-8 h-8" style={{ color: 'var(--primary-color)' }} />
              </div>
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Easy Returns & Exchanges
            </h1>
            <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
              Hassle-free returns within 30 days. Your satisfaction is our priority with free return shipping and fast refunds.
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

          {/* Returns Policy Overview */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
            <div className="space-y-6">
              <div className="flex items-center mb-4">
                <RotateCcw className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Returns Policy Overview</h2>
              </div>
              
              <section>
                <h3 className="text-lg font-semibold mb-3">30-Day Return Window</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  At Aveenix, we want you to be completely satisfied with your purchase. You have 30 days from the date of delivery to return most items for a full refund or exchange. Items must be in original condition with all tags and packaging intact.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">What Can Be Returned</h3>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                    Most items in original condition with tags
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                    Unused items with original packaging
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                    Items with proof of purchase or order confirmation
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                    Items purchased within the last 30 days
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">What Cannot Be Returned</h3>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                  <li className="flex items-start">
                    <div className="w-4 h-4 mr-2 mt-0.5 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    </div>
                    Personal care and hygiene items
                  </li>
                  <li className="flex items-start">
                    <div className="w-4 h-4 mr-2 mt-0.5 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    </div>
                    Customized or personalized items
                  </li>
                  <li className="flex items-start">
                    <div className="w-4 h-4 mr-2 mt-0.5 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    </div>
                    Perishable goods and food items
                  </li>
                  <li className="flex items-start">
                    <div className="w-4 h-4 mr-2 mt-0.5 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    </div>
                    Items damaged by normal wear and tear
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">Free Return Shipping</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  We provide free return shipping labels for all eligible returns within the United States. Simply print the prepaid label from your account and drop off the package at any authorized shipping location. For international returns, return shipping costs may apply.
                </p>
              </section>
            </div>
          </div>

          {/* Return Process */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
            <div className="space-y-6">
              <div className="flex items-center mb-4">
                <Package className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Return Process</h2>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 20%, transparent)' }}>
                    <span className="font-semibold text-sm" style={{ color: 'var(--primary-color)' }}>1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Initiate Your Return</h4>
                    <p className="text-gray-600 dark:text-gray-300">Log into your Aveenix account and navigate to "My Orders." Select the item you want to return, choose your return reason, and specify whether you want a refund or exchange.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 20%, transparent)' }}>
                    <span className="font-semibold text-sm" style={{ color: 'var(--primary-color)' }}>2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Print Return Label</h4>
                    <p className="text-gray-600 dark:text-gray-300">We'll immediately email you a prepaid return shipping label. Print it out and securely attach it to your return package, covering any previous shipping labels.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 20%, transparent)' }}>
                    <span className="font-semibold text-sm" style={{ color: 'var(--primary-color)' }}>3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Package and Ship</h4>
                    <p className="text-gray-600 dark:text-gray-300">Pack your item securely in the original packaging if available. Drop it off at any authorized shipping location (UPS, FedEx, USPS) or schedule a pickup from your location.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 20%, transparent)' }}>
                    <span className="font-semibold text-sm" style={{ color: 'var(--primary-color)' }}>4</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Processing and Refund</h4>
                    <p className="text-gray-600 dark:text-gray-300">Once we receive your return, our team will inspect it and process your refund or exchange within 2-3 business days. You'll receive email confirmation when complete.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Refunds */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
            <div className="space-y-6">
              <div className="flex items-center mb-4">
                <CreditCard className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Refunds</h2>
              </div>
              
              <section>
                <h3 className="text-lg font-semibold mb-3">Refund Timeline</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Refunds are processed within 2-3 business days after we receive and inspect your returned item. The refund will be credited to your original payment method:
                </p>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                    Credit/Debit Cards: 3-5 business days
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                    PayPal: 1-2 business days
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                    Bank Transfer: 5-7 business days
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">Refund Amount</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  You will receive a full refund for the item price. Original shipping costs are non-refundable unless the return is due to our error or a defective product. If you used a discount code or promotional offer, the refund will reflect the actual amount paid.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">Partial Refunds</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Partial refunds may be granted for items that are returned in less than perfect condition, including:
                </p>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                  <li className="flex items-start">
                    <div className="w-4 h-4 mr-2 mt-0.5 rounded-full bg-yellow-100 dark:bg-yellow-900/20 flex items-center justify-center">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    </div>
                    Items with missing parts or accessories
                  </li>
                  <li className="flex items-start">
                    <div className="w-4 h-4 mr-2 mt-0.5 rounded-full bg-yellow-100 dark:bg-yellow-900/20 flex items-center justify-center">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    </div>
                    Items returned without original packaging
                  </li>
                  <li className="flex items-start">
                    <div className="w-4 h-4 mr-2 mt-0.5 rounded-full bg-yellow-100 dark:bg-yellow-900/20 flex items-center justify-center">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    </div>
                    Items showing signs of wear beyond normal inspection
                  </li>
                </ul>
              </section>
            </div>
          </div>

          {/* Exchanges */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
            <div className="space-y-6">
              <div className="flex items-center mb-4">
                <RefreshCw className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Exchanges</h2>
              </div>
              
              <section>
                <h3 className="text-lg font-semibold mb-3">Exchange Policy</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  We offer exchanges for the same item in a different size, color, or style, subject to availability. Exchanges follow the same 30-day return window and condition requirements as returns.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">Exchange Process</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  To exchange an item, initiate a return through your account and select "Exchange" as your preferred resolution. Once we receive your original item, we'll ship the replacement item at no additional cost.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">Price Differences</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  If the replacement item costs more than the original, you'll be charged the difference. If it costs less, we'll refund the difference to your original payment method.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">Out of Stock Items</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  If your desired exchange item is out of stock, we'll notify you and offer alternatives or process a full refund for the original item.
                </p>
              </section>
            </div>
          </div>

          {/* Return Shipping */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
            <div className="space-y-6">
              <div className="flex items-center mb-4">
                <Truck className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Return Shipping</h2>
              </div>
              
              <section>
                <h3 className="text-lg font-semibold mb-3">Free Return Shipping</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  We provide free return shipping labels for all domestic returns within the United States. This includes all 50 states, Washington D.C., and U.S. territories.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">International Returns</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  For international returns, customers are responsible for return shipping costs unless the return is due to our error or a defective product. We recommend using a tracked shipping service for international returns.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">Packaging Requirements</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Please package your return securely to prevent damage during transit. Use the original packaging when possible, or similar protective materials. Include all original accessories, manuals, and documentation.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">Return Address</h3>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <p className="text-gray-600 dark:text-gray-300 font-mono text-sm">
                    Aveenix Returns Department<br />
                    1234 Commerce Street<br />
                    Suite 100<br />
                    Commerce City, CA 90210<br />
                    United States
                  </p>
                </div>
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
                  If you have questions about returns, exchanges, or refunds, please contact us:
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

                  {/* Technical Support */}
                  <div 
                    className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 cursor-pointer hover:shadow-md transition-all duration-200 hover:border-opacity-50 text-center"
                    style={{ 
                      borderColor: 'color-mix(in srgb, var(--primary-color) 20%, #d1d5db)'
                    }}
                    onClick={() => window.location.href = '/contact'}
                  >
                    <div className="flex justify-center mb-4">
                      <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'var(--primary-color)' }}>
                        <Settings className="w-7 h-7 text-white" />
                      </div>
                    </div>
                    <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">Technical Support</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">For platform issues</p>
                    <p className="text-sm font-medium" style={{ color: 'var(--primary-color)' }}>
                      Technical assistance
                    </p>
                    <div className="flex items-center justify-center mt-3 text-xs text-gray-500">
                      <Clock className="w-3 h-3 mr-1" />
                      Within 12 hours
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