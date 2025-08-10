import React, { createContext, useContext, useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  categoryId?: string;
  brand: string;
  imageUrl: string;
  rating: number;
  reviewCount: number;
  isOnSale: boolean;
  originalPrice?: number;
  discountPercentage?: number;
}

export interface Category {
  id: string;
  name: string;
  productCount: number;
  subcategories: Subcategory[];
  icon: any;
}

export interface Subcategory {
  id: string;
  name: string;
  productCount: number;
  trending?: boolean;
  icon: any;
}

export interface SearchFilters {
  category?: string;
  subcategory?: string;
  priceRange?: [number, number];
  brands?: string[];
  rating?: number;
  onSaleOnly?: boolean;
  sortBy?: string;
}

export interface SearchContextType {
  // Data
  products: Product[];
  categories: Category[];
  isLoading: boolean;
  
  // Search state
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  searchResults: Product[];
  
  // Filters
  filters: SearchFilters;
  setFilters: (filters: SearchFilters) => void;
  updateFilter: <K extends keyof SearchFilters>(key: K, value: SearchFilters[K]) => void;
  clearFilters: () => void;
  
  // Category selection
  selectedCategory: string;
  selectedSubcategory: string;
  setSelectedCategory: (categoryId: string, subcategoryId?: string) => void;
  
  // Actions
  performSearch: (query: string, filters?: SearchFilters) => Product[];
  navigateToCategory: (categoryId: string, subcategoryId?: string) => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export const useSearchContext = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearchContext must be used within a SearchProvider');
  }
  return context;
};

export const SearchProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // State
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<SearchFilters>({});
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState('');

  // Fetch real data from APIs
  const { data: apiProducts = [], isLoading: productsLoading } = useQuery({
    queryKey: ['/api/products'],
    staleTime: 5 * 60 * 1000,
  });

  const { data: apiCategories = [], isLoading: categoriesLoading } = useQuery({
    queryKey: ['/api/categories/master'],
    staleTime: 5 * 60 * 1000,
  });

  const isLoading = productsLoading || categoriesLoading;

  // Transform API products to our interface
  const products: Product[] = (apiProducts as any[]).map((product: any) => ({
    id: product.id || product.productId,
    name: product.name || product.title,
    description: product.description || product.shortDescription || '',
    price: parseFloat(product.price) || 0,
    category: product.category || 'Uncategorized',
    categoryId: product.categoryId,
    brand: product.brand || 'Unknown',
    imageUrl: product.imageUrl || product.image || '/placeholder-product.jpg',
    rating: parseFloat(product.rating) || 0,
    reviewCount: parseInt(product.reviewCount) || 0,
    isOnSale: product.isOnSale || product.salePrice < product.regularPrice,
    originalPrice: parseFloat(product.regularPrice) || undefined,
    discountPercentage: product.discountPercentage || 0
  }));

  // Transform API categories to our interface
  const categories: Category[] = apiCategories as Category[];

  // Perform search with current query and filters
  const performSearch = (query: string, searchFilters?: SearchFilters): Product[] => {
    const activeFilters = searchFilters || filters;
    let filtered = [...products];

    // Text search
    if (query.trim()) {
      const lowerQuery = query.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(lowerQuery) ||
        product.description.toLowerCase().includes(lowerQuery) ||
        product.category.toLowerCase().includes(lowerQuery) ||
        product.brand.toLowerCase().includes(lowerQuery)
      );
    }

    // Category filter
    if (activeFilters.category && activeFilters.category !== 'all') {
      if (activeFilters.subcategory) {
        filtered = filtered.filter(product => product.categoryId === activeFilters.subcategory);
      } else {
        // Filter by main category
        const category = categories.find(cat => cat.id === activeFilters.category);
        if (category) {
          const categoryMapping: { [key: string]: string[] } = {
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
          };

          const mappedCategories = categoryMapping[category.name] || [category.name];
          filtered = filtered.filter(product =>
            mappedCategories.some(mappedName =>
              product.category.toLowerCase().trim() === mappedName.toLowerCase().trim()
            )
          );
        }
      }
    }

    // Price range filter
    if (activeFilters.priceRange) {
      const [min, max] = activeFilters.priceRange;
      filtered = filtered.filter(product => product.price >= min && product.price <= max);
    }

    // Brand filter
    if (activeFilters.brands && activeFilters.brands.length > 0) {
      filtered = filtered.filter(product => activeFilters.brands!.includes(product.brand));
    }

    // Rating filter
    if (activeFilters.rating && activeFilters.rating > 0) {
      filtered = filtered.filter(product => product.rating >= activeFilters.rating!);
    }

    // Sale filter
    if (activeFilters.onSaleOnly) {
      filtered = filtered.filter(product => product.isOnSale);
    }

    // Sort results
    switch (activeFilters.sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'bestselling':
        filtered.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case 'relevance':
      default:
        // Keep natural order for relevance
        break;
    }

    return filtered;
  };

  // Get search results based on current query and filters
  const searchResults = performSearch(searchQuery, filters);

  // Update individual filter
  const updateFilter = <K extends keyof SearchFilters>(key: K, value: SearchFilters[K]) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  // Clear all filters
  const clearFilters = () => {
    setFilters({});
    setSelectedCategory('all');
    setSelectedSubcategory('');
  };

  // Handle category selection
  const handleSetSelectedCategory = (categoryId: string, subcategoryId?: string) => {
    setSelectedCategory(categoryId);
    setSelectedSubcategory(subcategoryId || '');
    updateFilter('category', categoryId);
    updateFilter('subcategory', subcategoryId);
  };

  // Navigate to category (for search results)
  const navigateToCategory = (categoryId: string, subcategoryId?: string) => {
    handleSetSelectedCategory(categoryId, subcategoryId);
    // The actual navigation should be handled by the component
  };

  // Sync local filters with selected category/subcategory
  useEffect(() => {
    if (selectedCategory !== 'all') {
      updateFilter('category', selectedCategory);
      updateFilter('subcategory', selectedSubcategory);
    }
  }, [selectedCategory, selectedSubcategory]);

  const contextValue: SearchContextType = {
    // Data
    products,
    categories,
    isLoading,
    
    // Search state
    searchQuery,
    setSearchQuery,
    searchResults,
    
    // Filters
    filters,
    setFilters,
    updateFilter,
    clearFilters,
    
    // Category selection
    selectedCategory,
    selectedSubcategory,
    setSelectedCategory: handleSetSelectedCategory,
    
    // Actions
    performSearch,
    navigateToCategory,
  };

  return (
    <SearchContext.Provider value={contextValue}>
      {children}
    </SearchContext.Provider>
  );
};