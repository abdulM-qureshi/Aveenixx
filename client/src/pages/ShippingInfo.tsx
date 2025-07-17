import { useState } from 'react';
import { 
  Truck, 
  Package, 
  Globe, 
  Clock, 
  MapPin,
  CheckCircle,
  AlertTriangle,
  Mail,
  Phone,
  Zap,
  Shield,
  CreditCard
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

  // Sub-navigation component
  const shippingNavigation = (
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

  const shippingOptions = [
    {
      icon: Truck,
      title: "Standard Shipping",
      description: "Free shipping on orders over $50. Delivery in 5-7 business days",
      info: "Free over $50",
      action: "Learn More"
    },
    {
      icon: Zap,
      title: "Express Shipping",
      description: "Fast delivery in 2-3 business days for urgent orders",
      info: "$9.99 flat rate",
      action: "Select Option"
    },
    {
      icon: Package,
      title: "Overnight Shipping",
      description: "Next business day delivery for time-sensitive orders",
      info: "$19.99 flat rate",
      action: "Select Option"
    },
    {
      icon: Shield,
      title: "Premium Shipping",
      description: "White-glove delivery with insurance and signature confirmation",
      info: "$29.99 flat rate",
      action: "Select Option"
    }
  ];

  const shippingZones = [
    {
      zone: "Zone 1 - Local",
      description: "Within 50 miles of our fulfillment centers",
      timeframe: "1-2 business days"
    },
    {
      zone: "Zone 2 - Regional",
      description: "Within 200 miles of our fulfillment centers",
      timeframe: "2-3 business days"
    },
    {
      zone: "Zone 3 - National",
      description: "Anywhere within the continental United States",
      timeframe: "3-5 business days"
    },
    {
      zone: "Zone 4 - Remote",
      description: "Alaska, Hawaii, and remote areas",
      timeframe: "5-7 business days"
    }
  ];

  return (
    <MainEcommerceLayout 
      subtitle="Shipping Information"
      showSearch={false}
      showEcommerceActions={false}
      showProductCategories={false}
      customSubNavContent={shippingNavigation}
    >
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 8%, transparent)' }}></div>
        <div className="absolute inset-0 bg-gradient-to-r" style={{ background: `linear-gradient(to right, color-mix(in srgb, var(--primary-color) 5%, transparent), color-mix(in srgb, var(--primary-color) 10%, transparent))` }}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="p-3 rounded-full backdrop-blur-sm border" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 15%, rgba(255, 255, 255, 0.1))', borderColor: 'color-mix(in srgb, var(--primary-color) 30%, rgba(255, 255, 255, 0.3))' }}>
                <Truck className="w-8 h-8" style={{ color: 'var(--primary-color)' }} />
              </div>
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Shipping Information & Policies
            </h1>
            <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
              Fast, reliable shipping options to get your orders delivered quickly and safely. Learn about our shipping policies and track your orders.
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

          {activeTab === 'shipping' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Truck className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                    Shipping Policy Overview
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Fast & Reliable Shipping</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We're committed to getting your orders to you quickly and safely. Our shipping partners include major carriers to ensure reliable delivery nationwide.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Shipping Carriers</h3>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        UPS: Ground, Next Day, and 2-Day delivery
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        FedEx: Express and Ground services
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        USPS: Priority Mail and Express
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        DHL: International express shipping
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Processing Time</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Orders are typically processed within 1-2 business days. Orders placed on weekends or holidays will be processed the next business day.
                    </p>
                  </section>
                </CardContent>
              </Card>

              {/* Shipping Options */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Package className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                    Available Shipping Options
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {shippingOptions.map((option, index) => {
                      const Icon = option.icon;
                      return (
                        <div key={index} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow">
                          <div className="flex items-start space-x-3">
                            <div className="p-2 rounded-lg" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)' }}>
                              <Icon className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold mb-1">{option.title}</h4>
                              <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{option.description}</p>
                              <div className="text-sm font-medium mb-3" style={{ color: 'var(--primary-color)' }}>{option.info}</div>
                              <Button size="sm" className="text-white" style={{ backgroundColor: 'var(--primary-color)' }}>
                                {option.action}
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
                    Shipping Support Contact
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-2">Shipping Support</h4>
                      <p className="text-gray-600 dark:text-gray-300 mb-2">
                        <Mail className="w-4 h-4 inline mr-2" style={{ color: 'var(--primary-color)' }} />
                        shipping@aveenix.com
                      </p>
                      <p className="text-gray-600 dark:text-gray-300">
                        <Phone className="w-4 h-4 inline mr-2" style={{ color: 'var(--primary-color)' }} />
                        +1 (555) 567-8901
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Order Tracking</h4>
                      <p className="text-gray-600 dark:text-gray-300 mb-2">
                        <MapPin className="w-4 h-4 inline mr-2" style={{ color: 'var(--primary-color)' }} />
                        Track Your Order
                      </p>
                      <p className="text-gray-600 dark:text-gray-300">
                        <Mail className="w-4 h-4 inline mr-2" style={{ color: 'var(--primary-color)' }} />
                        tracking@aveenix.com
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'options' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Package className="w-5 h-5 mr-2 text-orange-500" />
                    Shipping Options & Pricing
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Standard Shipping</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Free standard shipping on orders over $50. Delivery typically takes 5-7 business days within the continental US.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Express Shipping</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Express shipping available for $9.99 flat rate. Delivery in 2-3 business days to most locations.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Overnight Shipping</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Next business day delivery available for $19.99. Order by 2 PM ET for next day delivery.
                    </p>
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
                    <Globe className="w-5 h-5 mr-2 text-orange-500" />
                    Shipping Zones & Delivery Times
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Delivery Zones</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We ship nationwide with different delivery times based on your location relative to our fulfillment centers.
                    </p>
                  </section>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {shippingZones.map((zone, index) => (
                      <div key={index} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">{zone.zone}</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{zone.description}</p>
                          </div>
                          <div className="flex items-center">
                            <span className="text-sm font-medium text-orange-600 dark:text-orange-400">{zone.timeframe}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'tracking' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MapPin className="w-5 h-5 mr-2 text-orange-500" />
                    Order Tracking Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Tracking Your Order</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Once your order ships, you'll receive a tracking number via email. You can track your package using our tracking tool or directly with the carrier.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Tracking Updates</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Tracking information is updated regularly and may take 24-48 hours to appear in the system after shipping.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Delivery Confirmation</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      You'll receive a delivery confirmation email when your package is successfully delivered.
                    </p>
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
                    <Globe className="w-5 h-5 mr-2 text-orange-500" />
                    International Shipping
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">International Delivery</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We ship to over 200 countries worldwide. International shipping times vary by destination and shipping method selected.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Customs & Duties</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      International orders may be subject to customs duties and taxes. These charges are not included in the order total and are the responsibility of the recipient.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Restrictions</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Certain products may be restricted from international shipping due to customs regulations or carrier limitations.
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