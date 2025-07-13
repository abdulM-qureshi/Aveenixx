import { Truck, Clock, Package, Globe, MapPin, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ShippingInfo() {
  const shippingOptions = [
    {
      name: "Standard Shipping",
      icon: <Package className="w-6 h-6" />,
      time: "5-7 Business Days",
      cost: "Free on orders $50+",
      description: "Reliable delivery for most orders with tracking included."
    },
    {
      name: "Express Shipping",
      icon: <Truck className="w-6 h-6" />,
      time: "2-3 Business Days",
      cost: "$9.99",
      description: "Faster delivery for when you need your items quickly."
    },
    {
      name: "Overnight Shipping",
      icon: <Clock className="w-6 h-6" />,
      time: "Next Business Day",
      cost: "$19.99",
      description: "Next day delivery for urgent orders placed before 2 PM."
    },
    {
      name: "International Shipping",
      icon: <Globe className="w-6 h-6" />,
      time: "7-14 Business Days",
      cost: "Varies by location",
      description: "Worldwide delivery with customs handling included."
    }
  ];

  const shippingRegions = [
    {
      region: "United States",
      zones: [
        { zone: "Zone 1 (East Coast)", time: "1-2 days", states: "NY, NJ, PA, MA, CT, RI, VT, NH, ME, MD, DE, DC" },
        { zone: "Zone 2 (Central)", time: "2-3 days", states: "IL, IN, OH, MI, WI, MN, IA, MO, KY, TN, AL, MS" },
        { zone: "Zone 3 (West Coast)", time: "3-4 days", states: "CA, OR, WA, NV, AZ, UT, ID, MT, WY, CO, NM" },
        { zone: "Zone 4 (Remote)", time: "4-5 days", states: "AK, HI, PR, US Territories" }
      ]
    }
  ];

  const internationalCountries = [
    { country: "Canada", time: "7-10 days", cost: "$15.99" },
    { country: "United Kingdom", time: "10-14 days", cost: "$19.99" },
    { country: "European Union", time: "10-14 days", cost: "$19.99" },
    { country: "Australia", time: "14-21 days", cost: "$24.99" },
    { country: "Japan", time: "10-14 days", cost: "$22.99" },
    { country: "Other Countries", time: "14-28 days", cost: "Contact us" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <Truck className="w-16 h-16 mx-auto text-blue-600 mb-6" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Shipping Information
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Everything you need to know about shipping options, delivery times, and costs for your Aveenix orders.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Shipping Options */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Shipping Options
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {shippingOptions.map((option, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <div className="text-blue-600">
                      {option.icon}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {option.name}
                  </h3>
                  <div className="space-y-2 mb-4">
                    <div className="text-sm font-medium text-blue-600">
                      {option.time}
                    </div>
                    <div className="text-sm font-medium text-green-600">
                      {option.cost}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {option.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Free Shipping Banner */}
        <Card className="mb-16 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900 dark:to-blue-900 border-green-200 dark:border-green-700">
          <CardContent className="p-8 text-center">
            <Shield className="w-12 h-12 mx-auto text-green-600 mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Free Standard Shipping
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
              Enjoy free standard shipping on all orders over $50 within the United States.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 mb-2">$50+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Minimum order value</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 mb-2">5-7 Days</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Delivery timeframe</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 mb-2">Tracking</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Included with all orders</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Domestic Shipping Zones */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Domestic Shipping Zones
          </h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="w-5 h-5 mr-2" />
                United States Shipping Zones
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {shippingRegions[0].zones.map((zone, index) => (
                  <div key={index} className="border-b border-gray-200 dark:border-gray-700 last:border-b-0 pb-4 last:pb-0">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                      <h4 className="font-semibold text-gray-900 dark:text-white">{zone.zone}</h4>
                      <span className="text-sm font-medium text-blue-600">{zone.time} standard delivery</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{zone.states}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* International Shipping */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            International Shipping
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Globe className="w-5 h-5 mr-2" />
                  International Destinations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {internationalCountries.map((country, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">{country.country}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">{country.time}</div>
                      </div>
                      <div className="text-sm font-medium text-blue-600">{country.cost}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>International Shipping Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Customs & Duties</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      International shipments may be subject to customs duties, taxes, and fees determined by your country's customs authority. These charges are the responsibility of the recipient.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Restricted Items</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Some products may not be available for international shipping due to local regulations or restrictions. We'll notify you during checkout if any items cannot be shipped to your location.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Currency</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      All prices are displayed in USD. Your bank or payment provider may apply currency conversion fees for international transactions.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Processing Time */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Clock className="w-5 h-5 mr-2" />
              Order Processing
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Standard Processing</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  Most orders are processed within 1-2 business days after payment confirmation.
                </p>
                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  <li>• Digital products: Instant delivery</li>
                  <li>• Physical products: 1-2 business days</li>
                  <li>• Custom orders: 3-5 business days</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Expedited Processing</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  For rush orders, we offer same-day processing for an additional fee.
                </p>
                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  <li>• Available for in-stock items only</li>
                  <li>• Orders placed before 2 PM EST</li>
                  <li>• Additional $5.99 processing fee</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Holiday Processing</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  During peak seasons, processing times may be extended.
                </p>
                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  <li>• Black Friday/Cyber Monday: +1-2 days</li>
                  <li>• Holiday season: +2-3 days</li>
                  <li>• Check our homepage for current delays</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tracking & Updates */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle>Order Tracking</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-4">How to Track Your Order</h4>
                <ol className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex items-start">
                    <span className="flex-shrink-0 w-6 h-6 bg-blue-100 dark:bg-blue-900 text-blue-600 rounded-full flex items-center justify-center text-xs font-bold mr-3 mt-0.5">1</span>
                    <span>Check your email for the shipping confirmation with tracking number</span>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 w-6 h-6 bg-blue-100 dark:bg-blue-900 text-blue-600 rounded-full flex items-center justify-center text-xs font-bold mr-3 mt-0.5">2</span>
                    <span>Log into your Aveenix account and visit the "Orders" section</span>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 w-6 h-6 bg-blue-100 dark:bg-blue-900 text-blue-600 rounded-full flex items-center justify-center text-xs font-bold mr-3 mt-0.5">3</span>
                    <span>Click on your order to view detailed tracking information</span>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 w-6 h-6 bg-blue-100 dark:bg-blue-900 text-blue-600 rounded-full flex items-center justify-center text-xs font-bold mr-3 mt-0.5">4</span>
                    <span>Track your package directly on the carrier's website</span>
                  </li>
                </ol>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Delivery Notifications</h4>
                <div className="space-y-3">
                  <div className="flex items-center p-3 bg-green-50 dark:bg-green-900 rounded-lg">
                    <Package className="w-5 h-5 text-green-600 mr-3" />
                    <div>
                      <div className="text-sm font-medium text-green-900 dark:text-green-100">Order Shipped</div>
                      <div className="text-xs text-green-700 dark:text-green-300">Email with tracking number</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center p-3 bg-blue-50 dark:bg-blue-900 rounded-lg">
                    <Truck className="w-5 h-5 text-blue-600 mr-3" />
                    <div>
                      <div className="text-sm font-medium text-blue-900 dark:text-blue-100">Out for Delivery</div>
                      <div className="text-xs text-blue-700 dark:text-blue-300">SMS notification (optional)</div>
                    </div>
                  </div>

                  <div className="flex items-center p-3 bg-purple-50 dark:bg-purple-900 rounded-lg">
                    <Shield className="w-5 h-5 text-purple-600 mr-3" />
                    <div>
                      <div className="text-sm font-medium text-purple-900 dark:text-purple-100">Delivered</div>
                      <div className="text-xs text-purple-700 dark:text-purple-300">Confirmation email with delivery photo</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact for Shipping */}
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900 dark:to-purple-900 border-blue-200 dark:border-blue-700">
          <CardContent className="p-8 text-center">
            <Truck className="w-12 h-12 mx-auto text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Have Shipping Questions?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Our shipping specialists are here to help with any questions about delivery options, tracking, or international shipping.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Contact Shipping Support
              </a>
              <a
                href="/orders"
                className="inline-flex items-center px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900 transition-colors"
              >
                Track Your Order
              </a>
            </div>
            <div className="mt-6 text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <p><strong>Email:</strong> shipping@aveenix.com</p>
              <p><strong>Phone:</strong> +1 (555) 123-4567</p>
              <p><strong>Hours:</strong> Monday-Friday 8AM-8PM EST</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}