import { useState } from 'react';
import { 
  RotateCcw, 
  Package, 
  Clock, 
  CheckCircle, 
  Truck,
  CreditCard,
  AlertTriangle,
  Mail,
  Phone,
  Globe,
  ArrowLeft,
  RefreshCw
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

export default function Returns() {
  const [activeTab, setActiveTab] = useState('returns');

  const tabs = [
    { id: 'returns', label: 'Returns Policy', icon: RotateCcw },
    { id: 'process', label: 'Return Process', icon: Package },
    { id: 'refunds', label: 'Refunds', icon: CreditCard },
    { id: 'exchanges', label: 'Exchanges', icon: RefreshCw },
    { id: 'shipping', label: 'Return Shipping', icon: Truck }
  ];

  const lastUpdated = "January 1, 2024";

  return (
    <MainEcommerceLayout 
      subtitle="Returns Policy"
      showSearch={false}
      showEcommerceActions={false}
      showProductCategories={false}
    >
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-green-500 to-teal-600 py-20">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
              <RotateCcw className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Returns Policy
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Easy returns and exchanges. Your satisfaction is our priority.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100">
                <Package className="w-5 h-5 mr-2" />
                Start Return Request
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900">
                <Phone className="w-5 h-5 mr-2" />
                Contact Support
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
                          ? 'border-green-500 text-green-600 dark:text-green-400'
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

            {activeTab === 'returns' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <RotateCcw className="w-5 h-5 mr-2 text-green-500" />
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
                      <h3 className="text-lg font-semibold mb-3">Eligible Items</h3>
                      <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Unopened electronics with original packaging
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Clothing with tags attached
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Home goods in original condition
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Books and media in resalable condition
                        </li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Non-Returnable Items</h3>
                      <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                        <li className="flex items-start">
                          <AlertTriangle className="w-4 h-4 mr-2 text-red-500 mt-0.5" />
                          Personalized or custom items
                        </li>
                        <li className="flex items-start">
                          <AlertTriangle className="w-4 h-4 mr-2 text-red-500 mt-0.5" />
                          Perishable goods and consumables
                        </li>
                        <li className="flex items-start">
                          <AlertTriangle className="w-4 h-4 mr-2 text-red-500 mt-0.5" />
                          Digital downloads and software
                        </li>
                        <li className="flex items-start">
                          <AlertTriangle className="w-4 h-4 mr-2 text-red-500 mt-0.5" />
                          Items damaged by misuse or normal wear
                        </li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Condition Requirements</h3>
                      <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                        <p className="text-green-800 dark:text-green-200">
                          Items must be returned in the same condition as received, with original packaging, accessories, and documentation included.
                        </p>
                      </div>
                    </section>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'process' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Package className="w-5 h-5 mr-2 text-blue-500" />
                      Return Process
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Step 1: Initiate Return</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Log into your account and navigate to "My Orders" to initiate a return request. Select the items you wish to return and provide a reason.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Step 2: Print Return Label</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Once your return is approved, you'll receive a prepaid return shipping label via email. Print this label and attach it to your return package.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Step 3: Package and Ship</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Pack your items securely in the original packaging or a suitable box. Drop off at any authorized shipping location or schedule a pickup.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Step 4: Track Your Return</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Use the tracking number provided to monitor your return shipment. You'll receive updates via email as we process your return.
                      </p>
                    </section>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'refunds' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <CreditCard className="w-5 h-5 mr-2 text-purple-500" />
                      Refund Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Processing Time</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Refunds are processed within 3-5 business days after we receive your returned item. You'll receive an email confirmation once the refund is initiated.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Refund Method</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Refunds are issued to the original payment method used for the purchase. Credit card refunds may take 3-7 business days to appear on your statement.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Partial Refunds</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        In some cases, partial refunds may be issued for items that are returned in less than perfect condition but still acceptable for resale.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Shipping Costs</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Original shipping costs are non-refundable unless the return is due to our error or a defective product.
                      </p>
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
                      <RefreshCw className="w-5 h-5 mr-2 text-orange-500" />
                      Exchange Policy
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Size and Color Exchanges</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Exchange items for a different size or color within 30 days of purchase. The item must be in original condition with tags attached.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Defective Item Exchanges</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        If you receive a defective item, we'll provide a free exchange or full refund. Contact us immediately for expedited processing.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Exchange Process</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Initiate an exchange request through your account. We'll send you a replacement item and provide a prepaid return label for the original.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Price Differences</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        If exchanging for a higher-priced item, you'll be charged the difference. If exchanging for a lower-priced item, you'll receive a refund for the difference.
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
                      <Truck className="w-5 h-5 mr-2 text-red-500" />
                      Return Shipping
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Free Return Shipping</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        We provide free return shipping labels for most returns within the United States. International returns may incur shipping charges.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Packaging Requirements</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Use the original packaging when possible. If not available, use a sturdy box with adequate padding to prevent damage during transit.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Shipping Carriers</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        We partner with major shipping carriers including UPS, FedEx, and USPS. Return labels will specify the appropriate carrier for your return.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">International Returns</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        International customers are responsible for return shipping costs unless the return is due to our error. Custom duties and taxes are non-refundable.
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
                  Return Support Contact
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2">Returns Department</h4>
                    <p className="text-gray-600 dark:text-gray-300 mb-2">
                      <Mail className="w-4 h-4 inline mr-2" />
                      returns@aveenix.com
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      <Phone className="w-4 h-4 inline mr-2" />
                      +1 (555) 123-4567
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Return Center Address</h4>
                    <p className="text-gray-600 dark:text-gray-300">
                      AVEENIX Returns Center<br />
                      789 Fulfillment Blvd<br />
                      Warehouse City, NY 10002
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