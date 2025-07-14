import { useState } from 'react';
import { 
  Truck, 
  Package, 
  Globe, 
  Clock, 
  MapPin,
  CreditCard,
  AlertTriangle,
  CheckCircle,
  Mail,
  Phone,
  Zap,
  Shield
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

export default function ShippingInfo() {
  const [activeTab, setActiveTab] = useState('shipping');

  const tabs = [
    { id: 'shipping', label: 'Shipping Policy', icon: Truck },
    { id: 'options', label: 'Shipping Options', icon: Package },
    { id: 'zones', label: 'Shipping Zones', icon: Globe },
    { id: 'tracking', label: 'Order Tracking', icon: MapPin },
    { id: 'international', label: 'International', icon: Globe }
  ];

  const lastUpdated = "January 1, 2024";

  return (
    <MainEcommerceLayout subtitle="Shipping Policy">
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-orange-500 to-red-600 py-20">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
              <Truck className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Shipping Information
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Fast, reliable shipping options to get your orders delivered quickly and safely.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100">
                <MapPin className="w-5 h-5 mr-2" />
                Track Your Order
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900">
                <Phone className="w-5 h-5 mr-2" />
                Shipping Support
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
                          ? 'border-orange-500 text-orange-600 dark:text-orange-400'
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

            {activeTab === 'shipping' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Truck className="w-5 h-5 mr-2 text-orange-500" />
                      Shipping Policy Overview
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Our Shipping Commitment</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        AVEENIX is committed to delivering your orders quickly, safely, and cost-effectively. We offer multiple shipping options to meet your needs and provide full tracking visibility.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Processing Time</h3>
                      <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Standard items: 1-2 business days
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Custom or personalized items: 3-5 business days
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Electronics: 1-3 business days
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Bulk orders: 2-4 business days
                        </li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Shipping Carriers</h3>
                      <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                          UPS: Ground, Next Day, 2-Day delivery
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                          FedEx: Express and Ground services
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                          USPS: Priority Mail and Express
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                          DHL: International express shipping
                        </li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Free Shipping</h3>
                      <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg">
                        <p className="text-orange-800 dark:text-orange-200">
                          Free standard shipping on orders over $50 within the continental United States. Free shipping promotions may apply during special events.
                        </p>
                      </div>
                    </section>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'options' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Package className="w-5 h-5 mr-2 text-blue-500" />
                      Shipping Options
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Standard Shipping</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                          <h4 className="font-medium mb-2">Ground Shipping</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">5-7 business days</p>
                          <p className="text-sm text-gray-600 dark:text-gray-300">$5.99 - $9.99</p>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                          <h4 className="font-medium mb-2">Standard Shipping</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">3-5 business days</p>
                          <p className="text-sm text-gray-600 dark:text-gray-300">$7.99 - $12.99</p>
                        </div>
                      </div>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Expedited Shipping</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                          <h4 className="font-medium mb-2">Express Shipping</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">1-2 business days</p>
                          <p className="text-sm text-gray-600 dark:text-gray-300">$14.99 - $24.99</p>
                        </div>
                        <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
                          <h4 className="font-medium mb-2">Overnight Shipping</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">Next business day</p>
                          <p className="text-sm text-gray-600 dark:text-gray-300">$24.99 - $39.99</p>
                        </div>
                      </div>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Special Services</h3>
                      <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                        <li className="flex items-start">
                          <Zap className="w-4 h-4 mr-2 text-yellow-500 mt-0.5" />
                          Same-day delivery available in select metropolitan areas
                        </li>
                        <li className="flex items-start">
                          <Shield className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Signature confirmation for high-value items
                        </li>
                        <li className="flex items-start">
                          <Package className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                          White glove delivery for furniture and appliances
                        </li>
                        <li className="flex items-start">
                          <Clock className="w-4 h-4 mr-2 text-purple-500 mt-0.5" />
                          Scheduled delivery appointments
                        </li>
                      </ul>
                    </section>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'zones' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Globe className="w-5 h-5 mr-2 text-green-500" />
                      Shipping Zones and Rates
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Domestic Shipping (United States)</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <span className="font-medium">Zone 1: West Coast</span>
                          <span className="text-sm text-gray-600 dark:text-gray-300">1-3 business days</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <span className="font-medium">Zone 2: Mountain & Central</span>
                          <span className="text-sm text-gray-600 dark:text-gray-300">2-4 business days</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <span className="font-medium">Zone 3: East Coast</span>
                          <span className="text-sm text-gray-600 dark:text-gray-300">3-5 business days</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <span className="font-medium">Zone 4: Alaska & Hawaii</span>
                          <span className="text-sm text-gray-600 dark:text-gray-300">5-7 business days</span>
                        </div>
                      </div>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">International Shipping</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                          <span className="font-medium">Canada & Mexico</span>
                          <span className="text-sm text-gray-600 dark:text-gray-300">5-10 business days</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                          <span className="font-medium">Europe & Australia</span>
                          <span className="text-sm text-gray-600 dark:text-gray-300">7-14 business days</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                          <span className="font-medium">Asia & South America</span>
                          <span className="text-sm text-gray-600 dark:text-gray-300">10-21 business days</span>
                        </div>
                      </div>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Shipping Restrictions</h3>
                      <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                        <li className="flex items-start">
                          <AlertTriangle className="w-4 h-4 mr-2 text-red-500 mt-0.5" />
                          Hazardous materials and batteries may have shipping restrictions
                        </li>
                        <li className="flex items-start">
                          <AlertTriangle className="w-4 h-4 mr-2 text-red-500 mt-0.5" />
                          Some items cannot be shipped to PO boxes or APO/FPO addresses
                        </li>
                        <li className="flex items-start">
                          <AlertTriangle className="w-4 h-4 mr-2 text-red-500 mt-0.5" />
                          Certain products may be restricted in international shipping
                        </li>
                      </ul>
                    </section>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'tracking' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <MapPin className="w-5 h-5 mr-2 text-purple-500" />
                      Order Tracking
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">Tracking Information</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Once your order ships, you'll receive a tracking number via email. Track your package in real-time through our website or the carrier's tracking system.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Tracking Updates</h3>
                      <div className="space-y-3">
                        <div className="flex items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <Package className="w-5 h-5 mr-3 text-blue-500" />
                          <div>
                            <p className="font-medium">Order Processed</p>
                            <p className="text-sm text-gray-600 dark:text-gray-300">Your order has been received and is being prepared</p>
                          </div>
                        </div>
                        <div className="flex items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <Truck className="w-5 h-5 mr-3 text-orange-500" />
                          <div>
                            <p className="font-medium">Shipped</p>
                            <p className="text-sm text-gray-600 dark:text-gray-300">Your package is on its way</p>
                          </div>
                        </div>
                        <div className="flex items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <MapPin className="w-5 h-5 mr-3 text-green-500" />
                          <div>
                            <p className="font-medium">Delivered</p>
                            <p className="text-sm text-gray-600 dark:text-gray-300">Package delivered to your address</p>
                          </div>
                        </div>
                      </div>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Delivery Options</h3>
                      <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Standard delivery to your doorstep
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Safe drop-off for secure packages
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Delivery to pickup locations
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                          Scheduled delivery windows
                        </li>
                      </ul>
                    </section>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'international' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Globe className="w-5 h-5 mr-2 text-red-500" />
                      International Shipping
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <section>
                      <h3 className="text-lg font-semibold mb-3">International Delivery</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        We ship to over 200 countries and territories worldwide. International shipping times vary by destination and selected service level.
                      </p>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Customs and Duties</h3>
                      <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                        <li className="flex items-start">
                          <AlertTriangle className="w-4 h-4 mr-2 text-orange-500 mt-0.5" />
                          Customs duties and taxes are the responsibility of the recipient
                        </li>
                        <li className="flex items-start">
                          <AlertTriangle className="w-4 h-4 mr-2 text-orange-500 mt-0.5" />
                          Some countries may have import restrictions on certain products
                        </li>
                        <li className="flex items-start">
                          <AlertTriangle className="w-4 h-4 mr-2 text-orange-500 mt-0.5" />
                          Packages may be subject to customs inspection and delays
                        </li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">International Shipping Rates</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <span className="font-medium">Express International</span>
                          <span className="text-sm text-gray-600 dark:text-gray-300">$29.99 - $79.99</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <span className="font-medium">Standard International</span>
                          <span className="text-sm text-gray-600 dark:text-gray-300">$19.99 - $49.99</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <span className="font-medium">Economy International</span>
                          <span className="text-sm text-gray-600 dark:text-gray-300">$14.99 - $29.99</span>
                        </div>
                      </div>
                    </section>

                    <section>
                      <h3 className="text-lg font-semibold mb-3">Documentation</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        All international shipments include proper customs documentation. We provide commercial invoices and any required certificates for your order.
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
                  Shipping Support Contact
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2">Shipping Department</h4>
                    <p className="text-gray-600 dark:text-gray-300 mb-2">
                      <Mail className="w-4 h-4 inline mr-2" />
                      shipping@aveenix.com
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      <Phone className="w-4 h-4 inline mr-2" />
                      +1 (555) 123-4567
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">International Support</h4>
                    <p className="text-gray-600 dark:text-gray-300 mb-2">
                      <Globe className="w-4 h-4 inline mr-2" />
                      Global Shipping Assistance
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      <Mail className="w-4 h-4 inline mr-2" />
                      international@aveenix.com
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