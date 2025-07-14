import { useState } from 'react';
import { 
  Store, 
  Package, 
  CreditCard, 
  Users, 
  Settings,
  Mail,
  Phone,
  Globe,
  MessageSquare,
  Search,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  MapPin,
  Send,
  Headphones,
  ShoppingBag,
  TrendingUp,
  Award,
  Shield,
  CheckCircle,
  AlertTriangle,
  Clock,
  Truck
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

export default function SellerPolicy() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    category: 'seller'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState('seller');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

  const tabs = [
    { id: 'seller', label: 'Seller Guidelines', icon: Store },
    { id: 'registration', label: 'Registration', icon: Users },
    { id: 'listing', label: 'Product Listing', icon: Package },
    { id: 'fees', label: 'Fees & Payments', icon: CreditCard },
    { id: 'performance', label: 'Performance', icon: TrendingUp }
  ];

  const sellerMethods = [
    {
      icon: Store,
      title: "Seller Registration",
      description: "Start your seller journey with our comprehensive onboarding process",
      info: "Get started in minutes",
      action: "Register Now"
    },
    {
      icon: Phone,
      title: "Seller Support",
      description: "Talk to our seller success team for guidance and assistance",
      info: "+1 (555) 789-0123",
      action: "Call Now"
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "Send us your seller questions and get expert assistance",
      info: "sellers@aveenix.com",
      action: "Send Email"
    },
    {
      icon: MessageSquare,
      title: "Live Chat",
      description: "Chat with our seller specialists for real-time support",
      info: "Available 24/7",
      action: "Start Chat"
    }
  ];

  const businessHours = [
    { day: "Monday - Friday", hours: "8:00 AM - 8:00 PM EST" },
    { day: "Saturday", hours: "9:00 AM - 6:00 PM EST" },
    { day: "Sunday", hours: "10:00 AM - 5:00 PM EST" }
  ];

  const offices = [
    {
      id: 'main',
      name: 'Seller Support Center',
      address: '123 Commerce Street, Business City, NY 10001',
      phone: '+1 (555) 789-0123',
      email: 'sellers@aveenix.com',
      hours: 'Mon-Fri: 8AM-8PM, Sat: 9AM-6PM, Sun: 10AM-5PM'
    },
    {
      id: 'west',
      name: 'West Coast Sellers',
      address: '456 Marketplace Ave, Los Angeles, CA 90210',
      phone: '+1 (555) 987-0123',
      email: 'west.sellers@aveenix.com',
      hours: 'Mon-Fri: 8AM-8PM, Sat: 9AM-6PM, Sun: 10AM-5PM'
    },
    {
      id: 'south',
      name: 'Southern Seller Hub',
      address: '789 Vendor Road, Austin, TX 78701',
      phone: '+1 (555) 456-0123',
      email: 'south.sellers@aveenix.com',
      hours: 'Mon-Fri: 8AM-8PM, Sat: 9AM-6PM, Sun: 10AM-5PM'
    }
  ];

  const faqData = [
    {
      id: '1',
      question: 'How do I register as a seller on Aveenix?',
      answer: 'Visit the Seller Registration page and provide your business information including company name, contact details, and tax ID number. Complete the verification process to start selling.'
    },
    {
      id: '2',
      question: 'What fees does Aveenix charge sellers?',
      answer: 'Aveenix charges a competitive commission on each sale, plus payment processing fees. There are no monthly fees or listing fees for most categories. See our fee structure for detailed pricing.'
    },
    {
      id: '3',
      question: 'How do I list products on Aveenix?',
      answer: 'Use your Seller Dashboard to create product listings with high-quality images, detailed descriptions, and accurate pricing. You can choose between "Buy Now" or auction-style listings.'
    },
    {
      id: '4',
      question: 'What payment methods can I accept?',
      answer: 'Aveenix supports multiple payment methods including credit/debit cards, PayPal, and other secure payment gateways. All payments are processed securely through our platform.'
    },
    {
      id: '5',
      question: 'How do I handle shipping and returns?',
      answer: 'Set up your shipping methods and rates in your seller settings. Create clear return and refund policies that align with Aveenix guidelines. You can offer various shipping options to customers.'
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log('Seller form submitted:', formData);
    setIsSubmitting(false);
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
      category: 'seller'
    });
  };

  const filteredFAQs = faqData.filter(faq =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <MainEcommerceLayout 
      showSearch={false} 
      showEcommerceActions={false} 
      showProductCategories={false}
      subtitle="Sellers"
    >
      
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-purple-600 via-indigo-600 to-purple-800 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-indigo-600/20"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="p-4 bg-white/20 rounded-full backdrop-blur-sm border border-white/30">
                <Store className="w-10 h-10 text-white" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Seller Guidelines & Policies
            </h1>
            <p className="text-lg md:text-xl text-purple-100 mb-8 max-w-3xl mx-auto">
              Everything you need to know about selling on Aveenix. From registration to optimization, we've got you covered.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => setActiveTab('seller')}
                className="bg-white text-purple-600 hover:bg-purple-50 px-8 py-4 text-lg font-medium shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                <Store className="w-5 h-5 mr-2" />
                Start Selling
              </Button>
              <Button 
                variant="outline"
                onClick={() => setActiveTab('contact')}
                className="border-white text-white hover:bg-white hover:text-purple-600 px-8 py-4 text-lg font-medium backdrop-blur-sm"
              >
                <Phone className="w-5 h-5 mr-2" />
                Contact Support
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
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
                        ? 'border-purple-500 text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20'
                        : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                    }`}
                  >
                    <Icon className="w-5 h-5 mr-2" />
                    {tab.label}
                  </button>
                );
              })}
              
              {/* Contact Tab */}
              <button
                onClick={() => setActiveTab('contact')}
                className={`flex items-center px-6 py-4 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
                  activeTab === 'contact'
                    ? 'border-purple-500 text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20'
                    : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                }`}
              >
                <MessageSquare className="w-5 h-5 mr-2" />
                Contact Us
              </button>
              
              {/* FAQ Tab */}
              <button
                onClick={() => setActiveTab('faq')}
                className={`flex items-center px-6 py-4 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
                  activeTab === 'faq'
                    ? 'border-purple-500 text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20'
                    : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                }`}
              >
                <HelpCircle className="w-5 h-5 mr-2" />
                FAQ
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24">
        <div className="space-y-10">
          
          {/* Seller Guidelines Tab */}
          {activeTab === 'seller' && (
            <div className="space-y-6">
              {/* Seller Methods */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {sellerMethods.map((method, index) => {
                  const Icon = method.icon;
                  return (
                    <Card key={index} className="hover:shadow-lg transition-shadow duration-200 border-l-4 border-l-purple-500">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                            <Icon className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{method.title}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{method.description}</p>
                            <div className="text-sm font-medium text-purple-600 dark:text-purple-400 mb-3">{method.info}</div>
                            <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-white">
                              {method.action}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {/* Statistics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="text-center p-6 bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">50K+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Active Sellers</div>
                </Card>
                <Card className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Package className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">2M+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Products Listed</div>
                </Card>
                <Card className="text-center p-6 bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">95%</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Success Rate</div>
                </Card>
                <Card className="text-center p-6 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20">
                  <div className="w-12 h-12 bg-orange-100 dark:bg-orange-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">24/7</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Support</div>
                </Card>
              </div>

              {/* Seller Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Store className="w-5 h-5 mr-2 text-purple-500" />
                    Getting Started as a Seller
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Create Your Aveenix Account</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Register for a new seller account by visiting our Seller Registration page. Provide essential business details including your company name, contact information, and tax ID number.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Set Up Your Store</h3>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-purple-500 mt-0.5" />
                        Choose a unique store name and upload your logo
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-purple-500 mt-0.5" />
                        Customize your store design with our branding tools
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-purple-500 mt-0.5" />
                        Enter business hours and contact information
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-purple-500 mt-0.5" />
                        Set up return policies and shipping information
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Best Practices</h3>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                      <li className="flex items-start">
                        <Award className="w-4 h-4 mr-2 text-orange-500 mt-0.5" />
                        Provide excellent customer service
                      </li>
                      <li className="flex items-start">
                        <Award className="w-4 h-4 mr-2 text-orange-500 mt-0.5" />
                        Maintain accurate product descriptions
                      </li>
                      <li className="flex items-start">
                        <Award className="w-4 h-4 mr-2 text-orange-500 mt-0.5" />
                        Process orders quickly and efficiently
                      </li>
                      <li className="flex items-start">
                        <Award className="w-4 h-4 mr-2 text-orange-500 mt-0.5" />
                        Follow Aveenix guidelines and policies
                      </li>
                    </ul>
                  </section>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Registration Tab */}
          {activeTab === 'registration' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Users className="w-5 h-5 mr-2 text-purple-500" />
                    Seller Registration Process
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-purple-100 dark:bg-purple-800 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-purple-600 dark:text-purple-400">1</span>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">Sign Up</h3>
                        <p className="text-gray-600 dark:text-gray-300">
                          Register for a new seller account on Aveenix by visiting the Seller Registration page. This is your first step to becoming a successful seller.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-purple-100 dark:bg-purple-800 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-purple-600 dark:text-purple-400">2</span>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">Business Information</h3>
                        <p className="text-gray-600 dark:text-gray-300">
                          Provide essential details such as your company name, contact information, and tax ID number. This information helps us verify your business.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-purple-100 dark:bg-purple-800 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-purple-600 dark:text-purple-400">3</span>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">Verification</h3>
                        <p className="text-gray-600 dark:text-gray-300">
                          Complete our verification process to ensure your account meets our security standards and compliance requirements.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-purple-100 dark:bg-purple-800 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-purple-600 dark:text-purple-400">4</span>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">Start Selling</h3>
                        <p className="text-gray-600 dark:text-gray-300">
                          Once approved, you can immediately start listing products and managing your store through the Seller Dashboard.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Listing Tab */}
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
                    <h3 className="text-lg font-semibold mb-3">Creating Product Listings</h3>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-purple-500 mt-0.5" />
                        Create detailed product listings with high-quality images
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-purple-500 mt-0.5" />
                        Write clear, accurate descriptions and pricing
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-purple-500 mt-0.5" />
                        Include relevant shipping fees and promotional offers
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-purple-500 mt-0.5" />
                        Choose between "Buy Now" or auction-style listings
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Listing Types</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 border border-purple-200 dark:border-purple-700 rounded-lg">
                        <h4 className="font-semibold text-purple-600 dark:text-purple-400 mb-2">Buy Now Listings</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Fixed-price listings for immediate purchases. Best for standard products with established pricing.</p>
                      </div>
                      <div className="p-4 border border-purple-200 dark:border-purple-700 rounded-lg">
                        <h4 className="font-semibold text-purple-600 dark:text-purple-400 mb-2">Auction Listings</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Set start price, reserve price, and auction duration. Great for unique or collectible items.</p>
                      </div>
                    </div>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Managing Your Listings</h3>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                      <li className="flex items-start">
                        <Settings className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                        Track and update listings from your Seller Dashboard
                      </li>
                      <li className="flex items-start">
                        <Settings className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                        Receive notifications about bids and listing updates
                      </li>
                      <li className="flex items-start">
                        <Settings className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                        Use mobile apps to manage listings on the go
                      </li>
                    </ul>
                  </section>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Fees Tab */}
          {activeTab === 'fees' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CreditCard className="w-5 h-5 mr-2 text-purple-500" />
                    Fees & Payment Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Payment Methods</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Configure payment options like credit/debit cards, PayPal, and other supported gateways. Ensure your payment methods meet Aveenix's security standards.
                    </p>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                        Credit and debit card processing
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                        PayPal integration
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                        Bank transfer options
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                        Secure transaction processing
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Fee Structure</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                        <h4 className="font-semibold text-purple-600 dark:text-purple-400 mb-2">Listing Fees</h4>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Free</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">No monthly fees or listing costs</p>
                      </div>
                      <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                        <h4 className="font-semibold text-purple-600 dark:text-purple-400 mb-2">Commission</h4>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">3-8%</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Competitive rates by category</p>
                      </div>
                      <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                        <h4 className="font-semibold text-purple-600 dark:text-purple-400 mb-2">Payment Processing</h4>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">2.9%</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Standard processing rates</p>
                      </div>
                    </div>
                  </section>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Performance Tab */}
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
                    <h3 className="text-lg font-semibold mb-3">Order Fulfillment</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Process orders quickly and keep customers updated on their order status via Aveenix's order management system.
                    </p>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                      <li className="flex items-start">
                        <Clock className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                        Ship orders within 1-2 business days
                      </li>
                      <li className="flex items-start">
                        <Truck className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                        Provide tracking information promptly
                      </li>
                      <li className="flex items-start">
                        <MessageSquare className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                        Communicate proactively with buyers
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Customer Service Excellence</h3>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                        Respond to customer inquiries within 24 hours
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                        Maintain professional communication
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                        Resolve issues promptly and fairly
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                        Follow up on customer satisfaction
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Analytics and Optimization</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Use Aveenix's analytics dashboard to track sales, customer behavior, and key metrics. Optimize your strategies based on performance data.
                    </p>
                  </section>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Contact Tab */}
          {activeTab === 'contact' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Contact Form */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <div className="p-2 bg-purple-100 dark:bg-purple-800 rounded-lg mr-3">
                        <Send className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                      </div>
                      Send us a message
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="name">Full Name</Label>
                          <Input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email Address</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>
                      
                      <div>
                        <Label htmlFor="category">Seller Category</Label>
                        <select
                          id="category"
                          name="category"
                          value={formData.category}
                          onChange={handleInputChange}
                          className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                          <option value="seller">General Seller</option>
                          <option value="registration">Registration Help</option>
                          <option value="listing">Listing Issues</option>
                          <option value="payments">Payment Questions</option>
                          <option value="performance">Performance Support</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div>
                        <Label htmlFor="subject">Subject</Label>
                        <Input
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="message">Message</Label>
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          rows={4}
                          className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          required
                        />
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full bg-purple-600 hover:bg-purple-700" 
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                {/* Quick Contact Info */}
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Business Hours</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {businessHours.map((schedule, index) => (
                          <div key={index} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <span className="font-medium text-gray-900 dark:text-white">{schedule.day}</span>
                            <span className="text-gray-600 dark:text-gray-400">{schedule.hours}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Seller Support Centers</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {offices.map((office) => (
                          <div key={office.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{office.name}</h3>
                            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                              <div className="flex items-center">
                                <MapPin className="w-4 h-4 mr-2" />
                                {office.address}
                              </div>
                              <div className="flex items-center">
                                <Phone className="w-4 h-4 mr-2" />
                                {office.phone}
                              </div>
                              <div className="flex items-center">
                                <Mail className="w-4 h-4 mr-2" />
                                {office.email}
                              </div>
                              <div className="flex items-center">
                                <Clock className="w-4 h-4 mr-2" />
                                {office.hours}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )}

          {/* FAQ Tab */}
          {activeTab === 'faq' && (
            <div className="space-y-6">
              {/* FAQ Search */}
              <Card>
                <CardContent className="p-6">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      placeholder="Search seller frequently asked questions..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* FAQ Items */}
              <div className="space-y-4">
                {filteredFAQs.map((faq) => (
                  <Card key={faq.id} className="overflow-hidden">
                    <button
                      onClick={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
                      className="w-full p-6 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{faq.question}</h3>
                        {expandedFAQ === faq.id ? 
                          <ChevronUp className="w-5 h-5 text-gray-500" /> : 
                          <ChevronDown className="w-5 h-5 text-gray-500" />
                        }
                      </div>
                    </button>
                    {expandedFAQ === faq.id && (
                      <div className="px-6 pb-6">
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{faq.answer}</p>
                      </div>
                    )}
                  </Card>
                ))}
              </div>

              {filteredFAQs.length === 0 && (
                <Card>
                  <CardContent className="p-8 text-center">
                    <HelpCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 dark:text-gray-400">No FAQs found matching your search.</p>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {/* Department Contact Information */}
          <Card className="bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800">
            <CardHeader>
              <CardTitle className="flex items-center text-purple-800 dark:text-purple-200">
                <Headphones className="w-5 h-5 mr-2" />
                Seller Support Department
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-purple-100 dark:bg-purple-800 rounded-lg">
                    <Phone className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="font-medium text-purple-800 dark:text-purple-200">Phone</p>
                    <p className="text-sm text-purple-600 dark:text-purple-400">+1 (555) 789-0123</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-purple-100 dark:bg-purple-800 rounded-lg">
                    <Mail className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="font-medium text-purple-800 dark:text-purple-200">Email</p>
                    <p className="text-sm text-purple-600 dark:text-purple-400">sellers@aveenix.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-purple-100 dark:bg-purple-800 rounded-lg">
                    <Clock className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="font-medium text-purple-800 dark:text-purple-200">Hours</p>
                    <p className="text-sm text-purple-600 dark:text-purple-400">24/7 Support</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}