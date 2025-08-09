import { useState, useEffect, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'wouter';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';
import ProductCard from '@/components/ProductCard';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Layers, ChevronRight, ChevronDown, Filter, 
  Grid3x3, List, Star, Heart, Eye, Scale,
  ShoppingCart, ChevronUp, Bell, Smartphone, Laptop,
  Headphones, Camera, Shirt, Home, Utensils, Dumbbell,
  Car, Book, Baby, Zap, Flame, Expand, Minimize,
  BarChart3, Trophy, Briefcase, Backpack
} from 'lucide-react';

export default function CategoriesPage() {
  // State management
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('');
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('relevance');
  const [displayedProducts, setDisplayedProducts] = useState(12); // How many products to show
  const [productsPerPage] = useState(12);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isSwitchingCategory, setIsSwitchingCategory] = useState(false);
  
  // Filter states
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [ratingFilter, setRatingFilter] = useState(0);

  const [showOnSaleOnly, setShowOnSaleOnly] = useState(false);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [allExpanded, setAllExpanded] = useState(false);
  

  
  // Advanced filter features
  const [savedFilters, setSavedFilters] = useState<any[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [showSaveFilterModal, setShowSaveFilterModal] = useState(false);
  const [filterName, setFilterName] = useState('');
  const [showFilterHistory, setShowFilterHistory] = useState(false);

  // Helper function to get category icon based on name
  const getCategoryIcon = (categoryName: string) => {
    const iconMap: { [key: string]: any } = {
      'Electronics & Technology': Zap,
      'Electronics': Zap,
      'Fashion & Apparel': Shirt,
      'Fashion': Shirt,
      'Home & Garden': Home,
      'Home': Home,
      'Sports & Outdoors': Dumbbell,
      'Sports & Fitness': Dumbbell,
      'Sports': Dumbbell,
      'Automotive': Car,
      'Books & Media': Book,
      'Books': Book,
      'Health & Beauty': Heart,
      'Health': Heart,
      'Beauty': Heart,
      'Toys & Games': Baby,
      'Toys': Baby,
      'Games': Baby,
      'Jewelry & Accessories': Trophy,
      'Jewelry': Trophy,
      'Accessories': Trophy,
      'Pet Supplies': Heart,
      'Pet': Heart,
      'Office & Business': Briefcase,
      'Office': Briefcase,
      'Business': Briefcase,
      'Arts & Crafts': Flame,
      'Arts': Flame,
      'Crafts': Flame,
      'Food & Beverages': Utensils,
      'Food': Utensils,
      'Beverages': Utensils,
      'Tools & Hardware': Layers,
      'Tools': Layers,
      'Hardware': Layers,
      'Industrial & Scientific': Zap,
      'Industrial': Zap,
      'Scientific': Zap,
      'Musical Instruments': Heart,
      'Musical': Heart,
      'Instruments': Heart,
      'Baby & Kids': Baby,
      'Baby': Baby,
      'Kids': Baby,
      'Travel & Luggage': Backpack,
      'Travel': Backpack,
      'Luggage': Backpack,
      'Collectibles & Antiques': Trophy,
      'Collectibles': Trophy,
      'Antiques': Trophy,
      'Party & Events': Flame,
      'Party': Flame,
      'Events': Flame,
      // Additional common variations
      'Technology': Zap,
      'Apparel': Shirt,
      'Garden': Home,
      'Outdoor': Dumbbell,
      'Outdoors': Dumbbell,
      'Media': Book,
      'Gaming': Baby,
      'Fitness': Dumbbell,
      'Religious & Spiritual': Heart,
      'Religious': Heart,
      'Spiritual': Heart
    };
    return iconMap[categoryName] || Layers;
  };

  // Helper function to get icon for subcategory
  const getSubcategoryIcon = (subcategoryName: string) => {
    const iconMap: { [key: string]: any } = {
      // Electronics subcategories
      'Laptops': Laptop,
      'Computers': Laptop,
      'Smartphones': Smartphone,
      'Mobile Phones': Smartphone,
      'Headphones': Headphones,
      'Audio': Headphones,
      'Cameras': Camera,
      'Photography': Camera,
      'Gaming': Baby,
      'Video Games': Baby,
      'Wearable Tech': Smartphone,
      'Smart Home': Home,
      'Tablets': Laptop,
      'TV & Video': Camera,
      'Networking': Zap,
      
      // Fashion subcategories
      "Men's Clothing": Shirt,
      "Women's Clothing": Shirt,
      'Shoes': Layers,
      'Footwear': Layers,
      'Accessories': Trophy,
      'Bags': Backpack,
      'Jewelry': Trophy,
      'Watches': Trophy,
      'Sunglasses': Eye,
      'Activewear': Dumbbell,
      
      // Home & Garden
      'Furniture': Home,
      'Home Decor': Home,
      'Kitchen': Utensils,
      'Appliances': Home,
      'Bedding': Home,
      'Bath': Home,
      'Garden': Layers,
      'Tools': Layers,
      'Storage': Home,
      'Lighting': Zap,
      
      // Health & Beauty
      'Skincare': Heart,
      'Makeup': Heart,
      'Hair Care': Heart,
      'Personal Care': Heart,
      'Vitamins': Heart,
      'Medical': Heart,
      
      // Sports & Outdoors
      'Exercise & Fitness': Dumbbell,
      'Outdoor Recreation': Dumbbell,
      'Team Sports': Dumbbell,
      'Water Sports': Dumbbell,
      'Winter Sports': Dumbbell,
      'Hunting': Dumbbell,
      'Fishing': Dumbbell,
      
      // Automotive
      'Car Accessories': Car,
      'Car Electronics': Car,
      'Car Care': Car,
      'Motorcycle': Car,
      'Auto Parts': Car,
      'Tires': Car,
      
      // Books & Media
      'Books': Book,
      'E-books': Book,
      'Audiobooks': Book,
      'Movies': Camera,
      'Music': Heart,
      'Magazines': Book,
      
      // Toys & Games
      'Action Figures': Baby,
      'Board Games': Baby,
      'Educational': Baby,
      'Dolls': Baby,
      'Building Sets': Baby,
      'Outdoor Play': Baby,
      
      // Office & Business
      'Office Supplies': Briefcase,
      'Office Furniture': Briefcase,
      'Office Electronics': Briefcase,
      'Software': Briefcase,
      
      // Other categories
      'Pet Food': Heart,
      'Pet Toys': Heart,
      'Pet Care': Heart,
      'Baby Gear': Baby,
      'Baby Clothing': Baby,
      'Baby Feeding': Baby,
      'Fine Jewelry': Trophy,
      'Fashion Jewelry': Trophy,
      'Power Tools': Layers,
      'Hand Tools': Layers,
      'Hardware': Layers,
      'Industrial Equipment': Zap,
      'Scientific Instruments': Zap,
      'Musical Instruments': Heart,
      'Audio Equipment': Headphones,
      'Collectibles': Trophy,
      'Antiques': Trophy,
      'Party Supplies': Flame,
      'Event Planning': Flame,
      'Travel Accessories': Backpack,
      'Luggage': Backpack,
      'Religious Items': Heart,
      'Spiritual': Heart
    };
    return iconMap[subcategoryName] || Layers;
  };

  // Fallback categories for loading state - moved before API fetch to avoid hoisting issues
  const fallbackCategories = [
    {
      id: 'electronics',
      name: 'Electronics',
      icon: Zap,
      productCount: 1245,
      subcategories: [
        { id: 'laptops', name: 'Laptops', icon: Laptop, productCount: 89, trending: false },
        { id: 'smartphones', name: 'Smartphones', icon: Smartphone, productCount: 156, trending: true },
        { id: 'headphones', name: 'Headphones', icon: Headphones, productCount: 203, trending: false },
        { id: 'cameras', name: 'Cameras', icon: Camera, productCount: 74, trending: false },
      ]
    },
    {
      id: 'fashion',
      name: 'Fashion',
      icon: Shirt,
      productCount: 892,
      subcategories: [
        { id: 'mens', name: 'Men\'s Clothing', icon: Shirt, productCount: 234, trending: false },
        { id: 'womens', name: 'Women\'s Clothing', icon: Shirt, productCount: 445, trending: true },
        { id: 'shoes', name: 'Shoes', icon: Layers, productCount: 213, trending: false },
      ]
    },
    {
      id: 'home',
      name: 'Home & Garden',
      icon: Home,
      productCount: 567,
      subcategories: [
        { id: 'furniture', name: 'Furniture', icon: Home, productCount: 123, trending: false },
        { id: 'decor', name: 'Home Decor', icon: Home, productCount: 234, trending: false },
        { id: 'kitchen', name: 'Kitchen', icon: Utensils, productCount: 210, trending: true },
      ]
    },
    {
      id: 'sports',
      name: 'Sports & Fitness',
      icon: Dumbbell,
      productCount: 389,
      subcategories: [
        { id: 'gym', name: 'Gym Equipment', icon: Dumbbell, productCount: 67, trending: false },
        { id: 'outdoor', name: 'Outdoor Sports', icon: Layers, productCount: 145, trending: true },
        { id: 'activewear', name: 'Activewear', icon: Shirt, productCount: 177, trending: false },
      ]
    },
    {
      id: 'automotive',
      name: 'Automotive',
      icon: Car,
      productCount: 234,
      subcategories: [
        { id: 'parts', name: 'Auto Parts', icon: Car, productCount: 123, trending: false },
        { id: 'accessories', name: 'Accessories', icon: Layers, productCount: 89, trending: false },
        { id: 'tools', name: 'Tools', icon: Layers, productCount: 22, trending: false },
      ]
    }
  ];

  // Fetch master categories from API - this is the master source of truth (22 main categories only)
  const { data: apiCategories = [], isLoading: categoriesLoading } = useQuery({
    queryKey: ['/api/categories/master'],
    queryFn: async () => {
      const response = await fetch('/api/categories/master');
      if (!response.ok) throw new Error('Failed to fetch categories');
      return response.json();
    },
  });

  // Fetch subcategories from API
  const { data: apiSubcategories = [], isLoading: subcategoriesLoading } = useQuery({
    queryKey: ['/api/subcategories'],
    queryFn: async () => {
      const response = await fetch('/api/subcategories');
      if (!response.ok) throw new Error('Failed to fetch subcategories');
      return response.json();
    },
  });

  // Helper function to get subcategories for a category from API data
  const getSubcategoriesForCategory = (categoryName: string, categoryId?: number) => {
    if (!apiSubcategories.length) return [];
    
    // Filter subcategories by parent category
    const subcategories = apiSubcategories.filter((sub: any) => {
      // Try multiple matching strategies
      if (categoryId && sub.categoryId === categoryId) return true;
      if (sub.category?.name === categoryName) return true;
      if (sub.parentCategory === categoryName) return true;
      
      // Fallback: match by category name patterns
      const subCategoryName = sub.category?.name || '';
      if (subCategoryName.includes(categoryName) || categoryName.includes(subCategoryName)) return true;
      
      return false;
    });

    // Transform to UI format
    return subcategories.map((sub: any) => ({
      id: sub.slug || sub.name.toLowerCase().replace(/\s+/g, '-'),
      name: sub.name,
      icon: getSubcategoryIcon(sub.name),
      productCount: sub.productCount || 0,
      trending: sub.productCount > 50 // Mark as trending if high product count
    }));
  };

  // Transform API categories to include UI data (icons, subcategories, etc.)
  const categories = useMemo(() => {
    if (categoriesLoading || subcategoriesLoading) return fallbackCategories;
    
    // Filter out uncategorized and deduplicate categories by name using Set
    const filteredCategories = apiCategories.filter((cat: any) => 
      cat.name && cat.name.toLowerCase() !== 'uncategorized'
    );
    
    const uniqueCategories = Array.from(
      new Map(filteredCategories.map((cat: any) => [cat.name, cat])).values()
    );
    
    return uniqueCategories.map((cat: any) => ({
      id: cat.slug || cat.name.toLowerCase().replace(/\s+/g, '-'),
      name: cat.name,
      icon: getCategoryIcon(cat.name),
      productCount: cat.productCount || 0,
      subcategories: getSubcategoriesForCategory(cat.name, cat.id)
    }));
  }, [apiCategories, apiSubcategories, categoriesLoading, subcategoriesLoading]);

  // Using only real approved products from API - no mock data

  // Fetch products from API - this is the master source of truth
  const { data: apiProducts, isLoading: isProductsLoading } = useQuery({
    queryKey: ['/api/products'],
    queryFn: async () => {
      const response = await fetch('/api/products');
      if (!response.ok) throw new Error('Failed to fetch products');
      return response.json();
    }
  });

  // Transform API products to match the component's expected format
  const apiProductsTransformed = useMemo(() => {
    if (!apiProducts) return [];
    
    return apiProducts.filter((product: any) => 
      // Only show published products
      product.approvalStatus === 'published'
    ).map((product: any) => {
      // Get the category name from the product
      const categoryName = product.category || 'Uncategorized';
      const categoryId = categoryName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      
      return {
        id: product.id,
        name: product.name,
        image: product.imageUrl || '/placeholder-product.jpg',
        imageUrl: product.imageUrl || '/placeholder-product.jpg', // Add this for ProductCard compatibility
        images: [product.imageUrl || '/placeholder-product.jpg'],
        price: parseFloat(product.price) || 0,
        originalPrice: product.originalPrice ? parseFloat(product.originalPrice) : parseFloat(product.price),
        rating: parseFloat(product.rating) || 0,
        reviewCount: product.reviewCount || 0,
        brand: product.brand || 'Unknown',
        categoryId: categoryId,
        inStock: product.isInStock !== false,
        isNew: product.isNew || (new Date(product.createdAt) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)), // New if created within last 30 days
        isHot: product.isBestseller || false,
        lowStock: (product.stockQuantity || 0) < 10,
        isBestseller: product.isBestseller || false,
        description: product.description || '',
        category: categoryName,
        isOnSale: product.isOnSale || (product.originalPrice && parseFloat(product.originalPrice) > parseFloat(product.price)),
        createdAt: product.createdAt,
        discountPercentage: product.discountPercentage || 0
      };
    });
  }, [apiProducts]);

  // Use only real approved products from API
  const products = useMemo(() => {
    return apiProductsTransformed;
  }, [apiProductsTransformed]);

  // Auto-populate recently viewed for demonstration
  useEffect(() => {
    if (products.length > 0 && recentlyViewed.length === 0) {
      const sampleIds = products.slice(0, 3).map(p => p.id);
      setRecentlyViewed(sampleIds);
      localStorage.setItem('aveenix-recently-viewed', JSON.stringify(sampleIds));
    }
  }, [products.length, recentlyViewed.length]);

  // Helper functions
  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => 
      prev.includes(categoryId) 
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  // Expand/Collapse All Categories
  const toggleAllCategories = () => {
    if (allExpanded) {
      setExpandedCategories([]);
      setAllExpanded(false);
    } else {
      setExpandedCategories(categories.map(cat => cat.id));
      setAllExpanded(true);
    }
  };

  const selectCategory = (categoryId: string, subcategoryId?: string) => {
    setIsSwitchingCategory(true);
    setIsLoading(true);
    setTimeout(() => {
      setSelectedCategory(categoryId);
      setSelectedSubcategory(subcategoryId || '');
      setDisplayedProducts(12); // Reset to initial amount
      setIsLoading(false);
      setIsSwitchingCategory(false);
    }, 300);
  };

  // Clear all filters function
  const clearAllFilters = () => {
    setPriceRange([0, 5000]);
    setSelectedBrands([]);
    setRatingFilter(0);
    setShowOnSaleOnly(false);
    setSelectedCategory('all');
    setSelectedSubcategory('');
  };

  // Load saved filters and recently viewed from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('aveenix-saved-filters');
    const recent = localStorage.getItem('aveenix-recently-viewed');
    
    if (saved) {
      setSavedFilters(JSON.parse(saved));
    }
    if (recent) {
      setRecentlyViewed(JSON.parse(recent));
    }
  }, []);

  // Save current filter combination
  const saveCurrentFilter = () => {
    if (!filterName.trim()) return;
    
    const filterCombination = {
      id: Date.now().toString(),
      name: filterName,
      filters: {
        category: selectedCategory,
        subcategory: selectedSubcategory,
        priceRange,
        brands: selectedBrands,
        rating: ratingFilter,

        onSaleOnly: showOnSaleOnly
      },
      savedAt: new Date().toISOString(),
      productCount: filteredProducts.length
    };
    
    const newSavedFilters = [...savedFilters, filterCombination];
    setSavedFilters(newSavedFilters);
    localStorage.setItem('aveenix-saved-filters', JSON.stringify(newSavedFilters));
    setFilterName('');
    setShowSaveFilterModal(false);
  };

  // Apply saved filter
  const applySavedFilter = (savedFilter: any) => {
    const { filters } = savedFilter;
    setSelectedCategory(filters.category);
    setSelectedSubcategory(filters.subcategory);
    setPriceRange(filters.priceRange);
    setSelectedBrands(filters.brands);
    setRatingFilter(filters.rating);
    setShowOnSaleOnly(filters.onSaleOnly);
    setShowFilterHistory(false);
  };

  // Delete saved filter
  const deleteSavedFilter = (filterId: string) => {
    const updatedFilters = savedFilters.filter(f => f.id !== filterId);
    setSavedFilters(updatedFilters);
    localStorage.setItem('aveenix-saved-filters', JSON.stringify(updatedFilters));
  };

  // Add product to recently viewed
  const addToRecentlyViewed = (productId: string) => {
    const updated = [productId, ...recentlyViewed.filter(id => id !== productId)].slice(0, 10);
    setRecentlyViewed(updated);
    localStorage.setItem('aveenix-recently-viewed', JSON.stringify(updated));
    console.log('Added to recently viewed:', productId, 'Total recent:', updated.length);
  };

  // Add some sample products for testing (temporary)
  const populateRecentlyViewed = () => {
    if (products.length > 0 && recentlyViewed.length === 0) {
      const sampleIds = products.slice(0, 3).map(p => p.id);
      setRecentlyViewed(sampleIds);
      localStorage.setItem('aveenix-recently-viewed', JSON.stringify(sampleIds));
      console.log('Populated recently viewed with sample products:', sampleIds);
    }
  };

  // Get recently viewed products
  const getRecentlyViewedProducts = () => {
    return recentlyViewed.map(id => products.find(p => p.id === id)).filter(Boolean);
  };

  const getAllBrands = () => {
    return Array.from(new Set(products.map(p => p.brand)));
  };



  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = products.filter(product => {
      // Category filter - FIXED: When "All Categories" is selected, show all products
      if (selectedCategory !== 'all') {
        if (selectedSubcategory) {
          if (product.categoryId !== selectedSubcategory) return false;
        } else {
          // For API products, match by main category name
          const category = categories.find(cat => cat.id === selectedCategory);
          if (category) {
            // Check if product category matches the main category name (case insensitive)
            const productCategoryNormalized = product.category.toLowerCase().trim();
            const mainCategoryNormalized = category.name.toLowerCase().trim();
            
            // Direct category match or partial matches
            const directMatch = productCategoryNormalized === mainCategoryNormalized;
            const partialMatch = productCategoryNormalized.includes(mainCategoryNormalized) || 
                               mainCategoryNormalized.includes(productCategoryNormalized);
            
            if (!directMatch && !partialMatch) return false;
          }
        }
      }
      // When selectedCategory === 'all', skip category filtering entirely
      
      // Price filter - make more lenient for initial display
      if (priceRange[0] > 0 || priceRange[1] < 10000) {
        if (product.price < priceRange[0] || product.price > priceRange[1]) return false;
      }
      
      // Brand filter
      if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) return false;
      
      // Rating filter
      if (ratingFilter > 0 && product.rating < ratingFilter) return false;
      
      // Sale filter
      if (showOnSaleOnly && !product.isOnSale) return false;
      
      return true;
    });

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        // Would sort by date if available
        break;
      case 'bestselling':
        filtered.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      default:
        // relevance - keep original order
        break;
    }

    return filtered;
  }, [products, selectedCategory, selectedSubcategory, priceRange, selectedBrands, ratingFilter, showOnSaleOnly, sortBy, categories]);

  // Load More functionality (replaces pagination)
  const loadMoreProducts = async () => {
    setIsLoadingMore(true);
    // Simulate loading delay for better UX
    await new Promise(resolve => setTimeout(resolve, 500));
    setDisplayedProducts(prev => Math.min(prev + productsPerPage, filteredProducts.length));
    setIsLoadingMore(false);
  };

  // Get products to display (for Load More)
  const getDisplayedProducts = () => {
    return filteredProducts.slice(0, displayedProducts);
  };

  const hasMoreProducts = displayedProducts < filteredProducts.length;

  // Calculate active filters count
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (priceRange[0] > 0 || priceRange[1] < 5000) count++;
    if (selectedBrands.length > 0) count++;
    if (ratingFilter > 0) count++;
    if (showOnSaleOnly) count++;
    return count;
  }, [priceRange, selectedBrands, ratingFilter, showOnSaleOnly]);

  // Category Tree Component
  const CategoryTree = () => (
    <div className="space-y-1">
      <div className="p-3 border-b bg-gradient-to-r from-primary/5 to-primary/10 rounded-t-lg">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg" style={{ backgroundColor: 'var(--primary-color)' }}>
              <Layers className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-lg" style={{ color: 'var(--primary-color)' }}>
                All Categories <span className="text-sm font-normal text-muted-foreground">Browse all products</span>
              </h3>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={toggleAllCategories}
            className="text-xs h-8 px-3 gap-1 border-primary/20 hover:border-primary/40 text-primary hover:text-primary"
          >
            {allExpanded ? (
              <>
                <Minimize className="h-3 w-3" />
                Collapse
              </>
            ) : (
              <>
                <Expand className="h-3 w-3" />
                Expand
              </>
            )}
          </Button>
        </div>
      </div>
      
      {categories.map(category => (
        <div key={category.id} className="space-y-1">
          <div 
            className={`flex items-center p-1.5 mx-2 rounded-lg cursor-pointer transition-colors hover:bg-muted ${
              selectedCategory === category.id ? 'bg-primary/10 text-primary' : ''
            }`}
            onClick={() => {
              toggleCategory(category.id);
              selectCategory(category.id);
            }}
          >
            {expandedCategories.includes(category.id) ? (
              <ChevronDown className="h-4 w-4 mr-2" />
            ) : (
              <ChevronRight className="h-4 w-4 mr-2" />
            )}
            <category.icon className="h-4 w-4 mr-2" style={{ color: 'var(--primary-color)' }} />
            <span className="flex-1 text-sm font-medium">{category.name}</span>
            <Badge 
              variant="secondary" 
              className="text-xs font-semibold px-2 py-1"
              style={{ backgroundColor: 'var(--primary-color)', color: 'white' }}
            >
              {category.productCount.toLocaleString()}
            </Badge>
          </div>
          
          {expandedCategories.includes(category.id) && (
            <div className="ml-8 space-y-1">
              {category.subcategories.map(subcategory => (
                <div
                  key={subcategory.id}
                  className={`flex items-center p-1.5 rounded cursor-pointer transition-colors hover:bg-muted ${
                    selectedSubcategory === subcategory.id ? 'bg-primary/10 text-primary' : ''
                  }`}
                  onClick={() => selectCategory(category.id, subcategory.id)}
                >
                  <subcategory.icon className="h-3 w-3 mr-2 text-gray-400" />
                  <span className="flex-1 text-sm">{subcategory.name}</span>
                  <div className="flex items-center gap-2">
                    {subcategory.trending && (
                      <div className="flex items-center gap-1">
                        <Flame className="h-3 w-3 text-orange-500" />
                        <Badge variant="destructive" className="text-xs bg-orange-500 hover:bg-orange-600">
                          Hot
                        </Badge>
                      </div>
                    )}
                    <Badge 
                      variant="outline" 
                      className="text-xs border-primary/20 text-primary"
                    >
                      {subcategory.productCount.toLocaleString()}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );



  // Generate active filter labels
  const getActiveFilterLabels = () => {
    const labels: Array<{type: string, label: string, clear: () => void}> = [];
    
    // Category filter
    if (selectedCategory !== 'all') {
      const categoryName = categories.find(cat => cat.id === selectedCategory)?.name || 'Category';
      labels.push({
        type: 'category',
        label: selectedSubcategory ? 
          `${categoryName} > ${categories.find(cat => cat.id === selectedCategory)?.subcategories.find(sub => sub.id === selectedSubcategory)?.name}` :
          categoryName,
        clear: () => {
          setSelectedCategory('all');
          setSelectedSubcategory('');
        }
      });
    }
    
    // On Sale filter
    if (showOnSaleOnly) {
      labels.push({
        type: 'sale',
        label: 'On Sale',
        clear: () => setShowOnSaleOnly(false)
      });
    }
    
    // Rating filter
    if (ratingFilter > 0) {
      labels.push({
        type: 'rating',
        label: `${ratingFilter}+ Stars`,
        clear: () => setRatingFilter(0)
      });
    }
    
    // Price range filter (only if not default)
    if (priceRange[0] !== 0 || priceRange[1] !== 5000) {
      labels.push({
        type: 'price',
        label: `$${priceRange[0]} - $${priceRange[1]}`,
        clear: () => setPriceRange([0, 5000])
      });
    }
    
    // Brand filters
    selectedBrands.forEach(brand => {
      labels.push({
        type: 'brand',
        label: brand,
        clear: () => setSelectedBrands(prev => prev.filter(b => b !== brand))
      });
    });
    
    return labels;
  };

  // Filter Panel Component
  const FilterPanel = () => {

    return (
      <Card className="mb-3">
        <CardContent className="p-3">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Filters
              {activeFiltersCount > 0 && (
                <Badge variant="secondary" className="text-xs">
                  {activeFiltersCount} active
                </Badge>
              )}
            </h3>
            
            <div className="flex items-center gap-2">
              {activeFiltersCount > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setPriceRange([0, 5000]);
                    setSelectedBrands([]);
                    setRatingFilter(0);
                    setShowOnSaleOnly(false);
                  }}
                  className="text-xs"
                >
                  Clear All
                </Button>
              )}
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
              >
                {showAdvancedFilters ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </Button>
            </div>
          </div>
          
          {/* Quick Filters - Always Visible */}
          <div className="space-y-3 mb-3">
            {/* First Row - On Sale Button */}
            <div className="flex items-center">
              <Button
                variant={showOnSaleOnly ? "default" : "outline"}
                size="sm"
                onClick={() => setShowOnSaleOnly(!showOnSaleOnly)}
              >
                On Sale
              </Button>
            </div>
            
            {/* Second Row - Star Rating Dropdown */}
            <div className="flex items-center">
              <Select value={ratingFilter.toString()} onValueChange={(value) => setRatingFilter(parseInt(value))}>
                <SelectTrigger className="w-full h-9">
                  <div className="flex items-center gap-2">
                    {ratingFilter === 0 ? (
                      <>
                        <Star className="h-4 w-4" style={{ color: 'var(--primary-color)' }} />
                        <span>Any Rating</span>
                      </>
                    ) : (
                      <>
                        <div className="flex">
                          {[...Array(ratingFilter)].map((_, i) => (
                            <Star key={i} className="h-3 w-3 fill-current" style={{ color: 'var(--primary-color)' }} />
                          ))}
                        </div>
                        <span>{ratingFilter}+ Stars</span>
                      </>
                    )}
                  </div>
                </SelectTrigger>
              <SelectContent>
                <SelectItem value="0">
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 flex items-center justify-center text-sm" style={{ color: 'var(--primary-color)' }}>✓</span>
                    <span>Any Rating</span>
                  </div>
                </SelectItem>
                <SelectItem value="1">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 fill-current" style={{ color: 'var(--primary-color)' }} />
                    <span>1+ Stars</span>
                  </div>
                </SelectItem>
                <SelectItem value="2">
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      <Star className="h-3 w-3 fill-current" style={{ color: 'var(--primary-color)' }} />
                      <Star className="h-3 w-3 fill-current" style={{ color: 'var(--primary-color)' }} />
                    </div>
                    <span>2+ Stars</span>
                  </div>
                </SelectItem>
                <SelectItem value="3">
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      <Star className="h-3 w-3 fill-current" style={{ color: 'var(--primary-color)' }} />
                      <Star className="h-3 w-3 fill-current" style={{ color: 'var(--primary-color)' }} />
                      <Star className="h-3 w-3 fill-current" style={{ color: 'var(--primary-color)' }} />
                    </div>
                    <span>3+ Stars</span>
                  </div>
                </SelectItem>
                <SelectItem value="4">
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      <Star className="h-3 w-3 fill-current" style={{ color: 'var(--primary-color)' }} />
                      <Star className="h-3 w-3 fill-current" style={{ color: 'var(--primary-color)' }} />
                      <Star className="h-3 w-3 fill-current" style={{ color: 'var(--primary-color)' }} />
                      <Star className="h-3 w-3 fill-current" style={{ color: 'var(--primary-color)' }} />
                    </div>
                    <span>4+ Stars</span>
                  </div>
                </SelectItem>
                <SelectItem value="5">
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      <Star className="h-3 w-3 fill-current" style={{ color: 'var(--primary-color)' }} />
                      <Star className="h-3 w-3 fill-current" style={{ color: 'var(--primary-color)' }} />
                      <Star className="h-3 w-3 fill-current" style={{ color: 'var(--primary-color)' }} />
                      <Star className="h-3 w-3 fill-current" style={{ color: 'var(--primary-color)' }} />
                      <Star className="h-3 w-3 fill-current" style={{ color: 'var(--primary-color)' }} />
                    </div>
                    <span>5 Stars</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
            </div>
          </div>
        
          {showAdvancedFilters && (
            <div className="space-y-3 border-t border-gray-200 dark:border-gray-700 pt-3">
              {/* Price Range */}
              <div>
                <label className="text-sm font-medium mb-2 block text-gray-900 dark:text-gray-100">
                  Price Range: ${priceRange[0]} - ${priceRange[1]}
                </label>
                <Slider
                  value={priceRange}
                  onValueChange={(value) => setPriceRange(value as [number, number])}
                  max={5000}
                  min={0}
                  step={50}
                  className="mb-2"
                />
              </div>
              
              {/* Brand Filter */}
              <div>
                <label className="text-sm font-medium mb-2 block text-gray-900 dark:text-gray-100">Brands</label>
                <div className="grid grid-cols-1 gap-2">
                  {getAllBrands().map(brand => (
                    <div key={brand} className="flex items-center space-x-2">
                      <Checkbox
                        id={brand}
                        checked={selectedBrands.includes(brand)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedBrands([...selectedBrands, brand]);
                          } else {
                            setSelectedBrands(selectedBrands.filter(b => b !== brand));
                          }
                        }}
                      />
                      <label htmlFor={brand} className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer">{brand}</label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <MainEcommerceLayout>
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
        <div className="max-w-[1500px] mx-auto px-2 pt-0 pb-2">
        {/* Simple Breadcrumb Navigation - Above Everything */}
        <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 px-3 py-2 rounded-lg mb-3">
          <Home 
            className="h-4 w-4 cursor-pointer hover:text-gray-800 dark:hover:text-gray-200 transition-colors" 
            onClick={() => {
              selectCategory('all');
              setSelectedSubcategory('');
            }}
          />
          <span 
            className="cursor-pointer hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
            onClick={() => {
              selectCategory('all');
              setSelectedSubcategory('');
            }}
          >
            Home
          </span>
          
          <ChevronRight className="h-4 w-4" />
          <span 
            className="cursor-pointer hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
            onClick={() => {
              selectCategory('all');
              setSelectedSubcategory('');
            }}
          >
            Shop
          </span>
          
          {selectedCategory !== 'all' && (
            <>
              <ChevronRight className="h-4 w-4" />
              <span 
                className={`cursor-pointer transition-colors ${!selectedSubcategory ? 'text-gray-900 dark:text-white font-medium' : 'hover:text-gray-800 dark:hover:text-gray-200'}`}
                onClick={() => setSelectedSubcategory('')}
              >
                {categories.find(cat => cat.id === selectedCategory)?.name}
              </span>
            </>
          )}
          
          {selectedSubcategory && (
            <>
              <ChevronRight className="h-4 w-4" />
              <span className="text-gray-900 dark:text-white font-medium">
                {categories
                  .find(cat => cat.id === selectedCategory)
                  ?.subcategories.find(sub => sub.id === selectedSubcategory)?.name
                }
              </span>
            </>
          )}
        </div>
        
        <div className="grid lg:grid-cols-[300px_1fr] gap-4">
          {/* Left Sidebar */}
          <div className="space-y-3">

            {/* Categories Tree */}
            <Card>
              <CardContent className="p-0">
                <CategoryTree />
              </CardContent>
            </Card>
            
            {/* Filters */}
            <FilterPanel />
          </div>
          
          {/* Right Content Area */}
          <div className="space-y-3">


                {/* Enhanced View and Sort Controls */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-3">
              {/* Active Filter Badges Row */}
              {getActiveFilterLabels().length > 0 && (
                <div className="mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Active Filters:</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {getActiveFilterLabels().map((filter, index) => (
                      <Badge 
                        key={`${filter.type}-${index}`}
                        variant="secondary" 
                        className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 border border-gray-300 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600"
                      >
                        {filter.label}
                        <button
                          onClick={filter.clear}
                          className="ml-2 text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                        >
                          ×
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                {/* Enhanced Products Count with Filter Feedback - Now on LEFT */}
                <div className="text-base font-semibold text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-700 px-4 py-2 rounded-lg">
                  {activeFiltersCount > 0 ? (
                    <span>
                      Showing <span style={{ color: 'var(--primary-color)' }}>{getDisplayedProducts().length}</span> of <span style={{ color: 'var(--primary-color)' }}>{filteredProducts.length}</span> products matching your filters
                    </span>
                  ) : (
                    <span>
                      Showing <span style={{ color: 'var(--primary-color)' }}>{getDisplayedProducts().length}</span> of <span style={{ color: 'var(--primary-color)' }}>{filteredProducts.length}</span> products
                    </span>
                  )}
                </div>
                
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  {/* Sort Selector - Now FIRST on RIGHT */}
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="relevance">Most Relevant</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                      <SelectItem value="rating">Highest Rated</SelectItem>
                      <SelectItem value="newest">Newest First</SelectItem>
                      <SelectItem value="bestselling">Best Selling</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  {/* Enhanced View Toggle - Now SECOND on RIGHT */}
                  <div className="flex items-center gap-1 p-1 bg-gray-100 dark:bg-gray-700 rounded-lg">
                    <Button
                      variant={viewMode === 'grid' ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setViewMode('grid')}
                      className={`px-4 py-2 ${viewMode === 'grid' ? 'shadow-sm text-white' : ''}`}
                      style={viewMode === 'grid' ? { backgroundColor: 'var(--primary-color)' } : {}}
                    >
                      <Grid3x3 className="h-4 w-4 mr-2" />
                      Grid
                    </Button>
                    <Button
                      variant={viewMode === 'list' ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setViewMode('list')}
                      className={`px-4 py-2 ${viewMode === 'list' ? 'shadow-sm text-white' : ''}`}
                      style={viewMode === 'list' ? { backgroundColor: 'var(--primary-color)' } : {}}
                    >
                      <List className="h-4 w-4 mr-2" />
                      List
                    </Button>
                  </div>

                  {/* Advanced Filter Controls */}
                  <div className="flex items-center gap-2">
                    {/* Filter History Button */}
                    {savedFilters.length > 0 && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowFilterHistory(!showFilterHistory)}
                        className="text-xs h-8 px-3 border-blue-300 text-blue-600 hover:bg-blue-50 hover:border-blue-400 dark:border-blue-700 dark:text-blue-400 dark:hover:bg-blue-950"
                      >
                        <BarChart3 className="h-3 w-3 mr-1" />
                        History ({savedFilters.length})
                      </Button>
                    )}
                    
                    {/* Save Filter Button */}
                    {activeFiltersCount > 0 && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowSaveFilterModal(true)}
                        className="text-xs h-8 px-3 border-green-300 text-green-600 hover:bg-green-50 hover:border-green-400 dark:border-green-700 dark:text-green-400 dark:hover:bg-green-950"
                      >
                        Save Filter
                      </Button>
                    )}
                    
                    {/* Active Filters Indicator with Clear Button */}
                    {activeFiltersCount > 0 && (
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant="secondary" 
                          className="text-sm px-3 py-1 font-medium"
                          style={{ backgroundColor: 'var(--primary-color)', color: 'white' }}
                        >
                          {activeFiltersCount} filter{activeFiltersCount > 1 ? 's' : ''} active
                        </Badge>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={clearAllFilters}
                          className="text-xs h-8 px-3 border-red-300 text-red-600 hover:bg-red-50 hover:border-red-400 dark:border-red-700 dark:text-red-400 dark:hover:bg-red-950"
                        >
                          Clear All
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Products Display with Smooth Transitions */}
            {(isLoading || isSwitchingCategory || isProductsLoading) ? (
              /* Enhanced Loading State */
              <div className="flex items-center justify-center py-20">
                <div className="text-center space-y-6">
                  <div className="w-20 h-20 mx-auto border-4 border-gray-200 border-t-primary rounded-full animate-spin" style={{ borderTopColor: 'var(--primary-color)' }}></div>
                  <div className="space-y-2">
                    <div className="text-lg font-medium text-gray-600 dark:text-gray-400">
                      {isSwitchingCategory ? 'Switching category...' : 'Loading products...'}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-500">
                      {isSwitchingCategory ? 'Preparing your new product selection' : 'Please wait while we fetch the latest products'}
                    </div>
                  </div>
                  {/* Progress dots animation */}
                  <div className="flex justify-center space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            ) : filteredProducts.length === 0 ? (
              /* Empty State */
              <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
                <div className="w-24 h-24 mx-auto rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                  <Filter className="h-12 w-12 text-gray-400" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">No products found</h3>
                  <p className="text-gray-500 dark:text-gray-400 max-w-md">
                    {activeFiltersCount > 0 
                      ? "We couldn't find any products matching your current filters. Try adjusting your search criteria."
                      : "No products available in this category at the moment."
                    }
                  </p>
                </div>
                {activeFiltersCount > 0 && (
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      onClick={clearAllFilters}
                      className="px-6 py-2 text-white"
                      style={{ backgroundColor: 'var(--primary-color)' }}
                    >
                      Clear All Filters
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setSelectedCategory('all')}
                      className="px-6 py-2"
                    >
                      Browse All Categories
                    </Button>
                  </div>
                )}
              </div>
            ) : (
              /* Products Grid with Fade-in Animation */
              <div className={`${viewMode === 'grid' ? 
                "grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 md:gap-5" :
                "space-y-3"
              } animate-in fade-in-50 duration-500`}>
                {(isSwitchingCategory ? [] : getDisplayedProducts()).map((product, index) => (
                  <div 
                    key={product.id}
                    className="animate-in fade-in-50 slide-in-from-bottom-4"
                    style={{ animationDelay: `${index * 50}ms`, animationDuration: '400ms' }}
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            )}
            
            {/* Load More Button - Clean and Simple */}
            {!isLoading && !isSwitchingCategory && !isProductsLoading && hasMoreProducts && (
              <div className="flex justify-center mt-8 gap-4">
                <Button
                  onClick={loadMoreProducts}
                  disabled={isLoadingMore}
                  className="px-8 py-3 bg-primary hover:bg-primary/90 text-white flex items-center gap-2 text-base font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
                  style={{ backgroundColor: 'var(--primary-color)' }}
                >
                  {isLoadingMore && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>}
                  {isLoadingMore ? 'Loading more products...' : `Load More Products (${filteredProducts.length - displayedProducts} remaining)`}
                </Button>
                
                {/* Test Button for Recently Viewed */}
                {recentlyViewed.length === 0 && (
                  <Button
                    onClick={populateRecentlyViewed}
                    variant="outline"
                    className="px-6 py-3 border-2 text-sm font-medium rounded-lg"
                    style={{ 
                      borderColor: 'var(--primary-color)', 
                      color: 'var(--primary-color)' 
                    }}
                  >
                    Test Recently Viewed
                  </Button>
                )}
              </div>
            )}
            
            {/* Show when all products are loaded */}
            {!isLoading && !isSwitchingCategory && !isProductsLoading && displayedProducts >= filteredProducts.length && filteredProducts.length > 12 && (
              <div className="text-center mt-8 py-4">
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  Showing all {filteredProducts.length} products
                </p>
              </div>
            )}

            {/* New Arrivals Section */}
            {!isLoading && !isSwitchingCategory && !isProductsLoading && (
              <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    New Arrivals
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Fresh products just added to our catalog
                  </p>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 md:gap-5">
                  {products
                    .filter(product => {
                      if (!product.isNew) return false;
                      if (selectedCategory === 'all') return true;
                      
                      // Match by category
                      const category = categories.find(cat => cat.id === selectedCategory);
                      if (category) {
                        const productCategoryNormalized = product.category.toLowerCase().trim();
                        const mainCategoryNormalized = category.name.toLowerCase().trim();
                        return productCategoryNormalized === mainCategoryNormalized || 
                               productCategoryNormalized.includes(mainCategoryNormalized) || 
                               mainCategoryNormalized.includes(productCategoryNormalized);
                      }
                      return false;
                    })
                    .slice(0, 5)
                    .map((product, index) => (
                      <div 
                        key={product.id}
                        className="animate-in fade-in-50 slide-in-from-bottom-4"
                        style={{ animationDelay: `${index * 100}ms`, animationDuration: '500ms' }}
                      >
                        <ProductCard product={product} />
                      </div>
                    ))}
                </div>

                <div className="text-center mt-6">
                  <Button
                    variant="outline"
                    onClick={() => {
                      const categoryName = selectedCategory === 'all' ? 'All Categories' : categories.find(cat => cat.id === selectedCategory)?.name;
                      alert(`View all new arrivals in ${categoryName}`);
                    }}
                    className="px-6 py-2 border-2"
                    style={{ 
                      borderColor: 'var(--primary-color)', 
                      color: 'var(--primary-color)' 
                    }}
                  >
                    View All New Arrivals
                  </Button>
                </div>
              </div>
            )}

            {/* Customers Also Viewed Section */}
            {!isLoading && !isSwitchingCategory && !isProductsLoading && (
              <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    Customers Also Viewed
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Products frequently viewed by other customers
                  </p>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 md:gap-5">
                  {products
                    .filter(product => selectedCategory === 'all' || product.categoryId === selectedCategory || (product.category && product.category.toLowerCase() === categories.find(cat => cat.id === selectedCategory)?.name.toLowerCase()))
                    .sort(() => Math.random() - 0.5) // Random selection for "also viewed"
                    .slice(0, 5)
                    .map((product, index) => (
                      <div 
                        key={product.id}
                        className="animate-in fade-in-50 slide-in-from-bottom-4"
                        style={{ animationDelay: `${index * 100}ms`, animationDuration: '500ms' }}
                      >
                        <ProductCard product={product} />
                      </div>
                    ))}
                </div>

                <div className="text-center mt-6">
                  <Button
                    variant="outline"
                    onClick={() => {
                      const categoryName = selectedCategory === 'all' ? 'All Categories' : categories.find(cat => cat.id === selectedCategory)?.name;
                      alert(`View more popular products in ${categoryName}`);
                    }}
                    className="px-6 py-2 border-2"
                    style={{ 
                      borderColor: 'var(--primary-color)', 
                      color: 'var(--primary-color)' 
                    }}
                  >
                    View More Popular Products
                  </Button>
                </div>
              </div>
            )}

            {/* Best Sellers in This Category Section */}
            {!isLoading && !isSwitchingCategory && !isProductsLoading && (
              <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    Best Sellers in {selectedCategory === 'all' ? 'All Categories' : categories.find(cat => cat.id === selectedCategory)?.name || 'This Category'}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Top-selling products with highest customer satisfaction
                  </p>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 md:gap-5">
                  {products
                    .filter(product => selectedCategory === 'all' || product.categoryId === selectedCategory || (product.category && product.category.toLowerCase() === categories.find(cat => cat.id === selectedCategory)?.name.toLowerCase()))
                    .sort((a, b) => b.reviewCount - a.reviewCount) // Sort by popularity
                    .slice(0, 5)
                    .map((product, index) => (
                      <div 
                        key={product.id}
                        className="animate-in fade-in-50 slide-in-from-bottom-4"
                        style={{ animationDelay: `${index * 100}ms`, animationDuration: '500ms' }}
                      >
                        <ProductCard product={product} />
                      </div>
                    ))}
                </div>

                <div className="text-center mt-6">
                  <Button
                    variant="outline"
                    onClick={() => {
                      // You can implement navigation to a dedicated bestsellers page
                      const categoryName = selectedCategory === 'all' ? 'All Categories' : categories.find(cat => cat.id === selectedCategory)?.name;
                      alert(`View all best sellers in ${categoryName}`);
                    }}
                    className="px-6 py-2 border-2"
                    style={{ 
                      borderColor: 'var(--primary-color)', 
                      color: 'var(--primary-color)' 
                    }}
                  >
                    View All Best Sellers
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Save Filter Modal */}
        {showSaveFilterModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl max-w-md w-full mx-4">
              <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Save Filter Combination</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Filter Name</label>
                  <input
                    type="text"
                    value={filterName}
                    onChange={(e) => setFilterName(e.target.value)}
                    placeholder="e.g., Gaming Headsets Under $100"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                  />
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  Current filters: {activeFiltersCount} active • {filteredProducts.length} products found
                </div>
                <div className="flex justify-end gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setShowSaveFilterModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={saveCurrentFilter}
                    disabled={!filterName.trim()}
                    className="text-white"
                    style={{ backgroundColor: 'var(--primary-color)' }}
                  >
                    Save Filter
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Filter History Modal */}
        {showFilterHistory && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[80vh] overflow-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Saved Filter Combinations</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowFilterHistory(false)}
                >
                  ✕
                </Button>
              </div>
              <div className="space-y-3">
                {savedFilters.map(filter => (
                  <div key={filter.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 dark:text-white">{filter.name}</h4>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {filter.productCount} products • Saved {new Date(filter.savedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => applySavedFilter(filter)}
                          className="text-xs"
                        >
                          Apply
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => deleteSavedFilter(filter.id)}
                          className="text-xs text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950"
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      {filter.filters.category !== 'all' && `Category: ${categories.find(c => c.id === filter.filters.category)?.name || filter.filters.category}`}
                      {filter.filters.brands.length > 0 && ` • Brands: ${filter.filters.brands.join(', ')}`}
                      {filter.filters.priceRange[0] > 0 || filter.filters.priceRange[1] < 5000 && ` • Price: $${filter.filters.priceRange[0]} - $${filter.filters.priceRange[1]}`}
                      {filter.filters.rating > 0 && ` • Rating: ${filter.filters.rating}+ stars`}
                      {filter.filters.inStockOnly && ` • In stock only`}
                      {filter.filters.onSaleOnly && ` • On sale only`}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        </div>
      </div>
    </MainEcommerceLayout>
  );
}