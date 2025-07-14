import { useState } from 'react';
import { 
  Store, 
  DollarSign, 
  Package, 
  Star, 
  TrendingUp,
  Users,
  AlertTriangle,
  CheckCircle,
  Clock,
  Mail,
  Phone,
  FileText,
  Shield
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

export default function SellerPolicy() {
  const [activeTab, setActiveTab] = useState('seller');

  const tabs = [
    { id: 'seller', label: 'Seller Policy', icon: Store },
    { id: 'registration', label: 'Registration', icon: Users },
    { id: 'listing', label: 'Product Listing', icon: Package },
    { id: 'fees', label: 'Fees & Payments', icon: DollarSign },
    { id: 'performance', label: 'Performance Standards', icon: TrendingUp }
  ];

  const lastUpdated = "January 1, 2024";

  return (
    <MainEcommerceLayout 
      subtitle="Seller Policy"
      showSearch={false}
      showEcommerceActions={false}
      showProductCategories={false}
    >
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-purple-500 to-indigo-600 py-20">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
              <Store className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Seller Policy
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Guidelines and requirements for selling on the AVEENIX platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100">
                <Store className="w-5 h-5 mr-2" />
                Start Selling
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900">
                <Phone className="w-5 h-5 mr-2" />
                Seller Support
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
                          ? 'border-purple-500 text-purple-600 dark:text-purple-400'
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

            {activeTab === 'seller' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Store className="w-5 h-5 mr-2 text-purple-500" />
                      Seller Policy Overview
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Welcome to AVEENIX Marketplace</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        AVEENIX provides a platform for sellers to reach customers worldwide. This policy outlines the requirements, guidelines, and expectations for all sellers on our platform.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Seller Responsibilities</h3>
                      <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Provide accurate product descriptions and images
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Maintain competitive pricing and inventory levels
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Process orders promptly and ship within specified timeframes
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Provide excellent customer service and support
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Comply with all applicable laws and regulations
                        </li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Prohibited Activities</h3>
                      <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                        <li className="flex items-start">
                          <AlertTriangle className="w-4 h-4 mr-2 text-red-500 mt-0.5" />
                          Selling counterfeit, stolen, or illegal products
                        </li>
                        <li className="flex items-start">
                          <AlertTriangle className="w-4 h-4 mr-2 text-red-500 mt-0.5" />
                          Manipulating reviews or ratings
                        </li>
                        <li className="flex items-start">
                          <AlertTriangle className="w-4 h-4 mr-2 text-red-500 mt-0.5" />
                          Circumventing platform policies or fees
                        </li>
                        <li className="flex items-start">
                          <AlertTriangle className="w-4 h-4 mr-2 text-red-500 mt-0.5" />
                          Engaging in fraudulent or deceptive practices
                        </li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Account Enforcement</h3>
                      <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                        <p className="text-purple-800 dark:text-purple-200">
                          Violations of our seller policy may result in warnings, account suspension, or permanent removal from the platform. We reserve the right to take action to protect our marketplace integrity.
                        </p>
                      </div>
                    </section>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'registration' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Users className="w-5 h-5 mr-2 text-blue-500" />
                      Seller Registration
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Eligibility Requirements</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        To become a seller on AVEENIX, you must be at least 18 years old, have a valid business license (if required), and provide accurate business information.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Required Documentation</h3>
                      <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Government-issued ID or passport
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Business registration documents (if applicable)
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Tax identification number
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Bank account information for payments
                        </li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Verification Process</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        All seller applications undergo a verification process that typically takes 1-3 business days. You'll receive email notifications about your application status.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Account Types</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Choose between Individual seller accounts for personal selling or Business accounts for commercial operations with additional features and higher selling limits.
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
                      <Package className="w-5 h-5 mr-2 text-green-500" />
                      Product Listing Guidelines
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Product Information</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Provide accurate, detailed product descriptions including specifications, dimensions, materials, and usage instructions. Use high-quality images from multiple angles.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Image Requirements</h3>
                      <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Minimum 1000x1000 pixels resolution
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          JPEG or PNG format
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          White or neutral background preferred
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          No watermarks or promotional text
                        </li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Pricing Guidelines</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Set competitive prices based on market research. Include all applicable taxes and fees. Promotional pricing must comply with our advertising guidelines.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Inventory Management</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Maintain accurate inventory levels and update stock quantities regularly. Set appropriate handling times for order processing and shipping.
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
                      <DollarSign className="w-5 h-5 mr-2 text-yellow-500" />
                      Fees and Payment Structure
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Selling Fees</h3>
                      <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Referral fee: 8-15% of item price (varies by category)
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Variable closing fee: $0.99 per item sold
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          FBA storage fees (if using fulfillment services)
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          High-volume seller discounts available
                        </li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Payment Schedule</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Payments are disbursed every 14 days via direct deposit or bank transfer. First payment may be held for 30 days for new sellers.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Payment Methods</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Supported payment methods include bank transfer, PayPal, and digital wallets. International sellers may have additional options available.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Fee Calculation</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Fees are calculated based on the total sale amount including shipping costs. Detailed fee breakdowns are provided in your seller dashboard.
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
                      <TrendingUp className="w-5 h-5 mr-2 text-red-500" />
                      Performance Standards
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Key Performance Metrics</h3>
                      <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                        <li className="flex items-start">
                          <Star className="w-4 h-4 mr-2 text-yellow-500 mt-0.5" />
                          Customer satisfaction: Maintain 4.3+ star rating
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Order defect rate: Less than 1% of orders
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          On-time delivery: 95% or higher
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Response time: Reply to messages within 24 hours
                        </li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Performance Monitoring</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Performance metrics are tracked continuously and reviewed monthly. Sellers receive performance reports and recommendations for improvement.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Performance Improvement</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Sellers not meeting performance standards receive support and guidance. Persistent performance issues may result in account restrictions or suspension.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Seller Rewards</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Top-performing sellers receive benefits including featured placement, reduced fees, and priority customer support.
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
                  Seller Support Contact
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2">Seller Support Team</h4>
                    <p className="text-gray-600 dark:text-gray-300 mb-2">
                      <Mail className="w-4 h-4 inline mr-2" />
                      sellers@aveenix.com
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      <Phone className="w-4 h-4 inline mr-2" />
                      +1 (555) 123-4567
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Business Development</h4>
                    <p className="text-gray-600 dark:text-gray-300 mb-2">
                      <Store className="w-4 h-4 inline mr-2" />
                      Partner with AVEENIX
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      <Mail className="w-4 h-4 inline mr-2" />
                      partnerships@aveenix.com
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