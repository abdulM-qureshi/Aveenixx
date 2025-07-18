import { FileText, Shield, Lock, Store, Map, ScrollText, RotateCcw, Truck, ShieldCheck, Gift, Cookie } from "lucide-react";

export interface PolicyItem {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  description?: string;
}

export const legalPolicies: PolicyItem[] = [
  {
    id: 'legal-policy',
    name: 'Legal Policy',
    icon: FileText,
    href: '/terms-of-service',
    description: 'Legal information and terms for using our platform'
  },
  {
    id: 'privacy-policy',
    name: 'Privacy Policy',
    icon: Shield,
    href: '/privacy-policy',
    description: 'Understand how we protect and use your personal information'
  },
  {
    id: 'returns-policy',
    name: 'Returns Policy',
    icon: RotateCcw,
    href: '/returns',
    description: 'Learn about our return and refund policies'
  },
  {
    id: 'security-policy',
    name: 'Security Policy',
    icon: Lock,
    href: '/security-policy',
    description: 'Our commitment to keeping your data safe and secure'
  },
  {
    id: 'seller-policy',
    name: 'Seller Policy',
    icon: Store,
    href: '/seller-policy',
    description: 'Guidelines and policies for sellers on our platform'
  },
  {
    id: 'shipping-policy',
    name: 'Shipping Policy',
    icon: Truck,
    href: '/shipping-info',
    description: 'Information about shipping options and delivery'
  },
  {
    id: 'buyer-protection',
    name: 'Buyer Protection',
    icon: ShieldCheck,
    href: '/buyer-protection',
    description: 'Learn about our buyer protection and guarantee policies'
  },
  {
    id: 'cashback-program',
    name: 'Cashback Program',
    icon: Gift,
    href: '/cashback-program',
    description: 'Discover our cashback rewards and loyalty program'
  },
  {
    id: 'cookie-policy',
    name: 'Cookie Policy',
    icon: Cookie,
    href: '/cookie-policy',
    description: 'Understand how we use cookies and tracking technologies'
  }
];

export const getPolicy = (id: string): PolicyItem | undefined => {
  return legalPolicies.find(policy => policy.id === id);
};

export const getPolicyByName = (name: string): PolicyItem | undefined => {
  return legalPolicies.find(policy => policy.name.toLowerCase() === name.toLowerCase());
};