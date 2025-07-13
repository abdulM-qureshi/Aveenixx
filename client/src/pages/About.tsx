import { Users, Target, Award, Globe, Shield, Heart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function About() {
  const values = [
    {
      icon: <Target className="w-8 h-8 text-blue-600" />,
      title: "Innovation First",
      description: "We continuously evolve our platform to meet the changing needs of modern businesses and consumers."
    },
    {
      icon: <Users className="w-8 h-8 text-green-600" />,
      title: "Customer Focused",
      description: "Every decision we make prioritizes our users' success and satisfaction above all else."
    },
    {
      icon: <Shield className="w-8 h-8 text-purple-600" />,
      title: "Trust & Security",
      description: "We maintain the highest standards of data protection and platform security for all users."
    },
    {
      icon: <Globe className="w-8 h-8 text-orange-600" />,
      title: "Global Reach",
      description: "Our platform connects businesses and customers across borders, enabling worldwide commerce."
    }
  ];

  const stats = [
    { number: "500K+", label: "Active Users" },
    { number: "50+", label: "Countries Served" },
    { number: "1M+", label: "Transactions" },
    { number: "99.9%", label: "Uptime" }
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      description: "Former e-commerce executive with 15+ years of experience building scalable platforms.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Michael Chen",
      role: "CTO",
      description: "Technology leader specializing in distributed systems and platform architecture.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Emily Rodriguez",
      role: "VP of Product",
      description: "Product strategist focused on user experience and business growth solutions.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            About Aveenix
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Revolutionizing commerce through unified SaaS and e-commerce solutions that empower businesses to thrive in the digital economy.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mission Section */}
        <div className="py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                At Aveenix, we believe that every business deserves access to powerful, integrated tools that can scale with their growth. Our mission is to democratize enterprise-level technology by providing a unified platform that combines e-commerce, business management, and AI-powered automation.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400">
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
        </div>

        {/* Stats Section */}
        <div className="py-16 border-t border-gray-200 dark:border-gray-700">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Our Impact
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Values Section */}
        <div className="py-16 border-t border-gray-200 dark:border-gray-700">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      {value.icon}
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

        {/* Team Section */}
        <div className="py-16 border-t border-gray-200 dark:border-gray-700">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Our Leadership Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                    {member.name}
                  </h3>
                  <p className="text-blue-600 font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {member.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Story Section */}
        <div className="py-16 border-t border-gray-200 dark:border-gray-700">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
              Our Story
            </h2>
            <div className="prose prose-lg max-w-none text-gray-600 dark:text-gray-400">
              <p className="text-lg leading-relaxed mb-6">
                Founded in 2024, Aveenix emerged from a simple observation: businesses were struggling with fragmented tools and complex integrations that hindered their growth. Our founders, experienced in both e-commerce and enterprise software, recognized the need for a unified platform that could serve businesses of all sizes.
              </p>
              <p className="text-lg leading-relaxed mb-6">
                What started as a vision to simplify digital commerce has evolved into a comprehensive ecosystem that includes e-commerce capabilities, business management tools, AI-powered automation, and industry-specific solutions. Today, Aveenix serves thousands of businesses across multiple industries and continents.
              </p>
              <p className="text-lg leading-relaxed">
                As we continue to grow, our commitment remains unchanged: to provide businesses with the tools they need to succeed in an increasingly digital world, while maintaining the flexibility and simplicity that made us successful in the first place.
              </p>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="py-16 border-t border-gray-200 dark:border-gray-700">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-12 text-center text-white">
            <Heart className="w-12 h-12 mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4">
              Join Our Journey
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Be part of the future of digital commerce. Whether you're a business looking to grow or a developer wanting to build something amazing, we'd love to hear from you.
            </p>
            <div className="space-x-4">
              <a
                href="/contact"
                className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Get in Touch
              </a>
              <a
                href="/register"
                className="inline-block border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
              >
                Start Your Journey
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}