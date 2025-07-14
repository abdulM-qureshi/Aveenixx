import { useState, useEffect } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  MessageSquare, 
  Headphones,
  Send,
  Globe,
  CheckCircle,
  ArrowRight,
  Users,
  Award,
  Zap,
  Shield,
  Search,
  ChevronDown,
  ChevronUp,
  HelpCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { contactMethods, offices, businessHours } from '@/lib/customerSupport';
import { faqData, faqCategories, getFAQsByCategory } from '@/lib/faqData';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    category: 'general'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState('contact');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);
  const [activeFAQCategory, setActiveFAQCategory] = useState('all');
  const [hoveredOffice, setHoveredOffice] = useState<string | null>(null);

  // Handle #faq fragment in URL
  useEffect(() => {
    const hash = window.location.hash;
    if (hash === '#faq') {
      setActiveTab('faq');
    }
  }, []);

  // Filter FAQs based on search and category
  const filteredFAQs = getFAQsByCategory(activeFAQCategory).filter(faq =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
    
    console.log('Contact form submitted:', formData);
    setIsSubmitting(false);
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
      category: 'general'
    });
  };

  return (
    <MainEcommerceLayout 
      showSearch={false} 
      showEcommerceActions={false} 
      showProductCategories={false}
      subtitle="Contact"
    >
      
      {/* Enhanced Desktop Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
        
        {/* Decorative Elements for Desktop */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/5 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-white/5 rounded-full blur-lg animate-pulse"></div>
        <div className="absolute top-32 right-32 w-16 h-16 bg-white/10 rounded-full animate-bounce opacity-50"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <div className="text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start mb-6">
                <div className="p-4 bg-white/20 rounded-full backdrop-blur-sm border border-white/30 animate-pulse">
                  <MessageSquare className="w-10 h-10 text-white" />
                </div>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                We're Here to Help
              </h1>
              <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Get instant support from our expert team. We're available 24/7 to assist you with any questions or concerns.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  onClick={() => setActiveTab('contact')}
                  className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg font-medium shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
                >
                  <MessageSquare className="w-5 h-5 mr-2" />
                  Start Live Chat
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => setActiveTab('form')}
                  className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 text-lg font-medium backdrop-blur-sm"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
              </div>
            </div>
            
            {/* Right Column - Enhanced Quick Stats for Desktop */}
            <div className="hidden lg:block">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/15 transition-all transform hover:scale-105">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-white mb-1">24/7</div>
                  <div className="text-sm text-blue-100">Support Available</div>
                </div>
                
                <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/15 transition-all transform hover:scale-105">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-white mb-1">98%</div>
                  <div className="text-sm text-blue-100">Satisfaction Rate</div>
                </div>
                
                <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/15 transition-all transform hover:scale-105">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-white mb-1">&lt;2min</div>
                  <div className="text-sm text-blue-100">Avg Response</div>
                </div>
                
                <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/15 transition-all transform hover:scale-105">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-white mb-1">Award</div>
                  <div className="text-sm text-blue-100">Winning Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Navigation Tabs for Desktop */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-20 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1 overflow-x-auto lg:justify-center">
            {[
              { id: 'contact', label: 'Contact Methods', icon: Phone, color: 'blue' },
              { id: 'form', label: 'Send Message', icon: Send, color: 'green' },
              { id: 'offices', label: 'Our Offices', icon: MapPin, color: 'purple' },
              { id: 'faq', label: 'FAQ', icon: HelpCircle, color: 'orange' }
            ].map((tab) => {
              const IconComponent = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-6 border-b-3 text-sm font-semibold transition-all duration-200 whitespace-nowrap rounded-t-lg relative group ${
                    isActive
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 shadow-md transform scale-105'
                      : 'border-transparent text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700/50 hover:scale-105'
                  }`}
                >
                  <IconComponent className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-gray-500'} group-hover:scale-110 transition-transform`} />
                  <span>{tab.label}</span>
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 to-blue-600 rounded-t"></div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24">
        <div className="space-y-10">

          {/* Contact Methods Tab - Enhanced for Desktop */}
          {activeTab === 'contact' && (
            <div className="space-y-8">
              {/* Contact Methods Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {contactMethods.map((method, index) => {
                  const Icon = method.icon;
                  return (
                    <Card key={index} className="hover:shadow-xl transition-all duration-300 border-l-4 border-l-blue-500 transform hover:scale-105 hover:-translate-y-2">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className="p-3 bg-gradient-to-br from-blue-50 to-blue-100 dark:bg-blue-900/20 rounded-lg group-hover:scale-110 transition-transform">
                            <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{method.title}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{method.description}</p>
                            <div className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-3">{method.info}</div>
                            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all">
                              {method.action}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {/* Enhanced Support Statistics for Desktop */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 transform hover:scale-105 transition-all">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 dark:bg-blue-800 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Clock className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">24/7</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Available Support</div>
                </Card>
                <Card className="text-center p-6 bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20 transform hover:scale-105 transition-all">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 dark:bg-green-800 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Users className="w-8 h-8 text-green-600 dark:text-green-400" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">98%</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Satisfaction Rate</div>
                </Card>
                <Card className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 transform hover:scale-105 transition-all">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 dark:bg-purple-800 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Zap className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">&lt;2min</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Avg Response</div>
                </Card>
                <Card className="text-center p-6 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 transform hover:scale-105 transition-all">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-orange-200 dark:bg-orange-800 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Award className="w-8 h-8 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Award</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Winning Support</div>
                </Card>
              </div>
            </div>
          )}

          {/* Contact Form Tab - Enhanced for Desktop */}
          {activeTab === 'form' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Contact Form */}
                <Card className="shadow-xl hover:shadow-2xl transition-all">
                  <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                    <CardTitle className="flex items-center text-xl">
                      <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mr-3">
                        <Send className="w-5 h-5 text-white" />
                      </div>
                      Send us a message
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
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
                            className="focus:ring-2 focus:ring-blue-500"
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
                            className="focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <Label htmlFor="category">Category</Label>
                        <select
                          id="category"
                          name="category"
                          value={formData.category}
                          onChange={handleInputChange}
                          className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="general">General Inquiry</option>
                          <option value="support">Technical Support</option>
                          <option value="billing">Billing Question</option>
                          <option value="feedback">Feedback</option>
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
                          className="focus:ring-2 focus:ring-blue-500"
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
                          className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all transform hover:scale-105" 
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                {/* Quick Contact Info - Enhanced */}
                <div className="space-y-6">
                  <Card className="shadow-xl">
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Clock className="w-5 h-5 mr-2 text-blue-600" />
                        Business Hours
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {businessHours.map((schedule, index) => (
                          <div key={index} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                            <span className="font-medium text-gray-900 dark:text-white">{schedule.day}</span>
                            <span className="text-gray-600 dark:text-gray-400">{schedule.hours}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="shadow-xl">
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Headphones className="w-5 h-5 mr-2 text-blue-600" />
                        Direct Contact
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                          <div className="p-2 bg-blue-100 dark:bg-blue-800 rounded-lg">
                            <Phone className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">Phone</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">+1 (555) 123-4567</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                          <div className="p-2 bg-blue-100 dark:bg-blue-800 rounded-lg">
                            <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">Email</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">support@aveenix.com</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                          <div className="p-2 bg-blue-100 dark:bg-blue-800 rounded-lg">
                            <Globe className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">Live Chat</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Available 24/7</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )}

          {/* Offices Tab - Enhanced for Desktop */}
          {activeTab === 'offices' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {offices.map((office) => (
                  <Card 
                    key={office.id} 
                    className={`hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105 hover:-translate-y-2 ${
                      hoveredOffice === office.id ? 'ring-2 ring-blue-500 shadow-xl' : ''
                    }`}
                    onMouseEnter={() => setHoveredOffice(office.id)}
                    onMouseLeave={() => setHoveredOffice(null)}
                  >
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-4 text-lg">{office.name}</h3>
                      <div className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                        <div className="flex items-start p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                          <MapPin className="w-4 h-4 mr-2 mt-0.5 text-blue-600" />
                          <span>{office.address}</span>
                        </div>
                        <div className="flex items-center p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                          <Phone className="w-4 h-4 mr-2 text-blue-600" />
                          <span>{office.phone}</span>
                        </div>
                        <div className="flex items-center p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                          <Mail className="w-4 h-4 mr-2 text-blue-600" />
                          <span>{office.email}</span>
                        </div>
                        <div className="flex items-center p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                          <Clock className="w-4 h-4 mr-2 text-blue-600" />
                          <span>{office.hours}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* FAQ Tab - Enhanced for Desktop */}
          {activeTab === 'faq' && (
            <div className="space-y-6">
              {/* Enhanced FAQ Categories and Search */}
              <div className="flex flex-col lg:flex-row gap-4 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <div className="flex flex-wrap gap-2">
                  {faqCategories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setActiveFAQCategory(category.id)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all transform hover:scale-105 ${
                        activeFAQCategory === category.id
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
                <div className="flex-1 max-w-md">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      placeholder="Search FAQs..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Enhanced FAQ Items */}
              <div className="space-y-4">
                {filteredFAQs.map((faq) => (
                  <Card key={faq.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-all">
                    <button
                      onClick={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
                      className="w-full p-6 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-gray-900 dark:text-white text-lg">{faq.question}</h3>
                        <div className={`transform transition-transform ${expandedFAQ === faq.id ? 'rotate-180' : ''}`}>
                          <ChevronDown className="w-5 h-5 text-gray-500" />
                        </div>
                      </div>
                    </button>
                    {expandedFAQ === faq.id && (
                      <div className="px-6 pb-6 bg-gray-50 dark:bg-gray-800/50">
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{faq.answer}</p>
                      </div>
                    )}
                  </Card>
                ))}
              </div>

              {filteredFAQs.length === 0 && (
                <Card className="shadow-lg">
                  <CardContent className="p-8 text-center">
                    <HelpCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 dark:text-gray-400">No FAQs found matching your search.</p>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {/* Enhanced Customer Support Department Card */}
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center text-blue-800 dark:text-blue-200 text-xl">
                <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mr-3">
                  <Headphones className="w-5 h-5 text-white" />
                </div>
                Customer Support Department
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex items-center space-x-3 p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg hover:bg-white/70 dark:hover:bg-gray-700/50 transition-colors">
                  <div className="p-2 bg-blue-100 dark:bg-blue-800 rounded-lg">
                    <Phone className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium text-blue-800 dark:text-blue-200">Phone</p>
                    <p className="text-sm text-blue-600 dark:text-blue-400">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg hover:bg-white/70 dark:hover:bg-gray-700/50 transition-colors">
                  <div className="p-2 bg-blue-100 dark:bg-blue-800 rounded-lg">
                    <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium text-blue-800 dark:text-blue-200">Email</p>
                    <p className="text-sm text-blue-600 dark:text-blue-400">support@aveenix.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg hover:bg-white/70 dark:hover:bg-gray-700/50 transition-colors">
                  <div className="p-2 bg-blue-100 dark:bg-blue-800 rounded-lg">
                    <Clock className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium text-blue-800 dark:text-blue-200">Hours</p>
                    <p className="text-sm text-blue-600 dark:text-blue-400">24/7 Support</p>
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