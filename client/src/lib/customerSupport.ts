import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  MessageSquare, 
  Headphones,
  FileText,
  Star,
  User,
  Globe
} from 'lucide-react';

export interface ContactMethod {
  icon: any;
  title: string;
  description: string;
  contact: string;
  response: string;
}

export interface SupportCategory {
  id: string;
  name: string;
  icon: any;
  description: string;
  articles: number;
}

export interface Office {
  city: string;
  address: string;
  phone: string;
  email: string;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
  helpful: number;
}

export const contactMethods: ContactMethod[] = [
  {
    icon: Mail,
    title: "Email Support",
    description: "Get help via email",
    contact: "support@aveenix.com",
    response: "Within 24 hours"
  },
  {
    icon: Phone,
    title: "Phone Support",
    description: "Speak with our team",
    contact: "+1 (555) 123-4567",
    response: "Mon-Fri 9AM-6PM EST"
  },
  {
    icon: MessageSquare,
    title: "Live Chat",
    description: "Chat with support",
    contact: "Available on our platform",
    response: "Real-time assistance"
  },
  {
    icon: Headphones,
    title: "Technical Support",
    description: "For platform issues",
    contact: "tech@aveenix.com",
    response: "Within 12 hours"
  }
];

export const supportCategories: SupportCategory[] = [
  {
    id: 'orders',
    name: 'Orders & Shipping',
    icon: FileText,
    description: 'Track orders, shipping issues, delivery questions',
    articles: 12
  },
  {
    id: 'returns',
    name: 'Returns & Refunds',
    icon: Star,
    description: 'Return policy, refund status, exchange process',
    articles: 8
  },
  {
    id: 'products',
    name: 'Product Support',
    icon: Phone,
    description: 'Technical support, warranties, product guides',
    articles: 15
  },
  {
    id: 'account',
    name: 'Account & Billing',
    icon: User,
    description: 'Account settings, payment methods, billing',
    articles: 10
  }
];

export const offices: Office[] = [
  {
    city: "New York",
    address: "123 Business Ave, Suite 500\nNew York, NY 10001",
    phone: "+1 (555) 123-4567",
    email: "ny@aveenix.com"
  },
  {
    city: "San Francisco",
    address: "456 Tech Street, Floor 12\nSan Francisco, CA 94105",
    phone: "+1 (555) 987-6543",
    email: "sf@aveenix.com"
  },
  {
    city: "London",
    address: "789 Commerce Road\nLondon, UK EC1A 1BB",
    phone: "+44 20 7123 4567",
    email: "london@aveenix.com"
  }
];

export const faqItems: FAQItem[] = [
  {
    id: 1,
    question: 'How can I track my order?',
    answer: 'You can track your order using the tracking number sent to your email or through the Orders section in your account.',
    helpful: 156
  },
  {
    id: 2,
    question: 'What is your return policy?',
    answer: 'We offer a 30-day return policy for most items. Items must be in original condition with all packaging.',
    helpful: 89
  },
  {
    id: 3,
    question: 'How long does shipping take?',
    answer: 'Standard shipping takes 3-5 business days. Express shipping is available for next-day delivery.',
    helpful: 124
  },
  {
    id: 4,
    question: 'Do you offer international shipping?',
    answer: 'Yes, we ship to over 50 countries worldwide. International shipping times vary by location.',
    helpful: 67
  },
  {
    id: 5,
    question: 'How do I cancel my order?',
    answer: 'Orders can be cancelled within 1 hour of placement. Contact support immediately for assistance.',
    helpful: 98
  },
  {
    id: 6,
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, PayPal, Apple Pay, and Google Pay for your convenience.',
    helpful: 145
  }
];

export const businessHours = {
  weekdays: "9:00 AM - 6:00 PM EST",
  saturday: "10:00 AM - 4:00 PM EST",
  sunday: "Closed",
  onlineSupport: "24/7 Online Support Available"
};