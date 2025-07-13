import { useState } from 'react';
import { ChevronDown, ChevronUp, Search, HelpCircle, MessageSquare } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export default function FAQ() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const faqData: FAQItem[] = [
    {
      id: '1',
      question: 'What is Aveenix and how does it work?',
      answer: 'Aveenix is a comprehensive unified SaaS and e-commerce platform that combines multiple business tools into one integrated ecosystem. It includes e-commerce capabilities, business management tools (CRM, invoicing, POS), AI-powered automation, and industry-specific applications. The platform is designed to scale with your business, from startup to enterprise level.',
      category: 'general'
    },
    {
      id: '2',
      question: 'How do I get started with Aveenix?',
      answer: 'Getting started is simple! Sign up for a free account, complete the onboarding process, and choose the modules that best fit your business needs. Our setup wizard will guide you through configuring your store, importing products, and customizing your platform to match your brand.',
      category: 'getting-started'
    },
    {
      id: '3',
      question: 'What pricing plans are available?',
      answer: 'We offer flexible pricing plans to suit businesses of all sizes, from a free starter plan to enterprise solutions. Plans are based on the modules you need, transaction volume, and advanced features. Visit our pricing page for detailed information about each plan and its features.',
      category: 'billing'
    },
    {
      id: '4',
      question: 'Can I integrate Aveenix with my existing tools?',
      answer: 'Yes! Aveenix offers extensive integration capabilities with popular tools like Shopify, WooCommerce, QuickBooks, Salesforce, and many others. Our API allows for custom integrations, and our marketplace includes pre-built connectors for hundreds of third-party applications.',
      category: 'integrations'
    },
    {
      id: '5',
      question: 'Is my data secure on Aveenix?',
      answer: 'Absolutely. We take security very seriously and employ enterprise-grade security measures including SSL encryption, regular security audits, SOC 2 compliance, and GDPR compliance. Your data is stored in secure data centers with 24/7 monitoring and regular backups.',
      category: 'security'
    },
    {
      id: '6',
      question: 'Do you offer customer support?',
      answer: 'Yes, we provide comprehensive customer support including 24/7 live chat, email support, phone support during business hours, and an extensive knowledge base. Premium plans include priority support and dedicated account managers.',
      category: 'support'
    },
    {
      id: '7',
      question: 'Can I customize the platform to match my brand?',
      answer: 'Absolutely! Aveenix offers extensive customization options including custom themes, branding, logos, colors, and layouts. Advanced users can access custom CSS and our theme editor for complete design control.',
      category: 'customization'
    },
    {
      id: '8',
      question: 'What payment methods does Aveenix support?',
      answer: 'We support all major payment methods including credit cards, PayPal, Apple Pay, Google Pay, bank transfers, and cryptocurrency. Our payment processing is PCI DSS compliant and supports multiple currencies for international transactions.',
      category: 'payments'
    },
    {
      id: '9',
      question: 'How does the affiliate and dropshipping system work?',
      answer: 'Our platform includes built-in affiliate and dropshipping capabilities. You can set up affiliate programs with custom commission structures, manage multiple suppliers, automate order routing to dropship partners, and track performance across all channels from a single dashboard.',
      category: 'features'
    },
    {
      id: '10',
      question: 'Can I migrate my existing store to Aveenix?',
      answer: 'Yes! We offer free migration services for most popular e-commerce platforms. Our migration team will help transfer your products, customers, orders, and settings with minimal downtime. We also provide step-by-step migration guides for self-service migration.',
      category: 'migration'
    },
    {
      id: '11',
      question: 'What analytics and reporting features are available?',
      answer: 'Aveenix includes comprehensive analytics and reporting tools covering sales performance, customer behavior, inventory management, marketing campaigns, and financial reporting. All reports can be customized, scheduled, and exported in various formats.',
      category: 'features'
    },
    {
      id: '12',
      question: 'Is there a mobile app for Aveenix?',
      answer: 'Yes, we offer mobile apps for both iOS and Android that allow you to manage your business on the go. The apps include order management, inventory tracking, customer communication, and key performance metrics.',
      category: 'mobile'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Questions' },
    { id: 'general', name: 'General' },
    { id: 'getting-started', name: 'Getting Started' },
    { id: 'billing', name: 'Billing & Pricing' },
    { id: 'features', name: 'Features' },
    { id: 'integrations', name: 'Integrations' },
    { id: 'security', name: 'Security' },
    { id: 'support', name: 'Support' },
    { id: 'customization', name: 'Customization' },
    { id: 'payments', name: 'Payments' },
    { id: 'migration', name: 'Migration' },
    { id: 'mobile', name: 'Mobile' }
  ];

  const filteredFAQs = faqData.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleItem = (id: string) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(id)) {
      newOpenItems.delete(id);
    } else {
      newOpenItems.add(id);
    }
    setOpenItems(newOpenItems);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <HelpCircle className="w-16 h-16 mx-auto text-blue-600 mb-6" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Find answers to common questions about Aveenix. Can't find what you're looking for? Contact our support team.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Search and Filter */}
        <div className="mb-8">
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search frequently asked questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 py-3"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setActiveCategory(category.id)}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {filteredFAQs.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <HelpCircle className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  No questions found
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Try adjusting your search terms or browse different categories.
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredFAQs.map((faq) => (
              <Card key={faq.id} className="overflow-hidden">
                <button
                  onClick={() => toggleItem(faq.id)}
                  className="w-full p-6 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white pr-4">
                      {faq.question}
                    </h3>
                    {openItems.has(faq.id) ? (
                      <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                    )}
                  </div>
                </button>
                
                {openItems.has(faq.id) && (
                  <CardContent className="px-6 pb-6 pt-0">
                    <div className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </CardContent>
                )}
              </Card>
            ))
          )}
        </div>

        {/* Contact Support */}
        <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900 dark:to-purple-900 border-blue-200 dark:border-blue-700">
            <CardContent className="p-8 text-center">
              <MessageSquare className="w-12 h-12 mx-auto text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Still have questions?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
                Our support team is here to help. Contact us for personalized assistance with your specific needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild>
                  <a href="/contact">
                    Contact Support
                    <MessageSquare className="w-4 h-4 ml-2" />
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="mailto:support@aveenix.com">
                    Email Us Directly
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}