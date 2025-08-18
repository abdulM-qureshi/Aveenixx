import React, { useState, useEffect, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'wouter';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';
import LazyProductCard from '@/components/LazyProductCard';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { OfflineIndicator } from '@/components/OfflineIndicator';
import { MobileFilterDrawer } from '@/components/MobileFilterDrawer';
import { ProductGridSkeleton } from '@/components/ProductCardSkeleton';
import { SEO } from '@/components/SEO';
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
import { getIconByName } from '@/utils/iconMapping';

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
  
  // Filter states - initialized with dynamic values
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 0]); // Will be set dynamically
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [ratingFilter, setRatingFilter] = useState(0);
  
  // Category-specific filter states
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [selectedSpecifications, setSelectedSpecifications] = useState<string[]>([]);

  // Category-specific filter definitions
  const categoryFilterConfig = {
    // Fashion & Clothing Categories
    'fashion': { 
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], 
      colors: ['Black', 'White', 'Red', 'Blue', 'Green', 'Yellow', 'Pink', 'Gray', 'Brown', 'Purple'],
      materials: ['Cotton', 'Polyester', 'Silk', 'Wool', 'Linen', 'Denim', 'Leather']
    },
    'mens-clothing': { 
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'], 
      colors: ['Black', 'White', 'Navy', 'Gray', 'Blue', 'Brown', 'Green', 'Red'],
      materials: ['Cotton', 'Polyester', 'Wool', 'Linen', 'Denim', 'Leather', 'Silk']
    },
    'womens-clothing': { 
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], 
      colors: ['Black', 'White', 'Red', 'Pink', 'Blue', 'Green', 'Yellow', 'Purple', 'Gray', 'Brown'],
      materials: ['Cotton', 'Polyester', 'Silk', 'Chiffon', 'Lace', 'Wool', 'Linen', 'Denim']
    },
    'shoes': { 
      sizes: ['5', '5.5', '6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'], 
      colors: ['Black', 'White', 'Brown', 'Tan', 'Red', 'Blue', 'Gray', 'Navy'],
      materials: ['Leather', 'Suede', 'Canvas', 'Synthetic', 'Rubber', 'Mesh']
    },
    'footwear': { 
      sizes: ['5', '5.5', '6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'], 
      colors: ['Black', 'White', 'Brown', 'Tan', 'Red', 'Blue', 'Gray', 'Navy'],
      materials: ['Leather', 'Suede', 'Canvas', 'Synthetic', 'Rubber', 'Mesh']
    },
    
    // Home & Living Categories
    'home-garden': { 
      sizes: ['Small', 'Medium', 'Large', 'Extra Large'], 
      colors: ['White', 'Black', 'Gray', 'Beige', 'Brown', 'Blue', 'Green', 'Red', 'Yellow'],
      materials: ['Wood', 'Metal', 'Plastic', 'Glass', 'Ceramic', 'Fabric', 'Stone']
    },
    'furniture': { 
      sizes: ['Small', 'Medium', 'Large', 'Extra Large'], 
      colors: ['Natural Wood', 'Black', 'White', 'Brown', 'Gray', 'Walnut', 'Oak', 'Cherry'],
      materials: ['Wood', 'Metal', 'Glass', 'Leather', 'Fabric', 'Plastic', 'Rattan']
    },
    'home-decor': { 
      sizes: ['Small', 'Medium', 'Large'], 
      colors: ['White', 'Black', 'Gold', 'Silver', 'Blue', 'Green', 'Red', 'Pink', 'Gray'],
      materials: ['Ceramic', 'Glass', 'Metal', 'Wood', 'Fabric', 'Plastic', 'Stone']
    },
    
    // Electronics Categories
    'electronics': { 
      colors: ['Black', 'White', 'Silver', 'Gray', 'Gold', 'Blue', 'Red'],
      materials: ['Plastic', 'Metal', 'Glass', 'Silicon', 'Aluminum']
    },
    'electronics-technology': { 
      colors: ['Black', 'White', 'Silver', 'Gray', 'Gold', 'Blue', 'Red'],
      materials: ['Plastic', 'Metal', 'Glass', 'Silicon', 'Aluminum']
    }
  };

  // Helper function to get applicable filters for current category
  const getApplicableFilters = () => {
    const currentCategory = selectedCategory === 'all' ? '' : selectedCategory;
    const categoryConfig = categoryFilterConfig[currentCategory] || {};
    
    return {
      sizes: categoryConfig.sizes || [],
      colors: categoryConfig.colors || [],
      materials: categoryConfig.materials || []
    };
  };

  // Color swatch component
  const colorSwatches = {
    'Black': '#000000',
    'White': '#FFFFFF',
    'Red': '#DC2626',
    'Blue': '#2563EB',
    'Green': '#059669',
    'Yellow': '#D97706',
    'Pink': '#EC4899',
    'Purple': '#7C3AED',
    'Gray': '#6B7280',
    'Grey': '#6B7280',
    'Brown': '#92400E',
    'Navy': '#1E3A8A',
    'Tan': '#D2B48C',
    'Gold': '#F59E0B',
    'Silver': '#9CA3AF',
    'Beige': '#F5F5DC',
    'Natural Wood': '#8B4513',
    'Walnut': '#654321',
    'Oak': '#D2B48C',
    'Cherry': '#DE3163'
  };

  const [showOnSaleOnly, setShowOnSaleOnly] = useState(false);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [allExpanded, setAllExpanded] = useState(false);
  

  
  // Advanced filter features
  const [savedFilters, setSavedFilters] = useState<any[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [showSaveFilterModal, setShowSaveFilterModal] = useState(false);
  const [filterName, setFilterName] = useState('');
  const [showFilterHistory, setShowFilterHistory] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Helper function to get category icon from backend data
  const getCategoryIcon = (iconName: string | undefined) => {
    return getIconByName(iconName);
  };

  // Helper function to get icon for subcategory from backend data
  const getSubcategoryIcon = (iconName: string | undefined) => {
    return getIconByName(iconName);
  };

  // Legacy subcategory icon function (will be removed after backend sync is complete)
  const getSubcategoryIconLegacy = (subcategoryName: string) => {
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

  // Loading skeleton component for categories
  const CategoryLoadingSkeleton = () => (
    <div className="space-y-4">
      {[1, 2, 3, 4, 5].map(i => (
        <div key={i} className="space-y-2">
          <div className="flex items-center p-3 mx-2 rounded-lg">
            <div className="w-4 h-4 bg-gray-300 dark:bg-gray-600 rounded animate-pulse mr-2"></div>
            <div className="w-4 h-4 bg-gray-300 dark:bg-gray-600 rounded animate-pulse mr-2"></div>
            <div className="flex-1 h-4 bg-gray-300 dark:bg-gray-600 rounded animate-pulse mr-2"></div>
            <div className="w-12 h-5 bg-gray-300 dark:bg-gray-600 rounded animate-pulse"></div>
          </div>
        </div>
      ))}
    </div>
  );

  // Fetch master categories from API - this includes subcategories now
  const { data: apiCategories = [], isLoading: categoriesLoading } = useQuery({
    queryKey: ['/api/categories/master'],
    queryFn: async () => {
      const response = await fetch('/api/categories/master');
      if (!response.ok) throw new Error('Failed to fetch categories');
      return await response.json();
    },
  });

  // Helper function to get subcategories for a category from API data (now included in master categories)
  const getSubcategoriesForCategory = (category: any) => {
    if (!category.subcategories || !Array.isArray(category.subcategories)) return [];
    
    // Transform subcategories to UI format
    return category.subcategories.map((sub: any) => ({
      id: sub.slug || sub.name.toLowerCase().replace(/\s+/g, '-'),
      name: sub.name,
      icon: getSubcategoryIcon(sub.icon), // Use backend icon data for subcategories
      productCount: sub.productCount || 0,
      trending: sub.isTrending || false // Use real trending data from API
    }));
  };

  // Transform API categories to include UI data (icons, subcategories, etc.)
  const categories = useMemo(() => {
    if (categoriesLoading) return [];
    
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
      icon: getCategoryIcon(cat.icon),
      productCount: cat.productCount || 0,
      subcategories: getSubcategoriesForCategory(cat)
    }));
  }, [apiCategories, categoriesLoading]);

  // Using only real approved products from API - no mock data

  // Fetch products from API - this is the master source of truth
  const { data: apiProducts, isLoading: isProductsLoading } = useQuery({
    queryKey: ['/api/products'],
    queryFn: async () => {
      const response = await fetch('/api/products?limit=200'); // Fetch more products to ensure we get all categories
      if (!response.ok) throw new Error('Failed to fetch products');
      return response.json();
    }
  });

  // Transform API products to match the component's expected format
  const apiProductsTransformed = useMemo(() => {
    if (!apiProducts) return [];
    
    return apiProducts.filter((product: any) => 
      // Show published and approved products (exclude only rejected/pending)
      ['published', 'approved'].includes(product.approvalStatus)
    ).map((product: any) => {
      // Get the category name from the product
      const categoryName = product.category || 'Uncategorized';
      const categoryId = categoryName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      
      return {
        id: product.id,
        name: product.name,
        image: product.imageUrl || `/api/placeholder/300/200?text=${encodeURIComponent(product.name)}`,
        imageUrl: product.imageUrl || `/api/placeholder/300/200?text=${encodeURIComponent(product.name)}`, // Add this for ProductCard compatibility
        images: [product.imageUrl || `/api/placeholder/300/200?text=${encodeURIComponent(product.name)}`],
        price: parseFloat(product.price) || 0,
        originalPrice: product.originalPrice ? parseFloat(product.originalPrice) : parseFloat(product.price),
        rating: parseFloat(product.rating) || 0,
        reviewCount: product.reviewCount || 0,
        brand: product.brand || '', // Don't create fake "Unknown" brands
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

  // Use only real approved products from API and calculate dynamic ranges
  const products = useMemo(() => {
    return apiProductsTransformed; // Include all transformed products
  }, [apiProductsTransformed]);

  // Calculate dynamic price range from real product data
  const realPriceRange = useMemo(() => {
    if (products.length === 0) return [0, 100];
    const prices = products.map((p: any) => p.price).filter((p: any) => p > 0);
    if (prices.length === 0) return [0, 100];
    const minPrice = Math.floor(Math.min(...prices));
    const maxPrice = Math.ceil(Math.max(...prices));
    return [minPrice, maxPrice];
  }, [products]);

  // Update price range when real data loads
  useEffect(() => {
    if (priceRange[0] === 0 && priceRange[1] === 0 && realPriceRange[1] > 0) {
      setPriceRange([realPriceRange[0], realPriceRange[1]]);
    }
  }, [realPriceRange, priceRange]);

  // Get available brands from real data (no empty brands)
  const availableBrands = useMemo(() => {
    const brands = Array.from(new Set(products.map((p: any) => p.brand).filter(Boolean)));
    return brands.sort();
  }, [products]);

  // Show all rating levels (1-5 stars) regardless of current product data
  const availableRatings = [5, 4, 3, 2, 1]; // Always show all rating options

  // Load recently viewed from localStorage only (no auto-population)
  useEffect(() => {
    const saved = localStorage.getItem('aveenix-recently-viewed');
    if (saved) {
      setRecentlyViewed(JSON.parse(saved));
    }
  }, []);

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
    setPriceRange([realPriceRange[0], realPriceRange[1]]);
    setSelectedBrands([]);
    setRatingFilter(0);
    setShowOnSaleOnly(false);
    setSelectedCategory('all');
    setSelectedSubcategory('');
    setSelectedSizes([]);
    setSelectedColors([]);
    setSelectedMaterials([]);
    setSelectedSpecifications([]);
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

  // Removed populateRecentlyViewed function - no longer auto-populating with fake data

  // Get recently viewed products
  const getRecentlyViewedProducts = () => {
    return recentlyViewed.map(id => products.find((p: any) => p.id === id)).filter(Boolean);
  };

  // Removed getAllBrands function - now using availableBrands useMemo instead

  // Category mapping logic (must match backend storage.ts exactly)
  const getCategoryMappedNames = (categoryName: string): string[] => {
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

    return categoryMapping[categoryName] || [categoryName];
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = products.filter((product: any) => {
      // Category filter - FIXED: When "All Categories" is selected, show all products
      if (selectedCategory !== 'all') {
        if (selectedSubcategory) {
          if (product.categoryId !== selectedSubcategory) return false;
        } else {
          // For API products, match by main category name using exact mapping logic from backend
          const category = categories.find(cat => cat.id === selectedCategory);
          if (category) {
            // Get the mapped category names that should be included
            const mappedCategoryNames = getCategoryMappedNames(category.name);
            
            // Check if product category matches any of the mapped categories (case insensitive)
            const productCategoryNormalized = product.category.toLowerCase().trim();
            const matchesAnyMappedCategory = mappedCategoryNames.some(mappedName => 
              productCategoryNormalized === mappedName.toLowerCase().trim()
            );
            
            if (!matchesAnyMappedCategory) return false;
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
      
      // Category-specific filters (size, color, material, specifications)
      // Note: In a real app, these would be product properties from the backend
      // For now, we'll simulate the filtering logic based on product names/descriptions
      if (selectedSizes.length > 0) {
        // For fashion items, check if product description/name contains size references
        const hasMatchingSize = selectedSizes.some(size => {
          const productText = `${product.name} ${product.description}`.toLowerCase();
          return productText.includes(size.toLowerCase()) || 
                 productText.includes(`size ${size.toLowerCase()}`) ||
                 productText.includes(`${size.toLowerCase()} size`);
        });
        if (!hasMatchingSize) return false;
      }
      
      // Color filtering
      if (selectedColors.length > 0) {
        const hasMatchingColor = selectedColors.some(color => {
          const productText = `${product.name} ${product.description}`.toLowerCase();
          return productText.includes(color.toLowerCase());
        });
        if (!hasMatchingColor) return false;
      }
      
      // Material filtering
      if (selectedMaterials.length > 0) {
        const hasMatchingMaterial = selectedMaterials.some(material => {
          const productText = `${product.name} ${product.description}`.toLowerCase();
          return productText.includes(material.toLowerCase());
        });
        if (!hasMatchingMaterial) return false;
      }
      
      // Specifications/Features filtering
      if (selectedSpecifications.length > 0) {
        const hasMatchingSpec = selectedSpecifications.some(spec => {
          const productText = `${product.name} ${product.description}`.toLowerCase();
          return productText.includes(spec.toLowerCase().replace(/\s+/g, '')) ||
                 productText.includes(spec.toLowerCase()) ||
                 productText.includes(spec.replace(/\s+/g, '').toLowerCase());
        });
        if (!hasMatchingSpec) return false;
      }
      
      return true;
    });

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a: any, b: any) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a: any, b: any) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a: any, b: any) => b.rating - a.rating);
        break;
      case 'newest':
        // Would sort by date if available
        break;
      case 'bestselling':
        filtered.sort((a: any, b: any) => b.reviewCount - a.reviewCount);
        break;
      default:
        // relevance - keep original order
        break;
    }

    return filtered;
  }, [products, selectedCategory, selectedSubcategory, priceRange, selectedBrands, ratingFilter, showOnSaleOnly, sortBy, categories, selectedSizes, selectedColors, selectedMaterials, selectedSpecifications]);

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
    // Include category and subcategory filters in the count
    if (selectedCategory && selectedCategory !== 'all') count++;
    if (selectedSubcategory && selectedSubcategory !== '') count++;
    if (priceRange[0] > realPriceRange[0] || priceRange[1] < realPriceRange[1]) count++;
    if (selectedBrands.length > 0) count++;
    if (ratingFilter > 0) count++;
    if (showOnSaleOnly) count++;
    if (selectedSizes.length > 0) count += selectedSizes.length;
    if (selectedColors.length > 0) count += selectedColors.length;
    if (selectedMaterials.length > 0) count += selectedMaterials.length;
    if (selectedSpecifications.length > 0) count += selectedSpecifications.length;
    return count;
  }, [selectedCategory, selectedSubcategory, priceRange, realPriceRange, selectedBrands, ratingFilter, showOnSaleOnly, selectedSizes, selectedColors, selectedMaterials, selectedSpecifications]);

  // Category Tree Component
  const CategoryTree = () => (
    <div className="space-y-1">
      <div className="p-3 border-b bg-gradient-to-r from-primary/5 to-primary/10 rounded-t-lg">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg" style={{ backgroundColor: 'var(--primary-color)' }}>
              <Layers className="h-5 w-5 text-white" /> {/* Fixed: Uses theme color */}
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
            className="text-xs h-8 px-3 gap-1 border-primary hover:border-primary bg-primary/10 hover:bg-primary/20 text-primary hover:text-primary"
            style={{ 
              borderColor: 'var(--primary-color)', 
              backgroundColor: 'var(--primary-color)20', 
              color: 'var(--primary-color)' 
            }}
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
      
      {categoriesLoading ? (
        <CategoryLoadingSkeleton />
      ) : categories.length === 0 ? (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          <Layers className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>No categories available</p>
        </div>
      ) : (
        categories.map(category => (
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
            {React.createElement(category.icon, { 
              className: "h-4 w-4 mr-2", 
              style: { color: 'var(--primary-color)' } 
            })}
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
              {category.subcategories.map((subcategory: any) => (
                <div
                  key={subcategory.id}
                  className={`flex items-center p-1.5 rounded cursor-pointer transition-colors hover:bg-muted ${
                    selectedSubcategory === subcategory.id ? 'bg-primary/10 text-primary' : ''
                  }`}
                  style={selectedSubcategory === subcategory.id ? { color: 'var(--primary-color)', backgroundColor: 'var(--primary-color)20' } : {}}
                  onClick={() => selectCategory(category.id, subcategory.id)}
                >
                  <subcategory.icon 
                    className="h-3 w-3 mr-2" 
                    style={{ 
                      color: selectedSubcategory === subcategory.id ? 'var(--primary-color)' : '#9CA3AF' 
                    }} 
                  />
                  <span className="flex-1 text-sm">{subcategory.name}</span>
                  <div className="flex items-center gap-2">
                    {subcategory.trending && (
                      <div className="flex items-center gap-1">
                        <Flame className="h-3 w-3" style={{ color: 'var(--primary-color)' }} />
                        <Badge variant="destructive" className="text-xs" style={{ backgroundColor: 'var(--primary-color)', color: 'white' }}>
                          Hot
                        </Badge>
                      </div>
                    )}
                    <Badge 
                      variant="outline" 
                      className="text-xs"
                      style={{ 
                        borderColor: 'var(--primary-color)', 
                        color: 'var(--primary-color)' 
                      }}
                    >
                      {subcategory.productCount.toLocaleString()}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        ))
      )}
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
          `${categoryName} > ${categories.find(cat => cat.id === selectedCategory)?.subcategories.find((sub: any) => sub.id === selectedSubcategory)?.name}` :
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
    
    // Price range filter (only if not at full range)
    if (priceRange[0] !== realPriceRange[0] || priceRange[1] !== realPriceRange[1]) {
      labels.push({
        type: 'price',
        label: `$${priceRange[0]} - $${priceRange[1]}`,
        clear: () => setPriceRange([realPriceRange[0], realPriceRange[1]])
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
    
    // Size filters
    selectedSizes.forEach(size => {
      labels.push({
        type: 'size',
        label: `Size: ${size}`,
        clear: () => setSelectedSizes(prev => prev.filter(s => s !== size))
      });
    });
    
    // Color filters  
    selectedColors.forEach(color => {
      labels.push({
        type: 'color',
        label: `Color: ${color}`,
        clear: () => setSelectedColors(prev => prev.filter(c => c !== color))
      });
    });
    
    // Material filters
    selectedMaterials.forEach(material => {
      labels.push({
        type: 'material', 
        label: `Material: ${material}`,
        clear: () => setSelectedMaterials(prev => prev.filter(m => m !== material))
      });
    });
    
    // Specification filters
    selectedSpecifications.forEach(spec => {
      labels.push({
        type: 'specification',
        label: `Feature: ${spec}`,
        clear: () => setSelectedSpecifications(prev => prev.filter(s => s !== spec))
      });
    });
    
    return labels;
  };

  // Category-specific filter configurations
  const getCategoryFilters = () => {
    const currentCategory = categories.find(cat => cat.id === selectedCategory);
    const categoryName = currentCategory?.name?.toLowerCase() || '';
    
    // Fashion & Apparel categories
    if (categoryName.includes('fashion') || categoryName.includes('clothing') || categoryName.includes('apparel') || categoryName.includes('shoes')) {
      return {
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Black', 'White', 'Red', 'Blue', 'Green', 'Yellow', 'Pink', 'Purple', 'Orange', 'Gray'],
        materials: ['Cotton', 'Polyester', 'Silk', 'Wool', 'Denim', 'Leather', 'Linen'],
        specifications: []
      };
    }
    
    // Electronics categories
    if (categoryName.includes('electronics') || categoryName.includes('tech') || categoryName.includes('laptop') || categoryName.includes('phone')) {
      return {
        sizes: [],
        colors: ['Black', 'White', 'Silver', 'Gray', 'Blue', 'Red'],
        materials: [],
        specifications: ['Wi-Fi', 'Bluetooth', '4K', '5G', 'Fast Charging', 'Wireless', 'Touch Screen']
      };
    }
    
    // Home & Garden categories
    if (categoryName.includes('home') || categoryName.includes('garden') || categoryName.includes('furniture')) {
      return {
        sizes: ['Small', 'Medium', 'Large', 'Extra Large'],
        colors: ['Brown', 'Black', 'White', 'Gray', 'Beige', 'Natural'],
        materials: ['Wood', 'Metal', 'Plastic', 'Glass', 'Fabric', 'Ceramic'],
        specifications: ['Indoor', 'Outdoor', 'Weatherproof', 'Assembly Required']
      };
    }
    
    // Sports & Outdoors categories
    if (categoryName.includes('sports') || categoryName.includes('outdoor') || categoryName.includes('fitness') || categoryName.includes('exercise')) {
      return {
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'One Size'],
        colors: ['Black', 'White', 'Red', 'Blue', 'Green', 'Orange', 'Yellow', 'Gray'],
        materials: ['Polyester', 'Nylon', 'Cotton', 'Mesh', 'Waterproof', 'Breathable'],
        specifications: ['Waterproof', 'UV Protection', 'Quick Dry', 'Anti-Slip', 'Lightweight', 'Portable']
      };
    }
    
    // Automotive categories
    if (categoryName.includes('automotive') || categoryName.includes('car') || categoryName.includes('vehicle')) {
      return {
        sizes: ['Universal', 'Compact', 'Mid-Size', 'Full-Size', 'Truck/SUV'],
        colors: ['Black', 'Gray', 'Chrome', 'Red', 'Blue', 'Clear'],
        materials: ['Metal', 'Plastic', 'Rubber', 'Leather', 'Carbon Fiber'],
        specifications: ['OEM Compatible', 'Universal Fit', 'Weather Resistant', 'Easy Install', 'LED', 'Wireless']
      };
    }
    
    // Health & Beauty categories
    if (categoryName.includes('health') || categoryName.includes('beauty') || categoryName.includes('cosmetic') || categoryName.includes('skincare')) {
      return {
        sizes: ['Travel Size', 'Regular', 'Large', 'Family Size'],
        colors: ['Clear', 'Light', 'Medium', 'Dark', 'Natural', 'Various'],
        materials: ['Natural', 'Organic', 'Synthetic', 'Hypoallergenic', 'Dermatologist Tested'],
        specifications: ['Paraben Free', 'Cruelty Free', 'Vegan', 'SPF Protection', 'Waterproof', 'Long Lasting']
      };
    }
    
    // Books & Media categories
    if (categoryName.includes('books') || categoryName.includes('media') || categoryName.includes('entertainment')) {
      return {
        sizes: ['Paperback', 'Hardcover', 'Large Print', 'Pocket Size'],
        colors: [],
        materials: ['Paper', 'Digital', 'Audio'],
        specifications: ['New Release', 'Bestseller', 'Award Winner', 'Series', 'Illustrated', 'Educational']
      };
    }
    
    // Baby & Kids categories
    if (categoryName.includes('baby') || categoryName.includes('kids') || categoryName.includes('children') || categoryName.includes('toy')) {
      return {
        sizes: ['Newborn', '0-6M', '6-12M', '12-18M', '18-24M', '2T', '3T', '4T', '5T'],
        colors: ['Pink', 'Blue', 'Yellow', 'Green', 'Red', 'Purple', 'Multi-Color', 'Neutral'],
        materials: ['Cotton', 'Soft Fabric', 'Plastic', 'Wood', 'Non-Toxic', 'BPA Free'],
        specifications: ['Age Appropriate', 'Educational', 'Safety Tested', 'Machine Washable', 'Interactive', 'Developmental']
      };
    }
    
    // Food & Beverages categories
    if (categoryName.includes('food') || categoryName.includes('beverage') || categoryName.includes('snack') || categoryName.includes('drink')) {
      return {
        sizes: ['Single Serve', 'Family Size', 'Bulk Pack', 'Travel Size'],
        colors: [],
        materials: ['Organic', 'Natural', 'Gluten Free', 'Non-GMO', 'Preservative Free'],
        specifications: ['Sugar Free', 'Low Sodium', 'High Protein', 'Vegan', 'Keto Friendly', 'Kosher', 'Halal']
      };
    }
    
    // Tools & Hardware categories
    if (categoryName.includes('tools') || categoryName.includes('hardware') || categoryName.includes('construction')) {
      return {
        sizes: ['Compact', 'Standard', 'Heavy Duty', 'Professional'],
        colors: ['Black', 'Red', 'Yellow', 'Blue', 'Orange', 'Green'],
        materials: ['Steel', 'Aluminum', 'Plastic', 'Carbon Steel', 'Stainless Steel'],
        specifications: ['Cordless', 'Corded', 'Battery Powered', 'Ergonomic', 'Precision', 'Heavy Duty']
      };
    }
    
    // Office & Business categories
    if (categoryName.includes('office') || categoryName.includes('business') || categoryName.includes('stationery')) {
      return {
        sizes: ['A4', 'Letter', 'Legal', 'Small', 'Standard', 'Large'],
        colors: ['Black', 'Blue', 'Red', 'Green', 'Clear', 'White', 'Assorted'],
        materials: ['Paper', 'Plastic', 'Metal', 'Fabric', 'Leather', 'Recycled'],
        specifications: ['Wireless', 'USB', 'Bluetooth', 'Eco-Friendly', 'Refillable', 'Multi-Function']
      };
    }
    
    // Arts & Crafts categories
    if (categoryName.includes('arts') || categoryName.includes('crafts') || categoryName.includes('creative') || categoryName.includes('hobby')) {
      return {
        sizes: ['Mini', 'Small', 'Standard', 'Large', 'Jumbo'],
        colors: ['Primary Colors', 'Pastels', 'Neon', 'Metallic', 'Earth Tones', 'Mixed'],
        materials: ['Paper', 'Canvas', 'Wood', 'Fabric', 'Plastic', 'Metal', 'Clay'],
        specifications: ['Non-Toxic', 'Washable', 'Acid Free', 'Archival Quality', 'Kid Safe', 'Professional Grade']
      };
    }
    
    // Pet Supplies categories
    if (categoryName.includes('pet') || categoryName.includes('animal') || categoryName.includes('dog') || categoryName.includes('cat')) {
      return {
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Black', 'Brown', 'Blue', 'Red', 'Pink', 'Green', 'Multi-Color'],
        materials: ['Nylon', 'Leather', 'Cotton', 'Stainless Steel', 'Plastic', 'Natural'],
        specifications: ['Machine Washable', 'Chew Resistant', 'Non-Slip', 'Adjustable', 'Interactive', 'Dental Health']
      };
    }
    
    // Jewelry & Accessories categories
    if (categoryName.includes('jewelry') || categoryName.includes('accessories') || categoryName.includes('watch') || categoryName.includes('bag')) {
      return {
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'One Size', 'Adjustable'],
        colors: ['Gold', 'Silver', 'Rose Gold', 'Black', 'White', 'Brown', 'Multi-Color'],
        materials: ['Sterling Silver', 'Gold Plated', 'Stainless Steel', 'Leather', 'Fabric', 'Gemstone'],
        specifications: ['Hypoallergenic', 'Water Resistant', 'Adjustable', 'Handmade', 'Vintage Style', 'Designer']
      };
    }
    
    // Default - no category-specific filters
    return {
      sizes: [],
      colors: [],
      materials: [],
      specifications: []
    };
  };

  // Filter Panel Component
  const FilterPanel = () => {
    const categoryFilters = getCategoryFilters();
    const hasCategoryFilters = categoryFilters.sizes.length > 0 || categoryFilters.colors.length > 0 || 
                              categoryFilters.materials.length > 0 || categoryFilters.specifications.length > 0;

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
                    clearAllFilters();
                    setSelectedSizes([]);
                    setSelectedColors([]);
                    setSelectedMaterials([]);
                    setSelectedSpecifications([]);
                    setDisplayedProducts(12);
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
                style={showOnSaleOnly ? { backgroundColor: 'var(--primary-color)', color: 'white' } : {}}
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
                {availableRatings.map(rating => (
                  <SelectItem key={rating} value={rating.toString()}>
                    <div className="flex items-center gap-2">
                      <div className="flex">
                        {[...Array(rating)].map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-current" style={{ color: 'var(--primary-color)' }} />
                        ))}
                      </div>
                      <span>{rating}+ Stars</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            </div>
          </div>

          {/* Category-Specific Filters - Show when applicable */}
          {hasCategoryFilters && (
            <div className="space-y-3 mb-3 border-t border-gray-200 dark:border-gray-700 pt-3">
              {/* Size Filters */}
              {categoryFilters.sizes.length > 0 && (
                <div>
                  <label className="text-sm font-medium mb-2 block text-gray-900 dark:text-gray-100">Size</label>
                  <div className="flex flex-wrap gap-2">
                    {categoryFilters.sizes.map(size => (
                      <Button
                        key={size}
                        variant={selectedSizes.includes(size) ? "default" : "outline"}
                        size="sm"
                        onClick={() => {
                          if (selectedSizes.includes(size)) {
                            setSelectedSizes(selectedSizes.filter(s => s !== size));
                          } else {
                            setSelectedSizes([...selectedSizes, size]);
                          }
                        }}
                        className="h-8 px-3 text-xs"
                        style={selectedSizes.includes(size) ? { backgroundColor: 'var(--primary-color)', color: 'white' } : {}}
                      >
                        {size}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* Color Filters */}
              {categoryFilters.colors.length > 0 && (
                <div>
                  <label className="text-sm font-medium mb-2 block text-gray-900 dark:text-gray-100">Color</label>
                  <div className="flex flex-wrap gap-2">
                    {categoryFilters.colors.map(color => (
                      <div
                        key={color}
                        className={`relative cursor-pointer transition-all duration-200 ${
                          selectedColors.includes(color) 
                            ? 'ring-2 ring-offset-2 ring-blue-500 dark:ring-offset-gray-800' 
                            : 'hover:scale-110'
                        }`}
                        onClick={() => {
                          if (selectedColors.includes(color)) {
                            setSelectedColors(selectedColors.filter(c => c !== color));
                          } else {
                            setSelectedColors([...selectedColors, color]);
                          }
                        }}
                        title={color}
                      >
                        <div 
                          className={`w-8 h-8 rounded-full border-2 border-gray-300 dark:border-gray-600 ${
                            color === 'White' ? 'shadow-inner' : ''
                          }`}
                          style={{ 
                            backgroundColor: colorSwatches[color] || '#9CA3AF',
                            border: color === 'White' ? '2px solid #D1D5DB' : `2px solid ${colorSwatches[color] || '#9CA3AF'}`
                          }}
                        />
                        {selectedColors.includes(color) && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div 
                              className="w-3 h-3 rounded-full"
                              style={{ 
                                backgroundColor: color === 'White' || color === 'Yellow' || color === 'Beige' ? '#000' : '#fff'
                              }}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  {/* Color labels for accessibility */}
                  {selectedColors.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {selectedColors.map(color => (
                        <Badge 
                          key={color} 
                          variant="secondary" 
                          className="text-xs cursor-pointer hover:bg-red-100"
                          onClick={() => setSelectedColors(selectedColors.filter(c => c !== color))}
                        >
                          {color} ×
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Material Filters */}
              {categoryFilters.materials.length > 0 && (
                <div>
                  <label className="text-sm font-medium mb-2 block text-gray-900 dark:text-gray-100">Material</label>
                  <div className="flex flex-wrap gap-2">
                    {categoryFilters.materials.map(material => (
                      <Button
                        key={material}
                        variant={selectedMaterials.includes(material) ? "default" : "outline"}
                        size="sm"
                        onClick={() => {
                          if (selectedMaterials.includes(material)) {
                            setSelectedMaterials(selectedMaterials.filter(m => m !== material));
                          } else {
                            setSelectedMaterials([...selectedMaterials, material]);
                          }
                        }}
                        className="h-8 px-3 text-xs"
                        style={selectedMaterials.includes(material) ? { backgroundColor: 'var(--primary-color)', color: 'white' } : {}}
                      >
                        {material}

                      </Button>
                    ))}
                  </div>
                </div>
              )}
                  <div className="grid grid-cols-2 gap-2">
                    {categoryFilters.colors.map(color => (
                      <div key={color} className="flex items-center space-x-2">
                        <Checkbox
                          id={`color-${color}`}
                          checked={selectedColors.includes(color)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedColors([...selectedColors, color]);
                            } else {
                              setSelectedColors(selectedColors.filter(c => c !== color));
                            }
                          }}
                        />
                        <div className="flex items-center gap-2">
                          <div 
                            className="w-4 h-4 rounded-full border border-gray-300"
                            style={{ backgroundColor: color.toLowerCase() }}
                          />
                          <label htmlFor={`color-${color}`} className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
                            {color}
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Material Filters */}
              {categoryFilters.materials.length > 0 && (
                <div>
                  <label className="text-sm font-medium mb-2 block text-gray-900 dark:text-gray-100">Material</label>
                  <div className="grid grid-cols-1 gap-2">
                    {categoryFilters.materials.map(material => (
                      <div key={material} className="flex items-center space-x-2">
                        <Checkbox
                          id={`material-${material}`}
                          checked={selectedMaterials.includes(material)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedMaterials([...selectedMaterials, material]);
                            } else {
                              setSelectedMaterials(selectedMaterials.filter(m => m !== material));
                            }
                          }}
                        />
                        <label htmlFor={`material-${material}`} className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
                          {material}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Specifications/Features Filters */}
              {categoryFilters.specifications.length > 0 && (
                <div>
                  <label className="text-sm font-medium mb-2 block text-gray-900 dark:text-gray-100">Features</label>
                  <div className="flex flex-wrap gap-2">
                    {categoryFilters.specifications.map(spec => (
                      <Button
                        key={spec}
                        variant={selectedSpecifications.includes(spec) ? "default" : "outline"}
                        size="sm"
                        onClick={() => {
                          if (selectedSpecifications.includes(spec)) {
                            setSelectedSpecifications(selectedSpecifications.filter(s => s !== spec));
                          } else {
                            setSelectedSpecifications([...selectedSpecifications, spec]);
                          }
                        }}
                        className="h-8 px-3 text-xs"
                        style={selectedSpecifications.includes(spec) ? { backgroundColor: 'var(--primary-color)', color: 'white' } : {}}
                      >
                        {spec}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        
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
                  min={realPriceRange[0]}
                  max={realPriceRange[1]}
                  step={Math.max(1, Math.floor((realPriceRange[1] - realPriceRange[0]) / 100))}
                  className="mb-2"
                />
              </div>
              
              {/* Brand Filter */}
              <div>
                <label className="text-sm font-medium mb-2 block text-gray-900 dark:text-gray-100">Brands</label>
                <div className="grid grid-cols-1 gap-2">
                  {(availableBrands as string[]).map((brand: string) => (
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

  // SEO metadata
  const selectedCategoryName = selectedCategory === 'all' 
    ? 'All Products' 
    : categories.find(c => c.id === selectedCategory)?.name || 'Categories';
  
  const seoTitle = `${selectedCategoryName} - Browse Products | Aveenix`;
  const seoDescription = selectedCategory === 'all' 
    ? `Shop from our extensive collection of ${filteredProducts.length}+ products across all categories. Find electronics, clothing, home goods, and more at competitive prices.`
    : `Discover ${filteredProducts.length}+ products in ${selectedCategoryName}. Quality items with fast shipping and excellent customer service.`;
  
  const seoKeywords = selectedCategory === 'all'
    ? 'online shopping, products, electronics, clothing, home goods, competitive prices'
    : `${selectedCategoryName.toLowerCase()}, online shopping, ${selectedCategoryName.toLowerCase()} products, buy ${selectedCategoryName.toLowerCase()}`;

  return (
    <MainEcommerceLayout>
      <SEO 
        title={seoTitle}
        description={seoDescription}
        keywords={seoKeywords}
        canonicalUrl={`https://aveenix.com/categories${selectedCategory !== 'all' ? `?category=${selectedCategory}` : ''}`}
      />
      <OfflineIndicator />
      <ErrorBoundary>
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
                  ?.subcategories.find((sub: any) => sub.id === selectedSubcategory)?.name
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
                          onClick={() => {
                            clearAllFilters();
                            // Reset displayed products count when clearing filters
                            setDisplayedProducts(12);
                          }}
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
                {(isSwitchingCategory ? [] : getDisplayedProducts()).map((product: any, index: number) => (
                  <div 
                    key={product.id}
                    className="animate-in fade-in-50 slide-in-from-bottom-4"
                    style={{ animationDelay: `${index * 50}ms`, animationDuration: '400ms' }}
                  >
                    <LazyProductCard product={product} />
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
                
                {/* Test Button for Recently Viewed - Removed as function doesn't exist */}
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
                    .filter((product: any) => {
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
                    .map((product: any, index: number) => (
                      <div 
                        key={product.id}
                        className="animate-in fade-in-50 slide-in-from-bottom-4"
                        style={{ animationDelay: `${index * 100}ms`, animationDuration: '500ms' }}
                      >
                        <LazyProductCard product={product} />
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

            {/* Recently Viewed Section - only show when products exist */}
            {!isLoading && !isSwitchingCategory && !isProductsLoading && getRecentlyViewedProducts().length > 0 && (
              <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    Recently Viewed
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Products you've recently browsed
                  </p>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 md:gap-5">
                  {getRecentlyViewedProducts().slice(0, 5).map((product: any, index: number) => (
                    <div 
                      key={product.id}
                      className="animate-in fade-in-50 slide-in-from-bottom-4"
                      style={{ animationDelay: `${index * 100}ms`, animationDuration: '500ms' }}
                    >
                      <LazyProductCard product={product} />
                    </div>
                  ))}
                </div>

                <div className="text-center mt-6">
                  <Button
                    variant="outline"
                    onClick={() => {
                      alert(`View all recently viewed products`);
                    }}
                    className="px-6 py-2 border-2"
                    style={{ 
                      borderColor: 'var(--primary-color)', 
                      color: 'var(--primary-color)' 
                    }}
                  >
                    View All Recently Viewed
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
                    .filter((product: any) => selectedCategory === 'all' || product.categoryId === selectedCategory || (product.category && product.category.toLowerCase() === categories.find(cat => cat.id === selectedCategory)?.name.toLowerCase()))
                    .sort(() => Math.random() - 0.5) // Random selection for "also viewed"
                    .slice(0, 5)
                    .map((product: any, index: number) => (
                      <div 
                        key={product.id}
                        className="animate-in fade-in-50 slide-in-from-bottom-4"
                        style={{ animationDelay: `${index * 100}ms`, animationDuration: '500ms' }}
                      >
                        <LazyProductCard product={product} />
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
                    .filter((product: any) => selectedCategory === 'all' || product.categoryId === selectedCategory || (product.category && product.category.toLowerCase() === categories.find(cat => cat.id === selectedCategory)?.name.toLowerCase()))
                    .sort((a: any, b: any) => b.reviewCount - a.reviewCount) // Sort by popularity
                    .slice(0, 5)
                    .map((product: any, index: number) => (
                      <div 
                        key={product.id}
                        className="animate-in fade-in-50 slide-in-from-bottom-4"
                        style={{ animationDelay: `${index * 100}ms`, animationDuration: '500ms' }}
                      >
                        <LazyProductCard product={product} />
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
      </ErrorBoundary>
    </MainEcommerceLayout>
  );
}