import { RotateCcw, Clock, Package, CheckCircle, AlertCircle, CreditCard } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ReturnsPolicy() {
  const returnSteps = [
    {
      step: 1,
      icon: <Package className="w-6 h-6" />,
      title: "Initiate Return",
      description: "Contact our support team or use your account dashboard to start a return request within 30 days of purchase."
    },
    {
      step: 2,
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Get Approval",
      description: "We'll review your request and provide return instructions and a prepaid shipping label if approved."
    },
    {
      step: 3,
      icon: <RotateCcw className="w-6 h-6" />,
      title: "Ship Item Back",
      description: "Package the item securely with all original accessories and ship using our provided label."
    },
    {
      step: 4,
      icon: <CreditCard className="w-6 h-6" />,
      title: "Receive Refund",
      description: "Once we receive and inspect the item, your refund will be processed within 5-7 business days."
    }
  ];

  const returnableItems = [
    "Unopened software licenses (within 30 days)",
    "Hardware accessories in original packaging",
    "Books and educational materials",
    "Promotional items and merchandise",
    "Subscription services (within first 30 days)"
  ];

  const nonReturnableItems = [
    "Used software licenses or digital downloads",
    "Customized or personalized items",
    "Perishable goods",
    "Items damaged by misuse",
    "Final sale or clearance items"
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <RotateCcw className="w-16 h-16 mx-auto text-blue-600 mb-6" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Returns & Refunds Policy
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Learn about our returns and refund process. We want you to be completely satisfied with your Aveenix experience.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Policy Overview */}
        <Card className="mb-12">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Our Return Promise</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">30-Day Window</h3>
                <p className="text-gray-600 dark:text-gray-400">Return most items within 30 days of purchase for a full refund.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Free Returns</h3>
                <p className="text-gray-600 dark:text-gray-400">We provide prepaid return shipping labels for eligible returns.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CreditCard className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Quick Refunds</h3>
                <p className="text-gray-600 dark:text-gray-400">Refunds processed within 5-7 business days of receiving your return.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Return Process */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            How to Return an Item
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {returnSteps.map((step) => (
              <Card key={step.step} className="text-center">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                    <div className="text-blue-600">
                      {step.icon}
                    </div>
                  </div>
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Returnable Items */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-green-700 dark:text-green-400">
                <CheckCircle className="w-5 h-5 mr-2" />
                What You Can Return
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {returnableItems.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 dark:text-gray-400">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Non-Returnable Items */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-red-700 dark:text-red-400">
                <AlertCircle className="w-5 h-5 mr-2" />
                What You Cannot Return
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {nonReturnableItems.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <AlertCircle className="w-4 h-4 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 dark:text-gray-400">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Policies */}
        <div className="space-y-8">
          {/* Return Conditions */}
          <Card>
            <CardHeader>
              <CardTitle>Return Conditions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Item Condition</h4>
                  <p className="text-gray-600 dark:text-gray-400 mb-3">
                    Items must be returned in their original condition with all accessories, manuals, and packaging. Used or damaged items may not be eligible for a full refund.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Time Limits</h4>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                    <li>• Physical products: 30 days from delivery date</li>
                    <li>• Digital products: 30 days from purchase date</li>
                    <li>• Subscription services: Cancel anytime, refund for unused portion</li>
                    <li>• Custom orders: 14 days from completion</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Proof of Purchase</h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    You must provide proof of purchase (order number, receipt, or confirmation email) to initiate a return.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Refund Process */}
          <Card>
            <CardHeader>
              <CardTitle>Refund Process</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Processing Time</h4>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                    <li>• Credit card refunds: 5-7 business days</li>
                    <li>• PayPal refunds: 3-5 business days</li>
                    <li>• Bank transfer refunds: 7-10 business days</li>
                    <li>• Store credit: Immediate upon return receipt</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Refund Method</h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    Refunds will be issued to the original payment method used for the purchase. If the original payment method is no longer available, we may issue store credit or contact you for alternative arrangements.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Partial Refunds</h4>
                  <p className="text-gray-600 dark:text-gray-400 mb-3">
                    In some cases, partial refunds may be offered for:
                  </p>
                  <ul className="space-y-1 text-gray-600 dark:text-gray-400">
                    <li>• Items returned without original packaging</li>
                    <li>• Items with signs of use beyond testing</li>
                    <li>• Items returned after the standard return period</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Exchanges */}
          <Card>
            <CardHeader>
              <CardTitle>Exchanges</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-gray-600 dark:text-gray-400">
                  We currently do not offer direct exchanges. To exchange an item:
                </p>
                <ol className="space-y-2 text-gray-600 dark:text-gray-400 list-decimal list-inside">
                  <li>Return the original item following our return process</li>
                  <li>Once the return is processed and refunded</li>
                  <li>Place a new order for the desired item</li>
                </ol>
                <p className="text-gray-600 dark:text-gray-400">
                  This ensures you receive the correct item and proper tracking for your new order.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* International Returns */}
          <Card>
            <CardHeader>
              <CardTitle>International Returns</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-gray-600 dark:text-gray-400">
                  International customers are responsible for return shipping costs unless the item was defective or incorrectly shipped. Returns may be subject to customs duties and taxes in your country.
                </p>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Important Notes:</h4>
                  <ul className="space-y-1 text-gray-600 dark:text-gray-400">
                    <li>• Contact us before shipping to get return authorization</li>
                    <li>• Use trackable shipping methods</li>
                    <li>• Include all customs documentation</li>
                    <li>• Allow additional processing time for international returns</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact for Returns */}
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900 dark:to-purple-900 border-blue-200 dark:border-blue-700">
            <CardContent className="p-8 text-center">
              <RotateCcw className="w-12 h-12 mx-auto text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Need Help with a Return?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Our customer service team is here to help make your return process as smooth as possible.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Contact Support
                </a>
                <a
                  href="/account"
                  className="inline-flex items-center px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900 transition-colors"
                >
                  Access Your Account
                </a>
              </div>
              <div className="mt-6 text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <p><strong>Email:</strong> returns@aveenix.com</p>
                <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                <p><strong>Hours:</strong> Monday-Friday 9AM-6PM EST</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}