import { Package, ShoppingCart, Users, FileText, MapPin, Store, Receipt, MessageSquare, BookOpen, Settings } from 'lucide-react';

export interface SearchResult {
  id: string;
  title: string;
  description: string;
  type: 'product' | 'order' | 'user' | 'page' | 'content' | 'vendor' | 'location' | 'faq';
  category: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
  priority: number;
  metadata?: {
    price?: string;
    status?: string;
    rating?: number;
    date?: string;
    location?: string;
  };
}

export interface SearchCategory {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

export const searchCategories: SearchCategory[] = [
  {
    id: 'products',
    name: 'Products',
    icon: Package,
    color: 'text-blue-600'
  },
  {
    id: 'orders',
    name: 'Orders',
    icon: ShoppingCart,
    color: 'text-green-600'
  },
  {
    id: 'vendors',
    name: 'Vendors',
    icon: Store,
    color: 'text-purple-600'
  },
  {
    id: 'users',
    name: 'Users',
    icon: Users,
    color: 'text-orange-600'
  },
  {
    id: 'pages',
    name: 'Pages',
    icon: FileText,
    color: 'text-indigo-600'
  },
  {
    id: 'content',
    name: 'Content',
    icon: BookOpen,
    color: 'text-teal-600'
  }
];

// Mock search data - in production, this would come from APIs
const mockSearchData: SearchResult[] = [
  // Products
  {
    id: 'prod-1',
    title: 'Wireless Bluetooth Headphones',
    description: 'Premium noise-cancelling wireless headphones with 30-hour battery life',
    type: 'product',
    category: 'Electronics',
    url: '/product/wireless-bluetooth-headphones',
    icon: Package,
    priority: 10,
    metadata: { price: '$89.99', rating: 4.5 }
  },
  {
    id: 'prod-2',
    title: 'Smart Home Hub',
    description: 'Control your smart devices with voice commands and mobile app',
    type: 'product',
    category: 'Smart Home',
    url: '/product/smart-home-hub',
    icon: Package,
    priority: 9,
    metadata: { price: '$149.99', rating: 4.8 }
  },
  {
    id: 'prod-3',
    title: 'Organic Coffee Beans',
    description: 'Fair trade organic coffee beans from Colombia, medium roast',
    type: 'product',
    category: 'Food & Beverage',
    url: '/product/organic-coffee-beans',
    icon: Package,
    priority: 8,
    metadata: { price: '$24.99', rating: 4.3 }
  },
  
  // Orders
  {
    id: 'order-1',
    title: 'Order #ORD-2025-001',
    description: 'Wireless Bluetooth Headphones - Delivered',
    type: 'order',
    category: 'Recent Orders',
    url: '/account?section=orders&order=ORD-2025-001',
    icon: ShoppingCart,
    priority: 9,
    metadata: { status: 'Delivered', date: '2025-01-15' }
  },
  {
    id: 'order-2',
    title: 'Order #ORD-2025-002',
    description: 'Smart Home Hub - In Transit',
    type: 'order',
    category: 'Active Orders',
    url: '/account?section=orders&order=ORD-2025-002',
    icon: ShoppingCart,
    priority: 8,
    metadata: { status: 'In Transit', date: '2025-01-18' }
  },
  
  // Vendors
  {
    id: 'vendor-1',
    title: 'TechGear Pro',
    description: 'Premium electronics and accessories with 5-star rating',
    type: 'vendor',
    category: 'Electronics Vendor',
    url: '/sellers/techgear-pro',
    icon: Store,
    priority: 8,
    metadata: { rating: 4.9, location: 'San Francisco, CA' }
  },
  {
    id: 'vendor-2',
    title: 'Artisan Coffee Co.',
    description: 'Specialty coffee roaster with organic and fair trade options',
    type: 'vendor',
    category: 'Food & Beverage Vendor',
    url: '/sellers/artisan-coffee-co',
    icon: Store,
    priority: 7,
    metadata: { rating: 4.7, location: 'Seattle, WA' }
  },
  
  // Pages
  {
    id: 'page-1',
    title: 'Account Dashboard',
    description: 'Manage your orders, wishlist, and account settings',
    type: 'page',
    category: 'Account',
    url: '/account',
    icon: Settings,
    priority: 7
  },
  {
    id: 'page-2',
    title: 'Compare Products',
    description: 'Side-by-side product comparison tool',
    type: 'page',
    category: 'Shopping Tools',
    url: '/compare',
    icon: FileText,
    priority: 6
  },
  {
    id: 'page-3',
    title: 'Store Locator',
    description: 'Find AVEENIX stores and pickup locations near you',
    type: 'page',
    category: 'Store Information',
    url: '/store-locator',
    icon: MapPin,
    priority: 6
  },
  {
    id: 'page-4',
    title: 'Shipping Information',
    description: 'Delivery options, tracking, and shipping policies',
    type: 'page',
    category: 'Support',
    url: '/shipping',
    icon: FileText,
    priority: 5
  },
  
  // Content & FAQ
  {
    id: 'faq-1',
    title: 'How to track my order?',
    description: 'Step-by-step guide to tracking your order status and delivery',
    type: 'faq',
    category: 'Order Support',
    url: '/contact#faq',
    icon: MessageSquare,
    priority: 8
  },
  {
    id: 'faq-2',
    title: 'Return Policy Guidelines',
    description: 'Learn about our 30-day return policy and refund process',
    type: 'faq',
    category: 'Returns & Refunds',
    url: '/returns',
    icon: MessageSquare,
    priority: 7
  },
  {
    id: 'content-1',
    title: 'About AVEENIX',
    description: 'Learn about our mission, values, and company history',
    type: 'content',
    category: 'Company Info',
    url: '/about',
    icon: BookOpen,
    priority: 6
  }
];

export class UniversalSearchService {
  private static instance: UniversalSearchService;
  private searchData: SearchResult[] = mockSearchData;
  private recentSearches: string[] = [];
  
  static getInstance(): UniversalSearchService {
    if (!this.instance) {
      this.instance = new UniversalSearchService();
    }
    return this.instance;
  }
  
  search(query: string, filters?: {
    types?: string[];
    categories?: string[];
    limit?: number;
  }): SearchResult[] {
    if (!query.trim()) return [];
    
    const searchTerm = query.toLowerCase().trim();
    this.addToRecentSearches(query);
    
    let results = this.searchData.filter(item => {
      // Text matching
      const titleMatch = item.title.toLowerCase().includes(searchTerm);
      const descriptionMatch = item.description.toLowerCase().includes(searchTerm);
      const categoryMatch = item.category.toLowerCase().includes(searchTerm);
      
      const textMatch = titleMatch || descriptionMatch || categoryMatch;
      
      // Filter by types if specified
      if (filters?.types && filters.types.length > 0) {
        const typeMatch = filters.types.includes(item.type);
        return textMatch && typeMatch;
      }
      
      // Filter by categories if specified
      if (filters?.categories && filters.categories.length > 0) {
        const categoryMatch = filters.categories.includes(item.category);
        return textMatch && categoryMatch;
      }
      
      return textMatch;
    });
    
    // Sort by priority and relevance
    results.sort((a, b) => {
      // Prioritize exact title matches
      const aExactTitle = a.title.toLowerCase() === searchTerm;
      const bExactTitle = b.title.toLowerCase() === searchTerm;
      if (aExactTitle && !bExactTitle) return -1;
      if (!aExactTitle && bExactTitle) return 1;
      
      // Then by priority
      return b.priority - a.priority;
    });
    
    // Limit results if specified
    if (filters?.limit) {
      results = results.slice(0, filters.limit);
    }
    
    return results;
  }
  
  getSearchSuggestions(query: string): string[] {
    if (!query.trim()) return this.getPopularSearches();
    
    const searchTerm = query.toLowerCase();
    const suggestions = new Set<string>();
    
    // Add title-based suggestions
    this.searchData.forEach(item => {
      const words = item.title.toLowerCase().split(' ');
      words.forEach(word => {
        if (word.includes(searchTerm) && word.length > 2) {
          suggestions.add(word);
        }
      });
      
      // Add full title if it starts with search term
      if (item.title.toLowerCase().startsWith(searchTerm)) {
        suggestions.add(item.title);
      }
    });
    
    return Array.from(suggestions).slice(0, 8);
  }
  
  getPopularSearches(): string[] {
    return [
      'wireless headphones',
      'smart home',
      'coffee',
      'track order',
      'return policy',
      'shipping info',
      'account settings'
    ];
  }
  
  getRecentSearches(): string[] {
    return this.recentSearches.slice(0, 5);
  }
  
  private addToRecentSearches(query: string): void {
    const cleanQuery = query.trim();
    if (!cleanQuery) return;
    
    // Remove if already exists
    this.recentSearches = this.recentSearches.filter(item => item !== cleanQuery);
    
    // Add to beginning
    this.recentSearches.unshift(cleanQuery);
    
    // Keep only last 10 searches
    this.recentSearches = this.recentSearches.slice(0, 10);
    
    // Store in localStorage
    try {
      localStorage.setItem('aveenix_recent_searches', JSON.stringify(this.recentSearches));
    } catch (error) {
      console.warn('Could not save recent searches to localStorage:', error);
    }
  }
  
  loadRecentSearches(): void {
    try {
      const stored = localStorage.getItem('aveenix_recent_searches');
      if (stored) {
        this.recentSearches = JSON.parse(stored);
      }
    } catch (error) {
      console.warn('Could not load recent searches from localStorage:', error);
      this.recentSearches = [];
    }
  }
  
  clearRecentSearches(): void {
    this.recentSearches = [];
    try {
      localStorage.removeItem('aveenix_recent_searches');
    } catch (error) {
      console.warn('Could not clear recent searches from localStorage:', error);
    }
  }
  
  getCategoryResults(categoryId: string): SearchResult[] {
    const categoryTypeMap: { [key: string]: string[] } = {
      'products': ['product'],
      'orders': ['order'],
      'vendors': ['vendor'],
      'users': ['user'],
      'pages': ['page'],
      'content': ['content', 'faq']
    };
    
    const types = categoryTypeMap[categoryId] || [];
    return this.searchData
      .filter(item => types.includes(item.type))
      .sort((a, b) => b.priority - a.priority)
      .slice(0, 10);
  }
}