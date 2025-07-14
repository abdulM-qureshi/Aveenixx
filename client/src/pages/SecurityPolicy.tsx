import { useState } from 'react';
import { 
  Shield, 
  Lock, 
  CreditCard, 
  Globe, 
  Database,
  Mail,
  Phone,
  MessageSquare,
  Search,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  MapPin,
  Send,
  Headphones,
  Eye,
  UserCheck,
  AlertTriangle,
  CheckCircle,
  Clock,
  FileText,
  Key,
  Server,
  Zap
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

export default function SecurityPolicy() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    category: 'security'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState('security');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

  const tabs = [
    { id: 'security', label: 'Security Framework', icon: Shield },
    { id: 'data', label: 'Data Protection', icon: Database },
    { id: 'access', label: 'Access Control', icon: Lock },
    { id: 'incident', label: 'Incident Response', icon: AlertTriangle },
    { id: 'compliance', label: 'Compliance', icon: FileText }
  ];

  const securityMethods = [
    {
      icon: Shield,
      title: "SSL Encryption",
      description: "128-bit Secure Socket Layer protection for all data transmission",
      info: "PayPal verified certificate",
      action: "View Certificate"
    },
    {
      icon: Phone,
      title: "Security Support",
      description: "Report security issues or get assistance with account protection",
      info: "+1 (555) 234-5678",
      action: "Call Security"
    },
    {
      icon: Mail,
      title: "Security Team",
      description: "Contact our dedicated security team for urgent matters",
      info: "security@aveenix.com",
      action: "Send Email"
    },
    {
      icon: MessageSquare,
      title: "Live Security Chat",
      description: "Chat with our security specialists for immediate assistance",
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
      name: 'Security Operations Center',
      address: '123 Security Street, Cyber City, NY 10001',
      phone: '+1 (555) 234-5678',
      email: 'security@aveenix.com',
      hours: 'Mon-Fri: 8AM-8PM, Sat: 9AM-6PM, Sun: 10AM-5PM'
    },
    {
      id: 'west',
      name: 'West Coast Security',
      address: '456 Protection Ave, Los Angeles, CA 90210',
      phone: '+1 (555) 987-5678',
      email: 'west.security@aveenix.com',
      hours: 'Mon-Fri: 8AM-8PM, Sat: 9AM-6PM, Sun: 10AM-5PM'
    },
    {
      id: 'south',
      name: 'Southern Security Hub',
      address: '789 Safety Road, Austin, TX 78701',
      phone: '+1 (555) 456-5678',
      email: 'south.security@aveenix.com',
      hours: 'Mon-Fri: 8AM-8PM, Sat: 9AM-6PM, Sun: 10AM-5PM'
    }
  ];

  const faqData = [
    {
      id: '1',
      question: 'How is my personal information protected?',
      answer: 'We use 128-bit SSL encryption for all data transmission. Your information is encrypted before being sent over the internet and remains unreadable to any third party attempting to intercept it.'
    },
    {
      id: '2',
      question: 'What payment methods are secure?',
      answer: 'We accept PayPal, Stripe, and major credit cards. Both PayPal and Stripe offer traceable, secure transactions with the highest data security standards. We never store your credit card information directly.'
    },
    {
      id: '3',
      question: 'How do I report a security issue?',
      answer: 'Contact our security team immediately at security@aveenix.com or call +1 (555) 234-5678. For urgent matters, use our 24/7 live chat feature to reach our security specialists.'
    },
    {
      id: '4',
      question: 'Is my account information safe?',
      answer: 'Yes, we employ multiple layers of security including encrypted data storage, secure authentication, and regular security audits to protect your account information.'
    },
    {
      id: '5',
      question: 'What should I do if I suspect unauthorized access?',
      answer: 'Immediately change your password, contact our security team, and review your account activity. We will investigate any suspicious activity and take appropriate action to secure your account.'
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
    
    console.log('Security form submitted:', formData);
    setIsSubmitting(false);
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
      category: 'security'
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
      subtitle="Security"
    >
      
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-red-600 via-pink-600 to-red-800 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-pink-600/20"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="p-4 bg-white/20 rounded-full backdrop-blur-sm border border-white/30">
                <Shield className="w-10 h-10 text-white" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Security & Data Protection
            </h1>
            <p className="text-lg md:text-xl text-red-100 mb-8 max-w-3xl mx-auto">
              Your security is our top priority. Learn about our comprehensive security framework and data protection measures.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => setActiveTab('security')}
                className="bg-white text-red-600 hover:bg-red-50 px-8 py-4 text-lg font-medium shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                <Shield className="w-5 h-5 mr-2" />
                Security Overview
              </Button>
              <Button 
                variant="outline"
                onClick={() => setActiveTab('contact')}
                className="border-white text-white hover:bg-white hover:text-red-600 px-8 py-4 text-lg font-medium backdrop-blur-sm"
              >
                <Phone className="w-5 h-5 mr-2" />
                Contact Security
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
                        ? 'border-red-500 text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20'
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
                    ? 'border-red-500 text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20'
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
                    ? 'border-red-500 text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20'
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
          
          {/* Security Framework Tab */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              {/* Security Methods */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {securityMethods.map((method, index) => {
                  const Icon = method.icon;
                  return (
                    <Card key={index} className="hover:shadow-lg transition-shadow duration-200 border-l-4 border-l-red-500">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                            <Icon className="w-6 h-6 text-red-600 dark:text-red-400" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{method.title}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{method.description}</p>
                            <div className="text-sm font-medium text-red-600 dark:text-red-400 mb-3">{method.info}</div>
                            <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">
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
                <Card className="text-center p-6 bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20">
                  <div className="w-12 h-12 bg-red-100 dark:bg-red-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Lock className="w-6 h-6 text-red-600 dark:text-red-400" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">128-bit</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">SSL Encryption</div>
                </Card>
                <Card className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">24/7</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Security Monitoring</div>
                </Card>
                <Card className="text-center p-6 bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">99.9%</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Uptime Security</div>
                </Card>
                <Card className="text-center p-6 bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20">
                  <div className="w-12 h-12 bg-orange-100 dark:bg-orange-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <UserCheck className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">100%</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Verified Transactions</div>
                </Card>
              </div>

              {/* Security Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="w-5 h-5 mr-2 text-red-500" />
                    Our Security Commitment
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Data Encryption</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      At Aveenix, we take the security and privacy of your personal information very seriously. When you provide your personal information online, it is encrypted before being transmitted over the internet between your browser and our server.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">SSL Protection</h3>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-red-500 mt-0.5" />
                        128-bit Secure Socket Layer (SSL) connection
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-red-500 mt-0.5" />
                        SSL connection verified by signed certificate from PayPal
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-red-500 mt-0.5" />
                        Data remains unreadable to third parties during transit
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-red-500 mt-0.5" />
                        Certified authenticity and data integrity
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Payment Security</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We offer secure payment processing through PayPal and Stripe, ensuring your financial information is protected with industry-leading security standards.
                    </p>
                  </section>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Data Protection Tab */}
          {activeTab === 'data' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Database className="w-5 h-5 mr-2 text-red-500" />
                    Data Protection Measures
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Payment Methods Security</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We offer a variety of payment methods to ensure a convenient, secure, and seamless shopping experience. We accept payments through PayPal, Stripe, and major credit cards.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                      <div className="p-4 border border-red-200 dark:border-red-700 rounded-lg">
                        <h4 className="font-semibold text-red-600 dark:text-red-400 mb-2 flex items-center">
                          <CreditCard className="w-4 h-4 mr-2" />
                          PayPal Protection
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                          When you select PayPal, you will be directed to PayPal's secure website. Aveenix never stores or directly handles your credit card numbers.
                        </p>
                        <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                          <li>• Secure transfers via debit card or e-check</li>
                          <li>• Credit card details protection</li>
                          <li>• Internationally recognized security</li>
                        </ul>
                      </div>
                      
                      <div className="p-4 border border-red-200 dark:border-red-700 rounded-lg">
                        <h4 className="font-semibold text-red-600 dark:text-red-400 mb-2 flex items-center">
                          <Shield className="w-4 h-4 mr-2" />
                          Stripe Security
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                          Credit card information is encrypted and processed securely, in compliance with the highest data security standards.
                        </p>
                        <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                          <li>• Encrypted payment processing</li>
                          <li>• PCI DSS compliance</li>
                          <li>• Secure data transmission</li>
                        </ul>
                      </div>
                    </div>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Company Information</h3>
                    <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <p><strong>Account Name:</strong> AVEENIX GLOBAL LTD</p>
                          <p><strong>NZBN:</strong> 9429051284299</p>
                          <p><strong>GST Number:</strong> 139-002-016</p>
                        </div>
                        <div>
                          <p><strong>Incorporation Date:</strong> 27th April 2023</p>
                          <p><strong>Account Number:</strong> 02-1244-0211757-000</p>
                        </div>
                      </div>
                    </div>
                  </section>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Access Control Tab */}
          {activeTab === 'access' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Lock className="w-5 h-5 mr-2 text-red-500" />
                    Access Control Systems
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Multi-Factor Authentication</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We implement robust access control measures to ensure only authorized users can access sensitive information and systems.
                    </p>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                      <li className="flex items-start">
                        <Key className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                        Strong password requirements
                      </li>
                      <li className="flex items-start">
                        <UserCheck className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                        Two-factor authentication available
                      </li>
                      <li className="flex items-start">
                        <Eye className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                        Regular access audits and monitoring
                      </li>
                      <li className="flex items-start">
                        <Clock className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                        Session timeout for inactive accounts
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Account Security Best Practices</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <h4 className="font-semibold text-green-700 dark:text-green-400 mb-2">Recommended Actions</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Use strong, unique passwords</li>
                          <li>• Enable two-factor authentication</li>
                          <li>• Regularly review account activity</li>
                          <li>• Log out from shared devices</li>
                        </ul>
                      </div>
                      <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                        <h4 className="font-semibold text-red-700 dark:text-red-400 mb-2">Security Warnings</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Never share your login credentials</li>
                          <li>• Don't use public Wi-Fi for transactions</li>
                          <li>• Be cautious of phishing attempts</li>
                          <li>• Report suspicious activity immediately</li>
                        </ul>
                      </div>
                    </div>
                  </section>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Incident Response Tab */}
          {activeTab === 'incident' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <AlertTriangle className="w-5 h-5 mr-2 text-red-500" />
                    Security Incident Response
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Incident Response Process</h3>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-red-100 dark:bg-red-800 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-red-600 dark:text-red-400">1</span>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Detection & Assessment</h4>
                          <p className="text-gray-600 dark:text-gray-300">
                            Our security systems continuously monitor for potential threats and suspicious activities across all platforms.
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-red-100 dark:bg-red-800 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-red-600 dark:text-red-400">2</span>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Immediate Response</h4>
                          <p className="text-gray-600 dark:text-gray-300">
                            Our security team responds immediately to contain and mitigate any potential security incidents.
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-red-100 dark:bg-red-800 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-red-600 dark:text-red-400">3</span>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Investigation & Recovery</h4>
                          <p className="text-gray-600 dark:text-gray-300">
                            We thoroughly investigate incidents and implement recovery procedures to restore normal operations.
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-red-100 dark:bg-red-800 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-red-600 dark:text-red-400">4</span>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Communication & Follow-up</h4>
                          <p className="text-gray-600 dark:text-gray-300">
                            We communicate with affected users and implement additional security measures to prevent future incidents.
                          </p>
                        </div>
                      </div>
                    </div>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">How to Report Security Issues</h3>
                    <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
                      <p className="text-gray-600 dark:text-gray-300 mb-3">
                        If you suspect a security issue or notice unusual activity on your account:
                      </p>
                      <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                        <li className="flex items-center">
                          <Mail className="w-4 h-4 mr-2 text-red-500" />
                          Email: security@aveenix.com
                        </li>
                        <li className="flex items-center">
                          <Phone className="w-4 h-4 mr-2 text-red-500" />
                          Phone: +1 (555) 234-5678
                        </li>
                        <li className="flex items-center">
                          <MessageSquare className="w-4 h-4 mr-2 text-red-500" />
                          24/7 Security Chat Available
                        </li>
                      </ul>
                    </div>
                  </section>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Compliance Tab */}
          {activeTab === 'compliance' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-red-500" />
                    Compliance & Standards
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <section>
                    <h3 className="text-lg font-semibold mb-3">Industry Standards</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We adhere to the highest industry standards and regulations to ensure your data is protected and your privacy is maintained.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div className="flex items-center mb-2">
                          <Shield className="w-5 h-5 mr-2 text-blue-600" />
                          <h4 className="font-semibold">PCI DSS</h4>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Payment Card Industry Data Security Standard compliance</p>
                      </div>
                      <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div className="flex items-center mb-2">
                          <Globe className="w-5 h-5 mr-2 text-green-600" />
                          <h4 className="font-semibold">GDPR</h4>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">General Data Protection Regulation compliance</p>
                      </div>
                      <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div className="flex items-center mb-2">
                          <Server className="w-5 h-5 mr-2 text-purple-600" />
                          <h4 className="font-semibold">ISO 27001</h4>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Information security management standards</p>
                      </div>
                    </div>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold mb-3">Privacy Protection</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      We encourage you to review our Terms and Conditions and Privacy Policy, which provide detailed information on our data protection procedures.
                    </p>
                    <div className="flex flex-wrap gap-4">
                      <Button variant="outline" className="border-red-500 text-red-600 hover:bg-red-50">
                        <FileText className="w-4 h-4 mr-2" />
                        Privacy Policy
                      </Button>
                      <Button variant="outline" className="border-red-500 text-red-600 hover:bg-red-50">
                        <FileText className="w-4 h-4 mr-2" />
                        Terms & Conditions
                      </Button>
                    </div>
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
                      <div className="p-2 bg-red-100 dark:bg-red-800 rounded-lg mr-3">
                        <Send className="w-5 h-5 text-red-600 dark:text-red-400" />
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
                        <Label htmlFor="category">Security Category</Label>
                        <select
                          id="category"
                          name="category"
                          value={formData.category}
                          onChange={handleInputChange}
                          className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option value="security">General Security</option>
                          <option value="data">Data Protection</option>
                          <option value="access">Access Issues</option>
                          <option value="incident">Security Incident</option>
                          <option value="compliance">Compliance Question</option>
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
                          className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          required
                        />
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full bg-red-600 hover:bg-red-700" 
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
                      <CardTitle>Security Centers</CardTitle>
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
                      placeholder="Search security frequently asked questions..."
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
          <Card className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
            <CardHeader>
              <CardTitle className="flex items-center text-red-800 dark:text-red-200">
                <Headphones className="w-5 h-5 mr-2" />
                Security Department
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-red-100 dark:bg-red-800 rounded-lg">
                    <Phone className="w-4 h-4 text-red-600 dark:text-red-400" />
                  </div>
                  <div>
                    <p className="font-medium text-red-800 dark:text-red-200">Phone</p>
                    <p className="text-sm text-red-600 dark:text-red-400">+1 (555) 234-5678</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-red-100 dark:bg-red-800 rounded-lg">
                    <Mail className="w-4 h-4 text-red-600 dark:text-red-400" />
                  </div>
                  <div>
                    <p className="font-medium text-red-800 dark:text-red-200">Email</p>
                    <p className="text-sm text-red-600 dark:text-red-400">security@aveenix.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-red-100 dark:bg-red-800 rounded-lg">
                    <Clock className="w-4 h-4 text-red-600 dark:text-red-400" />
                  </div>
                  <div>
                    <p className="font-medium text-red-800 dark:text-red-200">Hours</p>
                    <p className="text-sm text-red-600 dark:text-red-400">24/7 Support</p>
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