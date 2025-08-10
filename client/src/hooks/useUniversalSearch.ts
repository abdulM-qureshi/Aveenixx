import { useState, useEffect, useMemo } from 'react';
import { useLocation } from 'wouter';
import { useSearchContext } from '@/contexts/SearchContext';

export interface SearchResult {
  id: string;
  title: string;
  description: string;
  type: 'product' | 'notification' | 'page' | 'help';
  url?: string;
  action?: () => void;
  icon?: string;
  category?: string;
  relevance?: number;
  price?: number;
  rating?: number;
  imageUrl?: string;
}

export const useUniversalSearch = () => {
  const [query, setQuery] = useState('');
  const [location] = useLocation();
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  
  // Get real data from SearchContext
  const { 
    products, 
    categories, 
    performSearch, 
    filters, 
    selectedCategory, 
    selectedSubcategory,
    navigateToCategory 
  } = useSearchContext();

  // Static data for other search types
  const mockNotifications = [
    { id: 'notif_1', title: 'Order Shipped', description: 'Your order #12345 has been shipped', icon: 'package' },
    { id: 'notif_2', title: 'Payment Received', description: 'Payment for order #12346 received', icon: 'credit-card' },
    { id: 'notif_3', title: 'New Review', description: 'New review received for product', icon: 'star' },
    { id: 'notif_4', title: 'Price Drop Alert', description: 'Price dropped for item in your wishlist', icon: 'dollar-sign' },
  ];

  const mockPages = [
    { id: 'page_1', title: 'Home', description: 'Main homepage', url: '/', icon: 'home' },
    { id: 'page_2', title: 'Categories', description: 'Browse product categories', url: '/categories', icon: 'shopping-bag' },
    { id: 'page_3', title: 'Account Dashboard', description: 'Manage your account', url: '/account', icon: 'user' },
    { id: 'page_4', title: 'Cart', description: 'Shopping cart', url: '/cart', icon: 'shopping-cart' },
    { id: 'page_5', title: 'Wishlist', description: 'Saved items', url: '/wishlist', icon: 'heart' },
    { id: 'page_6', title: 'Orders', description: 'Order history', url: '/orders', icon: 'clipboard' },
    { id: 'page_7', title: 'Settings', description: 'Account settings', url: '/settings', icon: 'settings' },
  ];

  const mockHelp = [
    { id: 'help_1', title: 'How to place an order', description: 'Step-by-step guide to ordering', icon: 'help-circle' },
    { id: 'help_2', title: 'Return policy', description: 'Information about returns', icon: 'undo' },
    { id: 'help_3', title: 'Shipping information', description: 'Delivery times and costs', icon: 'truck' },
    { id: 'help_4', title: 'Payment methods', description: 'Accepted payment options', icon: 'credit-card' },
  ];

  // Filter and search logic using real data
  const filteredResults = useMemo(() => {
    if (!query.trim()) return [];

    const results: SearchResult[] = [];
    const lowerQuery = query.toLowerCase();

    // Search products using real data from SearchContext
    const contextAwareProducts = performSearch(query, {
      // If we're on categories page, respect current category selection
      ...(location.includes('/categories') && selectedCategory !== 'all' ? {
        category: selectedCategory,
        subcategory: selectedSubcategory
      } : {}),
      ...filters
    });

    contextAwareProducts.slice(0, 8).forEach(product => {
      results.push({
        id: product.id,
        title: product.name,
        description: product.description,
        type: 'product',
        url: `/categories?product=${product.id}`,
        icon: 'package',
        category: product.category,
        price: product.price,
        rating: product.rating,
        imageUrl: product.imageUrl,
        relevance: product.name.toLowerCase().includes(lowerQuery) ? 10 : 5,
        action: () => {
          // Navigate to categories page with this product's category selected
          const productCategory = categories.find(cat => {
            const mappedCategories = getCategoryMappings()[cat.name] || [cat.name];
            return mappedCategories.some((mapped: string) => 
              mapped.toLowerCase() === product.category.toLowerCase()
            );
          });
          if (productCategory) {
            navigateToCategory(productCategory.id, product.categoryId);
          }
        }
      });
    });

    // Search notifications (context-aware - show more on notifications page)
    const showMoreNotifications = location.includes('/notifications') || location.includes('/account');
    const notificationLimit = showMoreNotifications ? mockNotifications.length : 2;
    
    mockNotifications.slice(0, notificationLimit).forEach(notification => {
      if (notification.title.toLowerCase().includes(lowerQuery) || 
          notification.description.toLowerCase().includes(lowerQuery)) {
        results.push({
          id: notification.id,
          title: notification.title,
          description: notification.description,
          type: 'notification',
          action: () => console.log(`Open notification: ${notification.title}`),
          icon: notification.icon,
          relevance: 8
        });
      }
    });

    // Search pages
    mockPages.forEach(page => {
      if (page.title.toLowerCase().includes(lowerQuery) || 
          page.description.toLowerCase().includes(lowerQuery)) {
        results.push({
          id: page.id,
          title: page.title,
          description: page.description,
          type: 'page',
          url: page.url,
          icon: page.icon,
          relevance: 6
        });
      }
    });

    // Search help
    mockHelp.forEach(help => {
      if (help.title.toLowerCase().includes(lowerQuery) || 
          help.description.toLowerCase().includes(lowerQuery)) {
        results.push({
          id: help.id,
          title: help.title,
          description: help.description,
          type: 'help',
          action: () => console.log(`Open help: ${help.title}`),
          icon: help.icon,
          relevance: 4
        });
      }
    });

    // Sort by relevance and return top 20 results
    return results.sort((a, b) => (b.relevance || 0) - (a.relevance || 0)).slice(0, 20);
  }, [query, location, products, performSearch, selectedCategory, selectedSubcategory, filters, categories, navigateToCategory]);

  // Helper function for category mappings
  const getCategoryMappings = (): Record<string, string[]> => ({
    'Electronics & Technology': ['Electronics', 'Computers', 'Smartphones', 'Electronics & Technology'],
    'Fashion & Apparel': ['Clothing', 'Footwear', 'Fashion & Apparel'],
    'Home & Garden': ['Home & Garden', 'Home Appliances'],
    'Automotive': ['Automotive'],
    'Arts & Crafts': ['Arts & Crafts'],
    'Health & Beauty': ['Health & Beauty'],
    'Books & Media': ['Books & Media'],
    'Baby & Kids': ['Baby & Kids'],
    'Food & Beverages': ['Food & Beverages'],
    'Sports & Outdoors': ['Sports & Outdoors'],
    'Office & Business': ['Office & Business'],
    'Pet Supplies': ['Pet Supplies'],
    'Jewelry & Accessories': ['Jewelry & Accessories'],
    'Tools & Hardware': ['Tools & Hardware']
  });

  // Update results when query changes
  useEffect(() => {
    setSearchResults(filteredResults);
  }, [filteredResults]);

  // Helper functions
  const getResultsByType = (type: string) => {
    return searchResults.filter(result => result.type === type);
  };

  const getResultCounts = () => {
    const counts = {
      total: searchResults.length,
      products: 0,
      notifications: 0,
      pages: 0,
      help: 0
    };

    searchResults.forEach(result => {
      switch (result.type) {
        case 'product':
          counts.products++;
          break;
        case 'notification':
          counts.notifications++;
          break;
        case 'page':
          counts.pages++;
          break;
        case 'help':
          counts.help++;
          break;
      }
    });

    return counts;
  };

  return {
    query,
    setQuery,
    searchResults,
    getResultsByType,
    getResultCounts,
    isSearching: query.trim().length > 0
  };
};