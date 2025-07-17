import { useState } from 'react';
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
  Globe,
  ArrowRight,
  Shield
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

export default function ReturnsPolicy() {
  const [activeTab, setActiveTab] = useState('returns');

  const tabs = [
    { id: 'returns', label: 'Returns Policy', icon: RotateCcw },
    { id: 'process', label: 'Return Process', icon: Package },
    { id: 'refunds', label: 'Refunds', icon: CreditCard },
    { id: 'exchanges', label: 'Exchanges', icon: RefreshCw },
    { id: 'shipping', label: 'Return Shipping', icon: Truck }
  ];

  const lastUpdated = "January 1, 2024";

  // Sub-navigation component
  const returnsNavigation = (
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

  const returnsMethods = [
    {
      icon: Package,
      title: "Online Returns",
      description: "Start your return process online with our easy-to-use portal",
      info: "Process returns 24/7",
      action: "Start Return"
    },
    {
      icon: Phone,
      title: "Phone Support",
      description: "Call our returns team for immediate assistance",
      info: "+1 (555) 123-4567",
      action: "Call Now"
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "Send us your return request via email",
      info: "returns@aveenix.com",
      action: "Send Email"
    },
    {
      icon: Truck,
      title: "In-Store Returns",
      description: "Visit any of our retail locations for instant returns",
      info: "100+ locations nationwide",
      action: "Find Store"
    }
  ];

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

          {activeTab === 'returns' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <RotateCcw className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                    Returns Policy Overview
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">30-Day Return Window</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      You have 30 days from the date of delivery to return most items for a full refund or exchange. Items must be in original condition with all tags and packaging.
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
                        Items with proof of purchase
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        Items purchased within 30 days
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Free Return Shipping</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We provide free return shipping labels for all eligible returns. Simply print the label and drop off at any authorized shipping location.
                    </p>
                  </section>
                </CardContent>
              </Card>

              {/* Return Methods */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Package className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                    How to Return Items
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {returnsMethods.map((method, index) => {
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
                                <ArrowRight className="w-4 h-4 ml-1" />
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
                    Returns Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-2">Returns Department</h4>
                      <p className="text-gray-600 dark:text-gray-300 mb-2">
                        <Mail className="w-4 h-4 inline mr-2" style={{ color: 'var(--primary-color)' }} />
                        returns@aveenix.com
                      </p>
                      <p className="text-gray-600 dark:text-gray-300">
                        <Phone className="w-4 h-4 inline mr-2" style={{ color: 'var(--primary-color)' }} />
                        +1 (555) 123-4567
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">International Returns</h4>
                      <p className="text-gray-600 dark:text-gray-300 mb-2">
                        <Globe className="w-4 h-4 inline mr-2" style={{ color: 'var(--primary-color)' }} />
                        Global Return Support
                      </p>
                      <p className="text-gray-600 dark:text-gray-300">
                        <Mail className="w-4 h-4 inline mr-2" style={{ color: 'var(--primary-color)' }} />
                        international.returns@aveenix.com
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'process' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Package className="w-5 h-5 mr-2 text-green-500" />
                    Return Process Steps
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                        <span className="text-green-600 dark:text-green-400 font-semibold">1</span>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Initiate Return</h4>
                        <p className="text-gray-600 dark:text-gray-300">Log into your account and select the item you want to return. Choose your return reason and preferred resolution.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                        <span className="text-green-600 dark:text-green-400 font-semibold">2</span>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Print Return Label</h4>
                        <p className="text-gray-600 dark:text-gray-300">We'll email you a prepaid return shipping label. Print it and attach it to your return package.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                        <span className="text-green-600 dark:text-green-400 font-semibold">3</span>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Package & Ship</h4>
                        <p className="text-gray-600 dark:text-gray-300">Pack your item securely and drop it off at any authorized shipping location or schedule a pickup.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                        <span className="text-green-600 dark:text-green-400 font-semibold">4</span>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Processing & Refund</h4>
                        <p className="text-gray-600 dark:text-gray-300">Once we receive your return, we'll process it within 2-3 business days and issue your refund.</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'refunds' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CreditCard className="w-5 h-5 mr-2 text-green-500" />
                    Refund Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Refund Timeline</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Refunds are processed within 2-3 business days after we receive your return. The refund will be issued to your original payment method.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Refund Methods</h3>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                        Credit/Debit Card: 3-5 business days
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                        PayPal: 1-2 business days
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                        Store Credit: Instant
                      </li>
                    </ul>
                  </section>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'exchanges' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <RefreshCw className="w-5 h-5 mr-2 text-green-500" />
                    Exchange Options
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Size & Color Exchanges</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Need a different size or color? We offer free exchanges for the same item in different sizes or colors, subject to availability.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Exchange Process</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Select exchange when initiating your return. We'll ship your new item as soon as we receive your return, often on the same day.
                    </p>
                  </section>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Truck className="w-5 h-5 mr-2 text-green-500" />
                    Return Shipping Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Free Return Shipping</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We provide free return shipping labels for all eligible returns within the US. International returns may have different policies.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Shipping Carriers</h3>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                        UPS Ground
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                        FedEx Ground
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                        USPS Priority Mail
                      </li>
                    </ul>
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