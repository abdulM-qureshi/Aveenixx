import { FileText, Shield, Lock, Store, Map, ScrollText, RotateCcw, Truck } from "lucide-react";

export interface PolicyItem {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  description?: string;
}

export const legalPolicies: PolicyItem[] = [
  {
    id: 'cookie-policy',
    name: 'Cookie Policy',
    icon: FileText,
    href: '/legal/cookie-policy',
    description: 'Learn about our cookie usage and privacy practices'
  },
  {
    id: 'privacy-policy',
    name: 'Privacy Policy',
    icon: Shield,
    href: '/privacy-policy',
    description: 'Understand how we protect and use your personal information'
  },
  {
    id: 'security-policy',
    name: 'Security Policy',
    icon: Lock,
    href: '/legal/security-policy',
    description: 'Our commitment to keeping your data safe and secure'
  },
  {
    id: 'seller-policy',
    name: 'Seller Policy',
    icon: Store,
    href: '/legal/seller-policy',
    description: 'Guidelines and policies for sellers on our platform'
  },
  {
    id: 'site-map',
    name: 'Site Map',
    icon: Map,
    href: '/sitemap',
    description: 'Navigate through all pages and sections of our website'
  },
  {
    id: 'terms-of-service',
    name: 'Terms of Service',
    icon: ScrollText,
    href: '/terms-of-service',
    description: 'Terms and conditions for using our platform'
  },
  {
    id: 'returns-policy',
    name: 'Returns Policy',
    icon: RotateCcw,
    href: '/returns',
    description: 'Learn about our return and refund policies'
  },
  {
    id: 'shipping-policy',
    name: 'Shipping Policy',
    icon: Truck,
    href: '/shipping-info',
    description: 'Information about shipping options and delivery'
  }
];

export const getPolicy = (id: string): PolicyItem | undefined => {
  return legalPolicies.find(policy => policy.id === id);
};

export const getPolicyByName = (name: string): PolicyItem | undefined => {
  return legalPolicies.find(policy => policy.name.toLowerCase() === name.toLowerCase());
};