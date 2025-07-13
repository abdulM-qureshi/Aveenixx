export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  helpful?: number;
}

export interface FAQCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export const faqCategories: FAQCategory[] = [
  {
    id: 'all',
    name: 'All Questions',
    description: 'Browse all frequently asked questions',
    icon: 'HelpCircle'
  },
  {
    id: 'orders',
    name: 'Orders & Shipping',
    description: 'Track orders, shipping issues, delivery questions',
    icon: 'Package'
  },
  {
    id: 'returns',
    name: 'Returns & Refunds',
    description: 'Return policy, refund status, exchange process',
    icon: 'RefreshCw'
  },
  {
    id: 'products',
    name: 'Product Support',
    description: 'Technical support, warranties, product guides',
    icon: 'Tool'
  },
  {
    id: 'account',
    name: 'Account & Billing',
    description: 'Account settings, payment methods, billing',
    icon: 'User'
  },
  {
    id: 'general',
    name: 'General',
    description: 'General questions about Aveenix platform',
    icon: 'Info'
  },
  {
    id: 'technical',
    name: 'Technical Support',
    description: 'Platform issues, integrations, troubleshooting',
    icon: 'Settings'
  }
];

export const faqData: FAQItem[] = [
  // Orders & Shipping
  {
    id: 'orders-1',
    question: 'How can I track my order?',
    answer: 'You can track your order using the tracking number sent to your email or through the Orders section in your account. Once logged in, go to "My Orders" to view real-time tracking information.',
    category: 'orders',
    helpful: 156
  },
  {
    id: 'orders-2',
    question: 'How long does shipping take?',
    answer: 'Standard shipping takes 3-5 business days within the US. Express shipping is available for next-day delivery. International shipping times vary by location (5-10 business days).',
    category: 'orders',
    helpful: 124
  },
  {
    id: 'orders-3',
    question: 'Do you offer international shipping?',
    answer: 'Yes, we ship to over 50 countries worldwide. International shipping costs and delivery times vary by destination. Check our shipping calculator at checkout for specific rates.',
    category: 'orders',
    helpful: 67
  },
  {
    id: 'orders-4',
    question: 'How do I cancel my order?',
    answer: 'Orders can be cancelled within 1 hour of placement through your account dashboard. After this window, contact our support team immediately for assistance.',
    category: 'orders',
    helpful: 98
  },
  {
    id: 'orders-5',
    question: 'What shipping options are available?',
    answer: 'We offer Standard (3-5 days), Express (1-2 days), and Overnight shipping. Free standard shipping is available on orders over $50.',
    category: 'orders',
    helpful: 85
  },

  // Returns & Refunds
  {
    id: 'returns-1',
    question: 'What is your return policy?',
    answer: 'We offer a 30-day return policy for most items. Items must be in original condition with all packaging. Some restrictions apply to personalized or digital items.',
    category: 'returns',
    helpful: 89
  },
  {
    id: 'returns-2',
    question: 'How do I return an item?',
    answer: 'Log into your account, go to "My Orders," find the item you want to return, and click "Return Item." Print the prepaid return label and ship it back to us.',
    category: 'returns',
    helpful: 76
  },
  {
    id: 'returns-3',
    question: 'When will I receive my refund?',
    answer: 'Refunds are processed within 5-7 business days after we receive your returned item. The refund will appear on your original payment method.',
    category: 'returns',
    helpful: 93
  },
  {
    id: 'returns-4',
    question: 'Can I exchange an item instead of returning it?',
    answer: 'Yes, you can exchange items for a different size, color, or variant. The exchange process is similar to returns but select "Exchange" instead of "Return."',
    category: 'returns',
    helpful: 54
  },

  // Product Support
  {
    id: 'products-1',
    question: 'How do I find product specifications?',
    answer: 'Product specifications are available on each product page under the "Details" tab. For additional technical information, contact our product support team.',
    category: 'products',
    helpful: 72
  },
  {
    id: 'products-2',
    question: 'Do products come with warranties?',
    answer: 'Most products come with manufacturer warranties. Warranty terms vary by product and brand. Check the product page or contact support for specific warranty information.',
    category: 'products',
    helpful: 88
  },
  {
    id: 'products-3',
    question: 'How do I leave a product review?',
    answer: 'After purchasing a product, you can leave a review in your account under "Order History." Find the product and click "Write Review."',
    category: 'products',
    helpful: 45
  },

  // Account & Billing
  {
    id: 'account-1',
    question: 'How do I create an account?',
    answer: 'Click "Sign Up" at the top of any page, enter your email and create a password. You can also sign up using your Google or Facebook account for faster registration.',
    category: 'account',
    helpful: 134
  },
  {
    id: 'account-2',
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, Apple Pay, and Google Pay for your convenience.',
    category: 'account',
    helpful: 145
  },
  {
    id: 'account-3',
    question: 'How do I update my billing information?',
    answer: 'Log into your account, go to "Account Settings," then "Payment Methods." You can add, remove, or update your payment information there.',
    category: 'account',
    helpful: 67
  },
  {
    id: 'account-4',
    question: 'I forgot my password. How do I reset it?',
    answer: 'Click "Forgot Password" on the login page, enter your email address, and we\'ll send you a password reset link. Follow the instructions in the email.',
    category: 'account',
    helpful: 91
  },

  // General
  {
    id: 'general-1',
    question: 'What is Aveenix and how does it work?',
    answer: 'Aveenix is a comprehensive unified SaaS and e-commerce platform that combines multiple business tools into one integrated ecosystem. It includes e-commerce capabilities, business management tools, and AI-powered automation.',
    category: 'general',
    helpful: 203
  },
  {
    id: 'general-2',
    question: 'How do I get started with Aveenix?',
    answer: 'Getting started is simple! Sign up for a free account, complete the onboarding process, and choose the modules that best fit your business needs. Our setup wizard will guide you through the process.',
    category: 'general',
    helpful: 156
  },
  {
    id: 'general-3',
    question: 'Is there a mobile app?',
    answer: 'Yes, we offer mobile apps for both iOS and Android that allow you to manage your business on the go. Download them from the App Store or Google Play Store.',
    category: 'general',
    helpful: 89
  },

  // Technical Support
  {
    id: 'technical-1',
    question: 'I\'m having trouble with the platform. What should I do?',
    answer: 'First, try refreshing the page or clearing your browser cache. If the issue persists, contact our technical support team through live chat or email with details about the problem.',
    category: 'technical',
    helpful: 78
  },
  {
    id: 'technical-2',
    question: 'Can I integrate Aveenix with other tools?',
    answer: 'Yes! Aveenix offers extensive integration capabilities with popular tools like Shopify, WooCommerce, QuickBooks, and many others. Check our integrations page for the full list.',
    category: 'technical',
    helpful: 112
  },
  {
    id: 'technical-3',
    question: 'Is my data secure on Aveenix?',
    answer: 'Absolutely. We employ enterprise-grade security measures including SSL encryption, regular security audits, SOC 2 compliance, and GDPR compliance. Your data is stored in secure data centers with 24/7 monitoring.',
    category: 'technical',
    helpful: 167
  }
];

// Get FAQs by category
export const getFAQsByCategory = (category: string): FAQItem[] => {
  if (category === 'all') {
    return faqData;
  }
  return faqData.filter(faq => faq.category === category);
};

// Get top FAQs for preview (most helpful across all categories)
export const getTopFAQs = (limit: number = 6): FAQItem[] => {
  return faqData
    .sort((a, b) => (b.helpful || 0) - (a.helpful || 0))
    .slice(0, limit);
};

// Get FAQs for specific categories (for contact page preview)
export const getContactFAQs = (): FAQItem[] => {
  const contactRelevantCategories = ['orders', 'returns', 'account', 'technical'];
  return faqData
    .filter(faq => contactRelevantCategories.includes(faq.category))
    .sort((a, b) => (b.helpful || 0) - (a.helpful || 0))
    .slice(0, 8);
};