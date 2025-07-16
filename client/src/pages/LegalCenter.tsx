import { Shield, FileText, Scale, Users, Lock, Truck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';
import { useLocation } from 'wouter';

const legalDocuments = [
  {
    id: 'privacy-policy',
    title: 'Privacy Policy',
    description: 'Learn how we collect, use, and protect your personal information',
    icon: Shield,
    color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
    route: '/privacy-policy',
    lastUpdated: 'January 1, 2024'
  },
  {
    id: 'terms-of-service',
    title: 'Terms of Service',
    description: 'Our terms and conditions for using AVEENIX services',
    icon: FileText,
    color: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400',
    route: '/terms-of-service',
    lastUpdated: 'January 1, 2024'
  },
  {
    id: 'returns-policy',
    title: 'Returns Policy',
    description: 'Information about returns, refunds, and exchanges',
    icon: Scale,
    color: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
    route: '/returns',
    lastUpdated: 'January 1, 2024'
  },
  {
    id: 'seller-policy',
    title: 'Seller Policy',
    description: 'Guidelines and requirements for marketplace sellers',
    icon: Users,
    color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
    route: '/seller-policy',
    lastUpdated: 'January 1, 2024'
  },
  {
    id: 'security-policy',
    title: 'Security Policy',
    description: 'Our commitment to keeping your data safe and secure',
    icon: Lock,
    color: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400',
    route: '/security-policy',
    lastUpdated: 'January 1, 2024'
  },
  {
    id: 'shipping-info',
    title: 'Shipping Information',
    description: 'Shipping policies, rates, and delivery information',
    icon: Truck,
    color: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
    route: '/shipping-info',
    lastUpdated: 'January 1, 2024'
  }
];

export default function LegalCenter() {
  const [, setLocation] = useLocation();

  return (
    <MainEcommerceLayout 
      subtitle="Legal Center"
      showEcommerceActions={false}
      showProductCategories={false}
    >
      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full">
              <Scale className="w-8 h-8 text-gray-600 dark:text-gray-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Legal Center
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Access all legal documents and policies in one place
              </p>
            </div>
          </div>
        </div>

        {/* Legal Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {legalDocuments.map((doc) => {
            const IconComponent = doc.icon;
            return (
              <Card key={doc.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className={`p-2 rounded-lg ${doc.color}`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      Updated {doc.lastUpdated}
                    </span>
                  </div>
                  <CardTitle className="text-lg">{doc.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    {doc.description}
                  </p>
                  <Button
                    onClick={() => setLocation(doc.route)}
                    className="w-full"
                    variant="outline"
                  >
                    Read Document
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Access Section */}
        <div className="mt-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Quick Access</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Need Help?
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    Have questions about our policies or need legal assistance?
                  </p>
                  <Button
                    onClick={() => setLocation('/contact')}
                    variant="outline"
                    size="sm"
                  >
                    Contact Legal Team
                  </Button>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Report Issues
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    Report policy violations or security concerns
                  </p>
                  <Button
                    onClick={() => setLocation('/contact')}
                    variant="outline"
                    size="sm"
                  >
                    Report Issue
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer Notice */}
        <div className="mt-8 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
          <p className="text-sm text-amber-800 dark:text-amber-200">
            <strong>Legal Notice:</strong> These documents are legally binding. By using our services, you agree to these terms and policies. 
            Last updated: January 1, 2024
          </p>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}