import { useState, useEffect, useRef } from 'react';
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

interface StatCardProps {
  icon: React.ElementType;
  value: number;
  suffix: string;
  label: string;
  color: string;
  counter: number;
}

function StatCard({ icon: Icon, value, suffix, label, color, counter }: StatCardProps) {
  return (
    <div className="text-center group">
      <div className={`w-16 h-16 bg-gradient-to-br from-${color}-500 to-${color}-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
        <Icon className="w-8 h-8 text-white" />
      </div>
      <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
        {counter}{suffix}
      </div>
      <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">{label}</div>
    </div>
  );
}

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

  // Counter animation hooks - moved to top level to avoid conditional hook calls
  const useCounterAnimation = (targetValue: number, duration: number = 2000) => {
    const [count, setCount] = useState(0);
    const countRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
      if (activeTab === 'contact') {
        setCount(0); // Reset count when switching to contact tab
        const increment = targetValue / (duration / 50);
        let currentValue = 0;
        
        countRef.current = setInterval(() => {
          currentValue += increment;
          if (currentValue >= targetValue) {
            setCount(targetValue);
            if (countRef.current) clearInterval(countRef.current);
          } else {
            setCount(Math.floor(currentValue));
          }
        }, 50);
      } else {
        setCount(targetValue); // Show final value when not on contact tab
      }

      return () => {
        if (countRef.current) clearInterval(countRef.current);
      };
    }, [activeTab, targetValue, duration]);

    return count;
  };

  // Call all counter animations at the top level
  const customerCounter = useCounterAnimation(50, 2000);
  const responseTimeCounter = useCounterAnimation(2, 1500);
  const satisfactionCounter = useCounterAnimation(99, 2500);
  const supportCounter = useCounterAnimation(24, 1800);

  const contactNavigation = (
    <>
      {[
        { id: 'contact', label: 'Contact Methods', icon: Phone },
        { id: 'form', label: 'Send Message', icon: Send },
        { id: 'offices', label: 'Our Offices', icon: MapPin },
        { id: 'faq', label: 'FAQ', icon: MessageSquare }
      ].map((tab) => {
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

  return (
    <MainEcommerceLayout 
      showSearch={false} 
      showEcommerceActions={false} 
      showProductCategories={false}
      subtitle="Contact"
      customSubNavContent={contactNavigation}
    >
      
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm border border-white/30">
                <MessageSquare className="w-8 h-8 text-white" />
              </div>
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              We're Here to Help
            </h1>
            <p className="text-base md:text-lg text-blue-100 max-w-2xl mx-auto">
              Get instant support from our expert team. We're available 24/7 to assist you with any questions or concerns.
            </p>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-24 h-24 bg-white/5 rounded-full -translate-x-12 -translate-y-12 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/5 rounded-full translate-x-16 translate-y-16 animate-pulse"></div>
        <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-white/5 rounded-full animate-bounce opacity-50"></div>
        <div className="absolute bottom-1/3 right-1/4 w-16 h-16 bg-white/5 rounded-full animate-bounce opacity-30"></div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16">
        {/* Contact Methods Tab */}
        {activeTab === 'contact' && (
          <div className="space-y-8">
            {/* Contact Methods Grid */}
            <div>
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
                  Choose Your Preferred Contact Method
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                  We offer multiple ways to connect with our support team. Select the method that works best for you.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {contactMethods.map((method, index) => {
                  const IconComponent = method.icon;
                  return (
                    <Card key={index} className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer border-2 hover:border-blue-500 bg-white dark:bg-gray-800">
                      <CardContent className="p-6 text-center">
                        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg">
                          <IconComponent className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                          {method.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                          {method.description}
                        </p>
                        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg p-3 mb-4 border border-blue-100 dark:border-blue-800">
                          <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                            {method.contact}
                          </p>
                        </div>
                        <div className="flex items-center justify-center bg-gray-50 dark:bg-gray-700 rounded-lg p-2">
                          <Clock className="w-4 h-4 text-gray-400 mr-2" />
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {method.response}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            {/* Stats Section */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-6 border border-blue-100 dark:border-blue-800">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Why Choose Our Support
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  We're committed to providing exceptional customer service
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard 
                  icon={Users} 
                  value={50000} 
                  suffix="K+" 
                  label="Happy Customers" 
                  color="blue"
                  counter={customerCounter}
                />
                <StatCard 
                  icon={Zap} 
                  value={2} 
                  suffix=" min" 
                  label="Avg Response Time" 
                  color="green"
                  counter={responseTimeCounter}
                />
                <StatCard 
                  icon={Award} 
                  value={99} 
                  suffix="%" 
                  label="Satisfaction Rate" 
                  color="purple"
                  counter={satisfactionCounter}
                />
                <StatCard 
                  icon={Shield} 
                  value={24} 
                  suffix="/7" 
                  label="Support Available" 
                  color="orange"
                  counter={supportCounter}
                />
              </div>
            </div>
          </div>
        )}

        {/* Contact Form Tab */}
        {activeTab === 'form' && (
          <div className="max-w-4xl mx-auto">
            <Card className="shadow-2xl border-2 bg-white dark:bg-gray-800">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-b border-gray-200 dark:border-gray-700">
                <CardTitle className="flex items-center text-2xl md:text-3xl">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mr-4">
                    <Send className="w-6 h-6 text-white" />
                  </div>
                  Send us a Message
                </CardTitle>
                <p className="text-gray-600 dark:text-gray-400 mt-2 text-lg">
                  Fill out the form below and we'll get back to you within 24 hours
                </p>
              </CardHeader>
              <CardContent className="p-5">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <Label htmlFor="name" className="text-base font-medium">Full Name</Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="mt-2 h-12"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-base font-medium">Email Address</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="mt-2 h-12"
                        placeholder="Enter your email address"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="category" className="text-base font-medium">Category</Label>
                    <select
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="mt-2 block w-full h-12 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="general">General Inquiry</option>
                      <option value="support">Technical Support</option>
                      <option value="billing">Billing Question</option>
                      <option value="partnership">Partnership</option>
                      <option value="feedback">Feedback</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="subject" className="text-base font-medium">Subject</Label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="mt-2 h-12"
                      placeholder="Brief description of your inquiry"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="message" className="text-base font-medium">Message</Label>
                    <textarea
                      id="message"
                      name="message"
                      rows={8}
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      className="mt-2 block w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
                      placeholder="Please describe your inquiry in detail..."
                    />
                  </div>
                  
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-12 text-lg font-medium bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-3" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Offices Tab */}
        {activeTab === 'offices' && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
              Our Global Office Locations
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {offices.map((office, index) => (
                <Card 
                  key={index} 
                  className={`group hover:shadow-xl transition-all duration-300 cursor-pointer border-2 ${
                    hoveredOffice === office.city ? 'border-blue-500 scale-105' : 'hover:border-blue-300'
                  }`}
                  onMouseEnter={() => setHoveredOffice(office.city)}
                  onMouseLeave={() => setHoveredOffice(null)}
                >
                  <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                    <CardTitle className="flex items-center text-xl">
                      <MapPin className="w-6 h-6 mr-3 text-blue-600" />
                      {office.city}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-5 space-y-4">
                    <div className="flex items-start">
                      <MapPin className="w-5 h-5 mr-3 mt-0.5 text-gray-400 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">Address</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400 whitespace-pre-line">{office.address}</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Phone className="w-5 h-5 mr-3 text-gray-400 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">Phone</p>
                        <p className="text-sm text-blue-600 dark:text-blue-400">{office.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Mail className="w-5 h-5 mr-3 text-gray-400 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">Email</p>
                        <p className="text-sm text-blue-600 dark:text-blue-400">{office.email}</p>
                      </div>
                    </div>
                    <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                      <Button className="w-full" variant="outline">
                        <MapPin className="w-4 h-4 mr-2" />
                        View on Map
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Business Hours */}
            <Card className="max-w-2xl mx-auto">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardTitle className="flex items-center text-2xl">
                  <Clock className="w-6 h-6 mr-3" />
                  Business Hours
                </CardTitle>
              </CardHeader>
              <CardContent className="p-5">
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-gray-100 dark:border-gray-700">
                    <span className="text-gray-600 dark:text-gray-400 font-medium">Monday - Friday</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{businessHours.weekdays}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100 dark:border-gray-700">
                    <span className="text-gray-600 dark:text-gray-400 font-medium">Saturday</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{businessHours.saturday}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100 dark:border-gray-700">
                    <span className="text-gray-600 dark:text-gray-400 font-medium">Sunday</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{businessHours.sunday}</span>
                  </div>
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 mt-4">
                    <div className="flex items-center text-blue-600 dark:text-blue-400">
                      <Globe className="w-5 h-5 mr-3" />
                      <span className="font-medium">{businessHours.onlineSupport}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* FAQ Tab */}
        {activeTab === 'faq' && (
          <div className="space-y-5">
            <div className="text-center mb-5">
              <div className="flex items-center justify-center mb-3">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                  <HelpCircle className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Find answers to common questions about Aveenix. Can't find what you're looking for? Contact our support team.
              </p>
            </div>

            {/* FAQ Search */}
            <div className="max-w-2xl mx-auto mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search frequently asked questions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-11"
                />
              </div>
            </div>

            {/* FAQ Categories */}
            <div className="max-w-5xl mx-auto mb-5">
              <div className="flex flex-wrap gap-2 justify-center">
                {faqCategories.map((category) => (
                  <Button
                    key={category.id}
                    variant={activeFAQCategory === category.id ? "default" : "outline"}
                    onClick={() => setActiveFAQCategory(category.id)}
                    className={`mb-2 ${
                      activeFAQCategory === category.id 
                        ? 'text-white' 
                        : 'hover:text-white'
                    }`}
                    style={activeFAQCategory === category.id ? {
                      backgroundColor: 'var(--primary-color)',
                      borderColor: 'var(--primary-color)'
                    } : {
                      borderColor: 'var(--primary-color)',
                      color: 'var(--primary-color)'
                    }}
                  >
                    {category.name}
                  </Button>
                ))}
              </div>
            </div>

            {/* FAQ Items */}
            <div className="max-w-4xl mx-auto space-y-2">
              {filteredFAQs.map((faq) => (
                <Card key={faq.id} className="hover:border-blue-300 transition-colors">
                  <CardContent className="p-0">
                    <button
                      onClick={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
                      className="w-full p-4 text-left flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <span className="text-base font-medium text-gray-900 dark:text-white pr-4">
                        {faq.question}
                      </span>
                      {expandedFAQ === faq.id ? (
                        <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                      )}
                    </button>
                    {expandedFAQ === faq.id && (
                      <div className="px-4 pb-4 border-t border-gray-200 dark:border-gray-700">
                        <p className="text-gray-600 dark:text-gray-400 mt-3">
                          {faq.answer}
                        </p>
                        {faq.helpful && (
                          <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-600">
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {faq.helpful} people found this helpful
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredFAQs.length === 0 && (
              <div className="text-center py-6">
                <p className="text-gray-500 dark:text-gray-400">No FAQs found matching your search.</p>
              </div>
            )}

            {/* Contact Support CTA */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg p-6 text-center max-w-2xl mx-auto">
              <MessageSquare className="w-10 h-10 mx-auto text-blue-600 dark:text-blue-400 mb-3" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Still have questions?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-5">
                Our support team is here to help. Contact us for personalized assistance with your specific needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button 
                  onClick={() => setActiveTab('contact')}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Contact Support
                </Button>
                <Button 
                  onClick={() => setActiveTab('form')}
                  variant="outline"
                  className="border-blue-600 text-blue-600 hover:bg-blue-50"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Email Us Directly
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Live Chat Widget */}
        <div className="fixed bottom-6 right-6 z-50">
          <Button 
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg px-6 py-3 rounded-full"
            onClick={() => setActiveTab('contact')}
          >
            <MessageSquare className="w-5 h-5 mr-2" />
            Live Chat
          </Button>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}