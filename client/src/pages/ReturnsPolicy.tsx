import { useState, useEffect } from 'react';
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
  RefreshCw,
  MessageSquare,
  ArrowRight,
  Users,
  Award,
  Zap,
  Shield,
  Search,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  MapPin,
  Send,
  Headphones
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

export default function ReturnsPolicy() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    category: 'returns'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState('returns');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

  const tabs = [
    { id: 'returns', label: 'Returns Policy', icon: RotateCcw },
    { id: 'process', label: 'Return Process', icon: Package },
    { id: 'refunds', label: 'Refunds', icon: CreditCard },
    { id: 'exchanges', label: 'Exchanges', icon: RefreshCw },
    { id: 'shipping', label: 'Return Shipping', icon: Truck }
  ];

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
      icon: MessageSquare,
      title: "Live Chat",
      description: "Chat with our returns specialists in real-time",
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
      name: 'Main Returns Center',
      address: '123 Return Street, Commerce City, NY 10001',
      phone: '+1 (555) 123-4567',
      email: 'returns@aveenix.com',
      hours: 'Mon-Fri: 8AM-8PM, Sat: 9AM-6PM, Sun: 10AM-5PM'
    },
    {
      id: 'west',
      name: 'West Coast Returns',
      address: '456 Exchange Ave, Los Angeles, CA 90210',
      phone: '+1 (555) 987-6543',
      email: 'west.returns@aveenix.com',
      hours: 'Mon-Fri: 8AM-8PM, Sat: 9AM-6PM, Sun: 10AM-5PM'
    },
    {
      id: 'south',
      name: 'Southern Returns Hub',
      address: '789 Refund Road, Austin, TX 78701',
      phone: '+1 (555) 456-7890',
      email: 'south.returns@aveenix.com',
      hours: 'Mon-Fri: 8AM-8PM, Sat: 9AM-6PM, Sun: 10AM-5PM'
    }
  ];

  const faqData = [
    {
      id: '1',
      question: 'How long do I have to return an item?',
      answer: 'You have 30 days from the date of delivery to return most items for a full refund or exchange. Items must be in original condition with all tags and packaging.'
    },
    {
      id: '2',
      question: 'What items cannot be returned?',
      answer: 'Personalized items, intimate apparel, perishable goods, digital downloads, and items used beyond normal try-on cannot be returned.'
    },
    {
      id: '3',
      question: 'How do I start a return?',
      answer: 'You can start a return online through your account, call our support line, or visit any of our return centers. We will provide you with a prepaid return label.'
    },
    {
      id: '4',
      question: 'When will I receive my refund?',
      answer: 'Refunds are processed within 3-5 business days after we receive your returned item. The refund will be credited to your original payment method.'
    },
    {
      id: '5',
      question: 'Can I exchange an item instead of returning it?',
      answer: 'Yes, we offer free exchanges for different sizes or colors of the same item. The exchange process is similar to returns but faster.'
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
    
    console.log('Returns form submitted:', formData);
    setIsSubmitting(false);
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
      category: 'returns'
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
      subtitle="Returns"
    >
      
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-green-600 via-teal-600 to-green-800 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-teal-600/20"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="p-4 bg-white/20 rounded-full backdrop-blur-sm border border-white/30">
                <RotateCcw className="w-10 h-10 text-white" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Easy Returns & Exchanges
            </h1>
            <p className="text-lg md:text-xl text-green-100 mb-8 max-w-3xl mx-auto">
              Hassle-free returns within 30 days. Your satisfaction is our priority with free return shipping and fast refunds.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => setActiveTab('returns')}
                className="bg-white text-green-600 hover:bg-green-50 px-8 py-4 text-lg font-medium shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                <Package className="w-5 h-5 mr-2" />
                Start Return
              </Button>
              <Button 
                variant="outline"
                onClick={() => setActiveTab('contact')}
                className="border-white text-white hover:bg-white hover:text-green-600 px-8 py-4 text-lg font-medium backdrop-blur-sm"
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
                        ? 'border-green-500 text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20'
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
                    ? 'border-green-500 text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20'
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
                    ? 'border-green-500 text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20'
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
          
          {/* Returns Policy Tab */}
          {activeTab === 'returns' && (
            <div className="space-y-6">
              {/* Returns Methods */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {returnsMethods.map((method, index) => {
                  const Icon = method.icon;
                  return (
                    <Card key={index} className="hover:shadow-lg transition-shadow duration-200 border-l-4 border-l-green-500">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                            <Icon className="w-6 h-6 text-green-600 dark:text-green-400" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{method.title}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{method.description}</p>
                            <div className="text-sm font-medium text-green-600 dark:text-green-400 mb-3">{method.info}</div>
                            <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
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
                <Card className="text-center p-6 bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">30 Days</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Return Window</div>
                </Card>
                <Card className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Truck className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Free</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Return Shipping</div>
                </Card>
                <Card className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CreditCard className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">3-5 Days</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Refund Processing</div>
                </Card>
                <Card className="text-center p-6 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20">
                  <div className="w-12 h-12 bg-orange-100 dark:bg-orange-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">98%</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Satisfaction Rate</div>
                </Card>
              </div>

              {/* Policy Details */}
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
                        Clothing and accessories with tags attached
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                        Home goods in original condition
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                        Books and media in sellable condition
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Non-Returnable Items</h3>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 mr-2 text-red-500 mt-0.5" />
                        Personalized or custom-made items
                      </li>
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 mr-2 text-red-500 mt-0.5" />
                        Intimate apparel and swimwear
                      </li>
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 mr-2 text-red-500 mt-0.5" />
                        Perishable goods and consumables
                      </li>
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 mr-2 text-red-500 mt-0.5" />
                        Digital downloads and software
                      </li>
                    </ul>
                  </section>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Process Tab */}
          {activeTab === 'process' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Package className="w-5 h-5 mr-2 text-green-500" />
                    Return Process Steps
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-green-600 dark:text-green-400">1</span>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">Request Return Authorization</h3>
                        <p className="text-gray-600 dark:text-gray-300">
                          Log into your account and navigate to your order history. Click "Return Item" next to the product you want to return.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-green-600 dark:text-green-400">2</span>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">Print Return Label</h3>
                        <p className="text-gray-600 dark:text-gray-300">
                          We'll email you a prepaid return shipping label. Print it out and attach it to your package.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-green-600 dark:text-green-400">3</span>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">Pack and Ship</h3>
                        <p className="text-gray-600 dark:text-gray-300">
                          Securely pack your item in its original packaging. Drop it off at any authorized shipping location.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-green-600 dark:text-green-400">4</span>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">Receive Refund</h3>
                        <p className="text-gray-600 dark:text-gray-300">
                          Once we receive and inspect your return, we'll process your refund within 3-5 business days.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Refunds Tab */}
          {activeTab === 'refunds' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CreditCard className="w-5 h-5 mr-2 text-green-500" />
                    Refund Process
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Processing Time</h3>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                        Credit card refunds: 3-5 business days
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                        PayPal refunds: 2-3 business days
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                        Bank transfer refunds: 5-7 business days
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                        Store credit: Immediate upon return receipt
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Refund Method</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Refunds will be issued to the original payment method used for the purchase. If the original payment method is no longer available, we may issue store credit or contact you for alternative arrangements.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Partial Refunds</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-3">
                      In some cases, partial refunds may be offered for:
                    </p>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 mr-2 text-orange-500 mt-0.5" />
                        Items returned without original packaging
                      </li>
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 mr-2 text-orange-500 mt-0.5" />
                        Items with signs of use beyond testing
                      </li>
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 mr-2 text-orange-500 mt-0.5" />
                        Items returned after the standard return period
                      </li>
                    </ul>
                  </section>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Exchanges Tab */}
          {activeTab === 'exchanges' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <RefreshCw className="w-5 h-5 mr-2 text-green-500" />
                    Exchange Process
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">How Exchanges Work</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We offer free exchanges for different sizes or colors of the same item. The exchange process is faster than returns since we ship the replacement item as soon as we receive your return.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Exchange Process</h3>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-green-600 dark:text-green-400">1</span>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Request Exchange</h4>
                          <p className="text-gray-600 dark:text-gray-300">
                            Contact us with your order number and specify the item you want to exchange and your preferred replacement.
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-green-600 dark:text-green-400">2</span>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Ship Original Item</h4>
                          <p className="text-gray-600 dark:text-gray-300">
                            We'll send you a prepaid return label. Ship the original item back to us using the provided label.
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-green-600 dark:text-green-400">3</span>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Receive Replacement</h4>
                          <p className="text-gray-600 dark:text-gray-300">
                            Once we receive your return, we'll immediately ship your replacement item at no additional cost.
                          </p>
                        </div>
                      </div>
                    </div>
                  </section>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Shipping Tab */}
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
                      We provide free return shipping labels for all eligible returns within the United States. Simply print the label and drop off your package at any authorized shipping location.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Shipping Partners</h3>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                        UPS - Drop off at any UPS location or schedule pickup
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                        FedEx - Drop off at FedEx locations or FedEx Office
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5" />
                        USPS - Drop off at post offices or schedule pickup
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">International Returns</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      International customers are responsible for return shipping costs unless the item was defective or incorrectly shipped. Please contact us before shipping to get return authorization and instructions.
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
                      <div className="p-2 bg-green-100 dark:bg-green-800 rounded-lg mr-3">
                        <Send className="w-5 h-5 text-green-600 dark:text-green-400" />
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
                        <Label htmlFor="category">Return Category</Label>
                        <select
                          id="category"
                          name="category"
                          value={formData.category}
                          onChange={handleInputChange}
                          className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        >
                          <option value="returns">General Returns</option>
                          <option value="refunds">Refund Issues</option>
                          <option value="exchanges">Exchange Requests</option>
                          <option value="damaged">Damaged Items</option>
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
                          className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          required
                        />
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full bg-green-600 hover:bg-green-700" 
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
                      <CardTitle>Return Centers</CardTitle>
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
                      placeholder="Search frequently asked questions..."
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
          <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
            <CardHeader>
              <CardTitle className="flex items-center text-green-800 dark:text-green-200">
                <Headphones className="w-5 h-5 mr-2" />
                Returns Department
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-green-100 dark:bg-green-800 rounded-lg">
                    <Phone className="w-4 h-4 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="font-medium text-green-800 dark:text-green-200">Phone</p>
                    <p className="text-sm text-green-600 dark:text-green-400">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-green-100 dark:bg-green-800 rounded-lg">
                    <Mail className="w-4 h-4 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="font-medium text-green-800 dark:text-green-200">Email</p>
                    <p className="text-sm text-green-600 dark:text-green-400">returns@aveenix.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-green-100 dark:bg-green-800 rounded-lg">
                    <Clock className="w-4 h-4 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="font-medium text-green-800 dark:text-green-200">Hours</p>
                    <p className="text-sm text-green-600 dark:text-green-400">24/7 Support</p>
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