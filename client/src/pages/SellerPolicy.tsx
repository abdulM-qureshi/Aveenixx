import { useState } from 'react';
import { 
  Store, 
  Package, 
  CreditCard, 
  Users, 
  TrendingUp,
  CheckCircle,
  Clock,
  Mail,
  Phone,
  Globe,
  Award,
  Shield,
  AlertTriangle,
  Truck,
  Settings
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

export default function SellerPolicy() {
  const [activeTab, setActiveTab] = useState('seller');

  const tabs = [
    { id: 'seller', label: 'Seller Guidelines', icon: Store },
    { id: 'registration', label: 'Registration', icon: Users },
    { id: 'listing', label: 'Product Listing', icon: Package },
    { id: 'fees', label: 'Fees & Payments', icon: CreditCard },
    { id: 'performance', label: 'Performance', icon: TrendingUp }
  ];

  const lastUpdated = "January 1, 2024";

  // Sub-navigation component
  const sellerNavigation = (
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

  const sellerMethods = [
    {
      icon: Store,
      title: "Seller Registration",
      description: "Start your seller journey with our comprehensive onboarding process",
      info: "Get started in minutes",
      action: "Register Now"
    },
    {
      icon: Award,
      title: "Seller Success Program",
      description: "Access tools and resources to grow your business on our platform",
      info: "Free for all sellers",
      action: "Learn More"
    },
    {
      icon: Shield,
      title: "Seller Protection",
      description: "Comprehensive protection against fraud and disputes",
      info: "Built-in protection",
      action: "View Details"
    },
    {
      icon: TrendingUp,
      title: "Performance Analytics",
      description: "Track your sales, reviews, and performance metrics",
      info: "Real-time insights",
      action: "View Dashboard"
    }
  ];

  const performanceMetrics = [
    {
      metric: "Order Defect Rate",
      description: "Percentage of orders with negative feedback, A-to-Z claims, or chargebacks",
      target: "< 1%"
    },
    {
      metric: "Late Shipment Rate",
      description: "Percentage of orders shipped after the expected ship date",
      target: "< 4%"
    },
    {
      metric: "Customer Service Rating",
      description: "Average rating based on customer service interactions",
      target: "> 4.5"
    },
    {
      metric: "Response Time",
      description: "Average time to respond to customer inquiries",
      target: "< 24 hours"
    }
  ];

  return (
    <MainEcommerceLayout 
      subtitle="Seller Policy"
      showSearch={false}
      showEcommerceActions={false}
      showProductCategories={false}
      customSubNavContent={sellerNavigation}
    >
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 8%, transparent)' }}></div>
        <div className="absolute inset-0 bg-gradient-to-r" style={{ background: `linear-gradient(to right, color-mix(in srgb, var(--primary-color) 5%, transparent), color-mix(in srgb, var(--primary-color) 10%, transparent))` }}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="p-3 rounded-full backdrop-blur-sm border" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 15%, rgba(255, 255, 255, 0.1))', borderColor: 'color-mix(in srgb, var(--primary-color) 30%, rgba(255, 255, 255, 0.3))' }}>
                <Store className="w-8 h-8" style={{ color: 'var(--primary-color)' }} />
              </div>
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Seller Guidelines & Policies
            </h1>
            <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
              Everything you need to know about selling on our marketplace. Start your journey as a successful seller today.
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

          {activeTab === 'seller' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Store className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                    Seller Guidelines Overview
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Welcome to Our Marketplace</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Our marketplace provides a platform for sellers to reach millions of customers worldwide. By following these guidelines, you'll build a successful business while providing excellent customer experience.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Key Requirements</h3>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        Valid business registration and tax information
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        High-quality product listings with accurate descriptions
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        Prompt order fulfillment and customer service
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        Compliance with all applicable laws and regulations
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Seller Success</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We're committed to helping you succeed. Our seller success team provides ongoing support, training resources, and tools to help you grow your business on our platform.
                    </p>
                  </section>
                </CardContent>
              </Card>

              {/* Seller Methods */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Package className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                    Seller Resources
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {sellerMethods.map((method, index) => {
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
                    Seller Support Contact
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-2">Seller Success Team</h4>
                      <p className="text-gray-600 dark:text-gray-300 mb-2">
                        <Mail className="w-4 h-4 inline mr-2" style={{ color: 'var(--primary-color)' }} />
                        sellers@aveenix.com
                      </p>
                      <p className="text-gray-600 dark:text-gray-300">
                        <Phone className="w-4 h-4 inline mr-2" style={{ color: 'var(--primary-color)' }} />
                        +1 (555) 789-0123
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Technical Support</h4>
                      <p className="text-gray-600 dark:text-gray-300 mb-2">
                        <Globe className="w-4 h-4 inline mr-2" style={{ color: 'var(--primary-color)' }} />
                        Seller Help Center
                      </p>
                      <p className="text-gray-600 dark:text-gray-300">
                        <Mail className="w-4 h-4 inline mr-2" style={{ color: 'var(--primary-color)' }} />
                        seller-support@aveenix.com
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'registration' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Users className="w-5 h-5 mr-2 text-purple-500" />
                    Registration Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Business Information</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      All sellers must provide valid business information including legal business name, address, and tax identification number.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Identity Verification</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We require identity verification for all sellers to ensure marketplace safety and security. This includes government-issued ID and proof of address.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Bank Account Setup</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      A valid bank account is required for payment processing. We support major banks and payment processors worldwide.
                    </p>
                  </section>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'listing' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Package className="w-5 h-5 mr-2 text-purple-500" />
                    Product Listing Guidelines
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Product Information</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      All product listings must include accurate titles, descriptions, images, and pricing. Misleading information is prohibited.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Image Requirements</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Product images must be high-quality, accurately represent the item, and meet our technical specifications (minimum 1000x1000 pixels).
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Prohibited Items</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Certain items are prohibited from our marketplace including counterfeit goods, hazardous materials, and items that violate intellectual property rights.
                    </p>
                  </section>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'fees' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CreditCard className="w-5 h-5 mr-2 text-purple-500" />
                    Fees & Payment Structure
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Commission Structure</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Our commission rates vary by category, typically ranging from 8-15% of the sale price. This includes payment processing and platform fees.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Payment Schedule</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Payments are processed weekly, typically within 3-5 business days after the order is marked as delivered and the return window has passed.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Additional Fees</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Additional fees may apply for premium services such as promoted listings, expedited review processes, or premium seller tools.
                    </p>
                  </section>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'performance' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-purple-500" />
                    Performance Standards
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Performance Metrics</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We monitor several key performance indicators to ensure sellers maintain high standards and provide excellent customer experience.
                    </p>
                  </section>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {performanceMetrics.map((metric, index) => (
                      <div key={index} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">{metric.metric}</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{metric.description}</p>
                          </div>
                          <div className="flex items-center">
                            <span className="text-sm font-medium text-purple-600 dark:text-purple-400">{metric.target}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Performance Consequences</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Sellers who consistently fail to meet performance standards may face account restrictions, reduced visibility, or account suspension.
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