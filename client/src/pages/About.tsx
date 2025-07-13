import { useState } from 'react';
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
  Calendar,
  Mail,
  Phone,
  MapPin,
  ExternalLink
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

export default function About() {
  const [activeTab, setActiveTab] = useState('about');

  const values = [
    {
      icon: Target,
      title: "Innovation First",
      description: "We continuously evolve our platform to meet the changing needs of modern businesses and consumers.",
      color: "blue"
    },
    {
      icon: Users,
      title: "Customer Focused", 
      description: "Every decision we make prioritizes our users' success and satisfaction above all else.",
      color: "green"
    },
    {
      icon: Shield,
      title: "Trust & Security",
      description: "We maintain the highest standards of data protection and platform security for all users.",
      color: "purple"
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Our platform connects businesses and customers across borders, enabling worldwide commerce.",
      color: "orange"
    }
  ];

  const stats = [
    { icon: Users, number: "500K+", label: "Active Users", color: "blue" },
    { icon: Globe, number: "50+", label: "Countries Served", color: "green" },
    { icon: TrendingUp, number: "1M+", label: "Transactions", color: "purple" },
    { icon: Zap, number: "99.9%", label: "Uptime", color: "orange" }
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      description: "Former e-commerce executive with 15+ years of experience building scalable platforms.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      linkedin: "#",
      email: "sarah@aveenix.com"
    },
    {
      name: "Michael Chen",
      role: "CTO",
      description: "Technology leader specializing in distributed systems and platform architecture.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      linkedin: "#",
      email: "michael@aveenix.com"
    },
    {
      name: "Emily Rodriguez",
      role: "VP of Product",
      description: "Product strategist focused on user experience and business growth solutions.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      linkedin: "#",
      email: "emily@aveenix.com"
    }
  ];

  const milestones = [
    {
      year: "2024",
      title: "Company Founded",
      description: "Aveenix was founded with a vision to unify e-commerce and business management tools."
    },
    {
      year: "2024",
      title: "Platform Launch",
      description: "Launched our comprehensive SaaS and e-commerce platform with core features."
    },
    {
      year: "2024",
      title: "AI Integration",
      description: "Introduced Jarvis AI assistant for intelligent business automation and insights."
    },
    {
      year: "2024",
      title: "Global Expansion",
      description: "Expanded operations across 50+ countries with localized support."
    }
  ];

  return (
    <MainEcommerceLayout subtitle="About">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg py-16 px-8 text-center overflow-hidden">
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
                <Building className="w-8 h-8" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                About Aveenix
              </h1>
              <p className="text-xl opacity-90 max-w-2xl mx-auto">
                Revolutionizing commerce through unified SaaS and e-commerce solutions that empower businesses to thrive in the digital economy.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
                  onClick={() => window.location.href = '/contact'}
                >
                  <Mail className="w-5 h-5 mr-2" />
                  Get in Touch
                </Button>
                <Button 
                  variant="outline" 
                  className="border-white text-white hover:bg-white/10 px-8 py-3 text-lg font-semibold"
                  onClick={() => window.location.href = '/register'}
                >
                  <ExternalLink className="w-5 h-5 mr-2" />
                  Start Your Journey
                </Button>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex justify-center">
            <div className="flex bg-white dark:bg-gray-800 rounded-lg shadow-lg p-2 gap-2 overflow-x-auto">
              {[
                { id: 'about', label: 'About Us', icon: Building },
                { id: 'mission', label: 'Our Mission', icon: Target },
                { id: 'team', label: 'Our Team', icon: Users },
                { id: 'values', label: 'Our Values', icon: Heart },
                { id: 'story', label: 'Our Story', icon: Calendar }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <tab.icon className="w-5 h-5 mr-2" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-20">
        {/* About Tab */}
        {activeTab === 'about' && (
          <div className="space-y-8">
            {/* Mission Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  Our Platform
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  At Aveenix, we believe that every business deserves access to powerful, integrated tools that can scale with their growth. Our mission is to democratize enterprise-level technology by providing a unified platform that combines e-commerce, business management, and AI-powered automation.
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  We're building the future of digital commerce, where businesses can focus on what they do best while our platform handles the complexity of modern online operations.
                </p>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop"
                  alt="Team collaboration"
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>

            {/* Stats Section */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg p-6">
              <h3 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-6">
                Our Impact
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center group">
                    <div className={`w-16 h-16 bg-gradient-to-br from-${stat.color}-500 to-${stat.color}-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                      <stat.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{stat.number}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Mission Tab */}
        {activeTab === 'mission' && (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <div className="flex items-center justify-center mb-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                  <Target className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
                Our Mission
              </h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Democratizing enterprise-level technology for businesses of all sizes
              </p>
            </div>

            <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-sm p-8">
              <div className="prose prose-lg max-w-none text-gray-600 dark:text-gray-400">
                <p className="text-lg mb-6">
                  At Aveenix, we believe that every business deserves access to powerful, integrated tools that can scale with their growth. Our mission is to democratize enterprise-level technology by providing a unified platform that combines e-commerce, business management, and AI-powered automation.
                </p>
                <p className="text-lg mb-6">
                  We're building the future of digital commerce, where businesses can focus on what they do best while our platform handles the complexity of modern online operations.
                </p>
                <p className="text-lg">
                  Our commitment is to provide businesses with the tools they need to succeed in an increasingly digital world, while maintaining the flexibility and simplicity that made us successful in the first place.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Team Tab */}
        {activeTab === 'team' && (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <div className="flex items-center justify-center mb-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                  <Users className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
                Our Leadership Team
              </h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Meet the experienced leaders driving Aveenix's vision forward
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {team.map((member, index) => (
                <Card key={index} className="hover:shadow-xl transition-all duration-300 group">
                  <CardContent className="p-6 text-center">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-24 h-24 rounded-full mx-auto mb-4 object-cover group-hover:scale-105 transition-transform"
                    />
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                      {member.name}
                    </h3>
                    <p className="text-blue-600 font-medium mb-3">
                      {member.role}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                      {member.description}
                    </p>
                    <div className="flex justify-center gap-3">
                      <Button size="sm" variant="outline">
                        <Mail className="w-4 h-4 mr-1" />
                        Email
                      </Button>
                      <Button size="sm" variant="outline">
                        <ExternalLink className="w-4 h-4 mr-1" />
                        LinkedIn
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Values Tab */}
        {activeTab === 'values' && (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <div className="flex items-center justify-center mb-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                  <Heart className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
                Our Values
              </h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                The core principles that guide everything we do
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <Card key={index} className="hover:shadow-xl transition-all duration-300 group">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className={`w-16 h-16 bg-gradient-to-br from-${value.color}-500 to-${value.color}-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg`}>
                        <value.icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                          {value.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Story Tab */}
        {activeTab === 'story' && (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <div className="flex items-center justify-center mb-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                  <Calendar className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
                Our Story
              </h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                The journey of how Aveenix came to be
              </p>
            </div>

            <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-sm p-8">
              <div className="prose prose-lg max-w-none text-gray-600 dark:text-gray-400">
                <p className="text-lg mb-6">
                  Founded in 2024, Aveenix emerged from a simple observation: businesses were struggling with fragmented tools and complex integrations that hindered their growth. Our founders, experienced in both e-commerce and enterprise software, recognized the need for a unified platform that could serve businesses of all sizes.
                </p>
                <p className="text-lg mb-6">
                  What started as a vision to simplify digital commerce has evolved into a comprehensive ecosystem that includes e-commerce capabilities, business management tools, AI-powered automation, and industry-specific solutions. Today, Aveenix serves thousands of businesses across multiple industries and continents.
                </p>
                <p className="text-lg">
                  As we continue to grow, our commitment remains unchanged: to provide businesses with the tools they need to succeed in an increasingly digital world, while maintaining the flexibility and simplicity that made us successful in the first place.
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div className="max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
                Our Journey
              </h3>
              <div className="space-y-6">
                {milestones.map((milestone, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                      {milestone.year}
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4 flex-1">
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        {milestone.title}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-center text-white">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="w-8 h-8" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join thousands of businesses already using Aveenix to streamline their operations and boost growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
              onClick={() => window.location.href = '/contact'}
            >
              <Mail className="w-5 h-5 mr-2" />
              Contact Sales
            </Button>
            <Button 
              variant="outline" 
              className="border-white text-white hover:bg-white/10 px-8 py-3 text-lg font-semibold"
              onClick={() => window.location.href = '/register'}
            >
              <ExternalLink className="w-5 h-5 mr-2" />
              Start Free Trial
            </Button>
          </div>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}