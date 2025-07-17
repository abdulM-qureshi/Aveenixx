// Contact Page Data
import { Mail, Phone, MessageCircle, Headphones, MapPin, Clock, Globe } from 'lucide-react';

export const contactMethods = [
  {
    title: 'Email Support',
    description: 'Get detailed help via email',
    contact: 'support@aveenix.com',
    response: 'Response within 24 hours',
    icon: Mail
  },
  {
    title: 'Phone Support',
    description: 'Speak directly with our team',
    contact: '+1 (555) 123-4567',
    response: 'Mon-Fri: 9AM-6PM EST',
    icon: Phone
  },
  {
    title: 'Live Chat',
    description: 'Instant messaging support',
    contact: 'Chat with us now',
    response: 'Average response: 2 minutes',
    icon: MessageCircle
  },
  {
    title: 'Help Center',
    description: 'Browse our knowledge base',
    contact: 'Visit Help Center',
    response: 'Self-service 24/7',
    icon: Headphones
  }
];

export const offices = [
  {
    city: 'New York',
    address: '123 Business Ave, Suite 100, New York, NY 10001',
    phone: '+1 (555) 123-4567',
    email: 'ny@aveenix.com',
    manager: 'John Smith',
    timezone: 'EST',
    hours: 'Mon-Fri: 9AM-6PM'
  }
];

export const businessHours = {
  weekdays: '9:00 AM - 6:00 PM',
  saturday: '10:00 AM - 4:00 PM',
  sunday: 'Closed',
  onlineSupport: '24/7 Online Support Available'
};