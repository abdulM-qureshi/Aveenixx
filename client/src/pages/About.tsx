import { 
  Users, 
  Target, 
  Award, 
  Globe, 
  Shield, 
  Heart, 
  Building, 
  TrendingUp, 
  Zap,
  Clock,
  Mail,
  Phone,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Innovation First",
      description: "We continuously evolve our platform to meet the changing needs of modern businesses and consumers."
    },
    {
      icon: Users,
      title: "Customer Focused", 
      description: "Every decision we make prioritizes our users' success and satisfaction above all else."
    },
    {
      icon: Shield,
      title: "Trust & Security",
      description: "We maintain the highest standards of data protection and platform security for all users."
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Our platform connects businesses and customers across borders, enabling worldwide commerce."
    }
  ];

  const stats = [
    { icon: Users, number: "500K+", label: "Active Users" },
    { icon: Globe, number: "50+", label: "Countries Served" },
    { icon: TrendingUp, number: "1M+", label: "Transactions" },
    { icon: Zap, number: "99.9%", label: "Uptime" }
  ];

  const milestones = [
    {
      year: "2020",
      title: "Company Founded",
      description: "Started with a vision to create a unified platform for businesses and consumers."
    },
    {
      year: "2021",
      title: "Platform Launch",
      description: "Launched our first e-commerce platform with basic marketplace functionality."
    },
    {
      year: "2022",
      title: "SaaS Integration",
      description: "Expanded to include comprehensive business management tools and analytics."
    },
    {
      year: "2023",
      title: "AI Implementation",
      description: "Introduced AI-powered features including Jarvis assistant and intelligent recommendations."
    },
    {
      year: "2024",
      title: "Global Expansion",
      description: "Reached 50+ countries with localized services and multi-currency support."
    }
  ];

  return (
    <MainEcommerceLayout subtitle="About">
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Hero Section */}
        <div className="relative bg-gray-50 dark:bg-gray-800 overflow-hidden">
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(135deg, color-mix(in srgb, var(--primary-color) 15%, transparent) 0%, color-mix(in srgb, var(--primary-color) 8%, transparent) 50%, color-mix(in srgb, var(--primary-color) 12%, transparent) 100%)'
          }}></div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center">
              <div className="flex items-center justify-center mb-4">
                <div className="p-3 rounded-full backdrop-blur-sm border" style={{
                  backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, white)',
                  borderColor: 'color-mix(in srgb, var(--primary-color) 20%, #d1d5db)'
                }}>
                  <Building className="w-8 h-8" style={{ color: 'var(--primary-color)' }} />
                </div>
              </div>
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
                About Aveenix
              </h1>
              <p className="text-base md:text-lg text-gray-700 max-w-2xl mx-auto">
                We're building the future of unified e-commerce and business management platforms, empowering businesses and consumers worldwide.
              </p>
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-24 h-24 bg-white/20 rounded-full -translate-x-12 -translate-y-12 animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/20 rounded-full translate-x-16 translate-y-16 animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/25 rounded-full animate-bounce delay-500"></div>
          <div className="absolute top-1/3 right-1/3 w-8 h-8 bg-white/25 rounded-full animate-ping delay-700"></div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-16">
          <div className="space-y-6">
            
            {/* Company Overview */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
              <div className="space-y-6">
                <div className="flex items-center mb-4">
                  <Building className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Our Story</h2>
                </div>
                
                <section>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    Aveenix was founded with a simple yet ambitious vision: to create a unified platform that bridges the gap between e-commerce and comprehensive business management. We recognized that businesses needed more than just a marketplace—they needed an integrated ecosystem that could handle everything from product sales to customer relationship management, analytics, and beyond.
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    Our platform serves as a one-stop solution for businesses of all sizes, from individual entrepreneurs to large enterprises. We combine the power of e-commerce with advanced SaaS tools, AI-driven insights, and comprehensive business management features to create an unparalleled user experience.
                  </p>
                </section>
              </div>
            </div>

            {/* Company Statistics */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
              <div className="space-y-6">
                <div className="flex items-center mb-4">
                  <TrendingUp className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Key Achievements</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {stats.map((stat, index) => {
                    const IconComponent = stat.icon;
                    return (
                      <div key={index} className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <div className="flex justify-center mb-3">
                          <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--primary-color)' }}>
                            <IconComponent className="w-6 h-6 text-white" />
                          </div>
                        </div>
                        <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{stat.number}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-300">{stat.label}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Mission & Values */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
              <div className="space-y-6">
                <div className="flex items-center mb-4">
                  <Heart className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Our Mission & Values</h2>
                </div>
                
                <section>
                  <h3 className="text-lg font-semibold mb-3">Our Mission</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6">
                    To empower businesses and consumers by providing a unified, intelligent platform that seamlessly integrates e-commerce, business management, and AI-driven insights. We strive to eliminate the complexity of managing multiple tools and platforms, enabling our users to focus on what they do best—growing their businesses and serving their customers.
                  </p>
                </section>

                <section>
                  <h3 className="text-lg font-semibold mb-3">Core Values</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {values.map((value, index) => {
                      const IconComponent = value.icon;
                      return (
                        <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <div className="flex-shrink-0">
                            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--primary-color)' }}>
                              <IconComponent className="w-5 h-5 text-white" />
                            </div>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{value.title}</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300">{value.description}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>
            </div>

            {/* Company Timeline */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
              <div className="space-y-6">
                <div className="flex items-center mb-4">
                  <Clock className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Our Journey</h2>
                </div>
                
                <div className="space-y-3">
                  {milestones.map((milestone, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ backgroundColor: 'var(--primary-color)' }}>
                          {milestone.year.slice(-2)}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-semibold text-gray-900 dark:text-white">{milestone.title}</h3>
                          <span className="text-sm text-gray-500">({milestone.year})</span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{milestone.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
              <div className="space-y-6">
                <div className="flex items-center mb-4">
                  <Award className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Why Choose Aveenix</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">All-in-One Platform</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Combine e-commerce, business management, and AI tools in one unified platform</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">AI-Powered Insights</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Leverage Jarvis AI for intelligent business automation and analytics</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">Scalable Solutions</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Grow from startup to enterprise with our flexible platform architecture</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">Global Reach</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Serve customers worldwide with multi-currency and localization support</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">24/7 Support</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Get help whenever you need it with our comprehensive support system</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">Continuous Innovation</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Stay ahead with regular updates and cutting-edge features</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact CTA */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
              <div className="space-y-6">
                <div className="flex items-center mb-4">
                  <Mail className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Get in Touch</h2>
                </div>
                
                <section>
                  <p className="text-gray-600 dark:text-gray-300 mb-6">
                    Ready to transform your business with Aveenix? We'd love to hear from you and discuss how our platform can help you achieve your goals.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Email Support */}
                    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 text-center">
                      <div className="flex justify-center mb-4">
                        <div className="w-14 h-14 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--primary-color)' }}>
                          <Mail className="w-7 h-7 text-white" />
                        </div>
                      </div>
                      <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">Email Support</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Quick response time</p>
                      <p className="text-sm font-medium mb-2" style={{ color: 'var(--primary-color)' }}>
                        Send us an email
                      </p>
                      <div className="flex items-center justify-center text-xs text-gray-500">
                        <Clock className="w-3 h-3 mr-1" />
                        Within 24 hours
                      </div>
                    </div>

                    {/* Phone Support */}
                    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 text-center">
                      <div className="flex justify-center mb-4">
                        <div className="w-14 h-14 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--primary-color)' }}>
                          <Phone className="w-7 h-7 text-white" />
                        </div>
                      </div>
                      <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">Phone Support</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Speak with our team</p>
                      <p className="text-sm font-medium mb-2" style={{ color: 'var(--primary-color)' }}>
                        Call us directly
                      </p>
                      <div className="flex items-center justify-center text-xs text-gray-500">
                        <Clock className="w-3 h-3 mr-1" />
                        Mon-Fri 9AM-6PM EST
                      </div>
                    </div>

                    {/* Live Chat */}
                    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 text-center">
                      <div className="flex justify-center mb-4">
                        <div className="w-14 h-14 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--primary-color)' }}>
                          <div className="w-7 h-7 bg-white rounded flex items-center justify-center">
                            <div className="w-4 h-4 border-2 border-current rounded" style={{ color: 'var(--primary-color)' }}></div>
                          </div>
                        </div>
                      </div>
                      <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">Live Chat</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Chat with support</p>
                      <p className="text-sm font-medium mb-2" style={{ color: 'var(--primary-color)' }}>
                        Available on our platform
                      </p>
                      <div className="flex items-center justify-center text-xs text-gray-500">
                        <Clock className="w-3 h-3 mr-1" />
                        Real-time assistance
                      </div>
                    </div>

                    {/* Contact Page */}
                    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 text-center">
                      <div className="flex justify-center mb-4">
                        <div className="w-14 h-14 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--primary-color)' }}>
                          <ArrowRight className="w-7 h-7 text-white" />
                        </div>
                      </div>
                      <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">Contact Page</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Full contact options</p>
                      <Link href="/contact">
                        <Button className="w-full text-sm" style={{ backgroundColor: 'var(--primary-color)' }}>
                          Visit Contact Page
                        </Button>
                      </Link>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}