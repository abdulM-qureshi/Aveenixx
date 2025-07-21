import { useState, useEffect, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'wouter';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';
import ProductCard from '@/components/home/ProductCard';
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
  BarChart3, Trophy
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
  
  // Interactive states
  const [wishlistProducts, setWishlistProducts] = useState<string[]>([]);
  const [compareProducts, setCompareProducts] = useState<string[]>([]);
  const [notificationProducts, setNotificationProducts] = useState<string[]>([]);
  const [actualWishlistProducts, setActualWishlistProducts] = useState<string[]>([]);
  const [quickViewClicked, setQuickViewClicked] = useState<string | null>(null);
  
  // Advanced filter features
  const [savedFilters, setSavedFilters] = useState<any[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [showSaveFilterModal, setShowSaveFilterModal] = useState(false);
  const [filterName, setFilterName] = useState('');
  const [showFilterHistory, setShowFilterHistory] = useState(false);

  // Helper function to get category icon based on name
  const getCategoryIcon = (categoryName: string) => {
    const iconMap: { [key: string]: any } = {
      'Electronics': Zap,
      'Fashion': Shirt,
      'Home & Garden': Home,
      'Sports & Fitness': Dumbbell,
      'Automotive': Car,
      'Books': Book,
      'Health & Beauty': Heart,
      'Toys': Baby,
      'Jewelry': Trophy,
      'Pet Supplies': Heart
    };
    return iconMap[categoryName] || Layers;
  };

  // Helper function to get subcategories based on category name
  const getSubcategoriesForCategory = (categoryName: string) => {
    const subcategoryMap: { [key: string]: any[] } = {
      'Electronics': [
        { id: 'laptops', name: 'Laptops', icon: Laptop, productCount: 89, trending: false },
        { id: 'smartphones', name: 'Smartphones', icon: Smartphone, productCount: 156, trending: true },
        { id: 'headphones', name: 'Headphones', icon: Headphones, productCount: 203, trending: false },
        { id: 'cameras', name: 'Cameras', icon: Camera, productCount: 74, trending: false }
      ],
      'Fashion': [
        { id: 'mens', name: "Men's Clothing", icon: Shirt, productCount: 234, trending: false },
        { id: 'womens', name: "Women's Clothing", icon: Shirt, productCount: 445, trending: true },
        { id: 'shoes', name: 'Shoes', icon: Layers, productCount: 213, trending: false }
      ],
      'Home & Garden': [
        { id: 'furniture', name: 'Furniture', icon: Home, productCount: 123, trending: false },
        { id: 'decor', name: 'Home Decor', icon: Home, productCount: 234, trending: false },
        { id: 'kitchen', name: 'Kitchen', icon: Utensils, productCount: 210, trending: true }
      ]
    };
    return subcategoryMap[categoryName] || [];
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

  // Fetch categories from API - this is the master source of truth
  const { data: apiCategories = [], isLoading: categoriesLoading } = useQuery({
    queryKey: ['/api/categories'],
    queryFn: async () => {
      const response = await fetch('/api/categories');
      if (!response.ok) throw new Error('Failed to fetch categories');
      return response.json();
    },
  });

  // Transform API categories to include UI data (icons, subcategories, etc.)
  const categories = useMemo(() => {
    if (categoriesLoading) return fallbackCategories;
    
    // Deduplicate categories by name using Set
    const uniqueCategories = Array.from(
      new Map(apiCategories.map((cat: any) => [cat.name, cat])).values()
    );
    
    return uniqueCategories.map((cat: any) => ({
      id: cat.slug || cat.name.toLowerCase().replace(/\s+/g, '-'),
      name: cat.name,
      icon: getCategoryIcon(cat.name),
      productCount: cat.productCount || 0,
      subcategories: getSubcategoriesForCategory(cat.name)
    }));
  }, [apiCategories, categoriesLoading]);

  // Mock products data for demonstration
  const mockProducts = [
    {
      id: '1',
      name: 'Gaming Headset Pro RGB',
      image: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=300&h=300&fit=crop&crop=center',
      price: 79.99,
      originalPrice: 99.99,
      rating: 4.5,
      reviewCount: 342,
      brand: 'TechGear',
      categoryId: 'headphones',
      inStock: true,
      isNew: true,
      isHot: false,
      lowStock: false,
      isBestseller: false,
      images: [
        'https://images.unsplash.com/photo-1599669454699-248893623440?w=300&h=300&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=300&h=300&fit=crop&crop=center'
      ]
    },
    {
      id: '2', 
      name: 'Wireless Bluetooth Speaker',
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop&crop=center',
      price: 49.99,
      originalPrice: 69.99,
      rating: 4.3,
      reviewCount: 189,
      brand: 'SoundWave',
      categoryId: 'electronics',
      inStock: true,
      isNew: false,
      isHot: true,
      lowStock: false,
      isBestseller: false,
      images: [
        'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop&crop=center'
      ]
    },
    {
      id: '3',
      name: 'Smart Fitness Watch',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop&crop=center',
      price: 199.99,
      originalPrice: 299.99,
      rating: 4.6,
      reviewCount: 234,
      brand: 'FitTech',
      categoryId: 'electronics',
      inStock: true,
      isNew: false,
      isHot: false,
      lowStock: false,
      isBestseller: true,
      images: [
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop&crop=center'
      ]
    },
    {
      id: '4',
      name: 'Wireless Earbuds Pro',
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&h=300&fit=crop&crop=center',
      price: 129.99,
      originalPrice: 179.99,
      rating: 4.7,
      reviewCount: 189,
      brand: 'AudioMax',
      categoryId: 'headphones',
      inStock: true,
      isNew: false,
      isHot: false,
      lowStock: true,
      isBestseller: false,
      images: [
        'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&h=300&fit=crop&crop=center'
      ]
    },
    {
      id: '5',
      name: 'Ultra HD 4K Monitor',
      image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300&h=300&fit=crop&crop=center',
      price: 349.99,
      originalPrice: 449.99,
      rating: 4.8,
      reviewCount: 156,
      brand: 'DisplayTech',
      categoryId: 'electronics',
      inStock: true,
      isNew: false,
      isHot: false,
      lowStock: false,
      isBestseller: true,
      images: [
        'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300&h=300&fit=crop&crop=center'
      ]
    },
    {
      id: '6',
      name: 'Premium Coffee Maker',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=300&fit=crop&crop=center',
      price: 89.99,
      originalPrice: 119.99,
      rating: 4.4,
      reviewCount: 278,
      brand: 'BrewMaster',
      categoryId: 'kitchen',
      inStock: true,
      isNew: true,
      isHot: true,
      lowStock: false,
      isBestseller: false,
      images: [
        'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=300&fit=crop&crop=center'
      ]
    },
    {
      id: '7',
      name: 'Ergonomic Office Chair',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop&crop=center',
      price: 249.99,
      originalPrice: 349.99,
      rating: 4.5,
      reviewCount: 143,
      brand: 'ComfortSeating',
      categoryId: 'furniture',
      inStock: true,
      isNew: false,
      isHot: false,
      lowStock: true,
      isBestseller: true,
      images: [
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop&crop=center'
      ]
    },
    {
      id: '8',
      name: 'Designer Table Lamp',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=center',
      price: 64.99,
      originalPrice: 89.99,
      rating: 4.2,
      reviewCount: 89,
      brand: 'LightCraft',
      categoryId: 'decor',
      inStock: true,
      images: [
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=center'
      ]
    },
    {
      id: '9',
      name: 'Mechanical Keyboard RGB',
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&h=300&fit=crop&crop=center',
      price: 159.99,
      originalPrice: 199.99,
      rating: 4.6,
      reviewCount: 312,
      brand: 'KeyTech',
      categoryId: 'electronics',
      inStock: true,
      images: [
        'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&h=300&fit=crop&crop=center'
      ]
    },
    {
      id: '10',
      name: 'Wireless Gaming Mouse',
      image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=300&fit=crop&crop=center',
      price: 69.99,
      originalPrice: 89.99,
      rating: 4.4,
      reviewCount: 198,
      brand: 'GameGear',
      categoryId: 'electronics',
      inStock: true,
      images: [
        'https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=300&fit=crop&crop=center'
      ]
    },
    {
      id: '11',
      name: 'Leather Laptop Bag',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop&crop=center',
      price: 89.99,
      originalPrice: 119.99,
      rating: 4.3,
      reviewCount: 156,
      brand: 'CarryStyle',
      categoryId: 'fashion',
      inStock: true,
      images: [
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop&crop=center'
      ]
    },
    {
      id: '12',
      name: 'Portable Phone Stand',
      image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=300&h=300&fit=crop&crop=center',
      price: 24.99,
      originalPrice: 34.99,
      rating: 4.1,
      reviewCount: 234,
      brand: 'StandPro',
      categoryId: 'electronics',
      inStock: true,
      images: [
        'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=300&h=300&fit=crop&crop=center'
      ]
    },
    {
      id: '13',
      name: 'USB-C Hub 7-in-1',
      image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=300&h=300&fit=crop&crop=center',
      price: 49.99,
      originalPrice: 69.99,
      rating: 4.5,
      reviewCount: 178,
      brand: 'HubTech',
      categoryId: 'electronics',
      inStock: true,
      images: [
        'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=300&h=300&fit=crop&crop=center'
      ]
    },
    {
      id: '14',
      name: 'Modern Desk Organizer',
      image: 'https://images.unsplash.com/photo-1586473219010-2ffc57b0d282?w=300&h=300&fit=crop&crop=center',
      price: 39.99,
      originalPrice: 54.99,
      rating: 4.2,
      reviewCount: 145,
      brand: 'OrganizeIt',
      categoryId: 'furniture',
      inStock: true,
      images: [
        'https://images.unsplash.com/photo-1586473219010-2ffc57b0d282?w=300&h=300&fit=crop&crop=center'
      ]
    },
    {
      id: '15',
      name: 'Ceramic Dinnerware Set',
      image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=300&h=300&fit=crop&crop=center',
      price: 79.99,
      originalPrice: 99.99,
      rating: 4.4,
      reviewCount: 189,
      brand: 'KitchenCraft',
      categoryId: 'kitchen',
      inStock: true,
      images: [
        'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=300&h=300&fit=crop&crop=center'
      ]
    }
  ];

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
    
    return apiProducts.map((product: any) => ({
      id: product.id,
      name: product.name,
      image: product.imageUrl,
      images: [product.imageUrl],
      price: parseFloat(product.price),
      originalPrice: product.originalPrice ? parseFloat(product.originalPrice) : parseFloat(product.price),
      rating: parseFloat(product.rating),
      reviewCount: product.reviewCount,
      brand: product.brand,
      categoryId: product.category.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      inStock: product.isInStock,
      isNew: product.isNew,
      isHot: false, // Can be derived from other data
      lowStock: product.stockQuantity < 10,
      isBestseller: product.isBestseller,
      description: product.description,
      category: product.category
    }));
  }, [apiProducts]);

  // Combine API products with mock products for full catalog demonstration
  const products = useMemo(() => {
    return [...apiProductsTransformed, ...mockProducts];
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

  const toggleWishlist = (productId: string) => {
    setWishlistProducts(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const toggleCompare = (productId: string) => {
    setCompareProducts(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const toggleNotification = (productId: string) => {
    setNotificationProducts(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const toggleActualWishlist = (productId: string) => {
    setActualWishlistProducts(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const addToCart = (product: any) => {
    console.log('Added to cart:', product);
    // You can add actual cart functionality here
    // For now, show a success message
    const message = `✅ Added to cart!\n\n${product.name}\n$${product.price}\n\nCart functionality can be connected to your cart system here.`;
    alert(message);
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = products.filter(product => {
      // Category filter
      if (selectedCategory !== 'all') {
        if (selectedSubcategory) {
          if (product.categoryId !== selectedSubcategory) return false;
        } else {
          // For API products, match by main category name
          const category = categories.find(cat => cat.id === selectedCategory);
          if (category) {
            // Check if product category matches the main category or any subcategory
            const mainCategoryMatch = product.category.toLowerCase() === category.name.toLowerCase();
            const validSubcategories = category.subcategories.map(sub => sub.id) || [];
            const subcategoryMatch = validSubcategories.includes(product.categoryId);
            
            if (!mainCategoryMatch && !subcategoryMatch) return false;
          }
        }
      }
      
      // Price filter
      if (product.price < priceRange[0] || product.price > priceRange[1]) return false;
      
      // Brand filter
      if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) return false;
      
      // Rating filter
      if (ratingFilter > 0 && product.rating < ratingFilter) return false;
      

      
      // Sale filter
      if (showOnSaleOnly && product.originalPrice <= product.price) return false;
      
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
  }, [selectedCategory, selectedSubcategory, priceRange, selectedBrands, ratingFilter, showOnSaleOnly, sortBy]);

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

  // Product Card - Daily Deals Style Applied to ALL Products
  const ProductCard = ({ product }: { product: any }) => {
    const discountPercentage = product.originalPrice > product.price 
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

    const renderStars = (rating: number) => {
      return (
        <div className="flex text-xs" style={{ color: 'var(--primary-color)' }}>
          {[...Array(5)].map((_, i) => (
            <i key={i} className={`fas fa-star ${i < Math.floor(rating) ? '' : 'opacity-30'}`}></i>
          ))}
        </div>
      );
    };

    // Enhanced card structure with consistent heights and improved hover effects
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-2xl transition-all duration-300 relative overflow-hidden group transform hover:-translate-y-2 hover:scale-105 flex flex-col h-full">
        {/* Single Priority Badge - Only one badge shown per product */}
        <div className="absolute top-4 left-4 z-20">
          {(() => {
            // Priority order: LOW STOCK > NEW > Discount > BESTSELLER > HOT
            if (product.lowStock) {
              return (
                <div className="bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded shadow-lg">
                  LOW STOCK
                </div>
              );
            } else if (product.isNew) {
              return (
                <div className="bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded shadow-lg">
                  NEW
                </div>
              );
            } else if (discountPercentage > 0) {
              return (
                <div className="bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded shadow-lg">
                  -{discountPercentage}%
                </div>
              );
            } else if (product.isBestseller) {
              return (
                <div className="bg-purple-500 text-white text-xs font-bold px-2.5 py-1 rounded shadow-lg flex items-center gap-1">
                  <Trophy className="w-3 h-3" />
                  BESTSELLER
                </div>
              );
            } else if (product.isHot) {
              return (
                <div className="bg-orange-500 text-white text-xs font-bold px-2.5 py-1 rounded shadow-lg flex items-center gap-1">
                  <Flame className="w-3 h-3" />
                  HOT
                </div>
              );
            }
            return null;
          })()}
        </div>
        
        {/* Product Image with Skeleton Loading - Clickable */}
        <Link href={`/product/${product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`} className="relative overflow-hidden p-3 flex-shrink-0 cursor-pointer">
          <div className="relative overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-700 animate-pulse">
            <img 
              src={product.images?.[0] || product.image} 
              alt={product.name} 
              className="w-full h-48 object-cover border-2 border-gray-200 dark:border-gray-600 group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
              onLoad={(e) => {
                const img = e.target as HTMLImageElement;
                img.style.opacity = '1';
                img.parentElement?.classList.remove('animate-pulse');
              }}
              onError={(e) => {
                const img = e.target as HTMLImageElement;
                img.src = '/api/placeholder/300/200';
                img.style.opacity = '1';
                img.parentElement?.classList.remove('animate-pulse');
              }}
              style={{ opacity: '0', transition: 'opacity 0.3s ease-in-out' }} 
            />
          </div>
          
          {/* Action Icons - Enhanced for Mobile Touch */}
          <div className="absolute top-4 bottom-4 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 flex flex-col justify-between">
            <div className="flex flex-col justify-between h-full">
              {/* Compare */}
              <button 
                className="p-2 sm:p-3 md:p-2 rounded-full hover:scale-110 transition-all duration-200 touch-manipulation min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] md:min-w-[36px] md:min-h-[36px] flex items-center justify-center" 
                title="Compare"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleCompare(product.id);
                }}
              >
                <Scale className={`w-4 h-4 sm:w-5 sm:h-5 md:w-4 md:h-4 ${compareProducts.includes(product.id) ? 'fill-current drop-shadow-lg' : 'drop-shadow-md'}`}
                       style={{color: 'var(--primary-color)'}} />
              </button>
              
              {/* Favourite */}
              <button 
                className="p-2 sm:p-3 md:p-2 rounded-full hover:scale-110 transition-all duration-200 touch-manipulation min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] md:min-w-[36px] md:min-h-[36px] flex items-center justify-center" 
                title="Add to Favourites"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleWishlist(product.id);
                }}
              >
                <Heart className={`w-4 h-4 sm:w-5 sm:h-5 md:w-4 md:h-4 ${wishlistProducts.includes(product.id) ? 'fill-current drop-shadow-lg' : 'drop-shadow-md'}`}
                       style={{color: 'var(--primary-color)'}} />
              </button>
              
              {/* Price Alert */}
              <button 
                className="p-2 sm:p-3 md:p-2 rounded-full hover:scale-110 transition-all duration-200 touch-manipulation min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] md:min-w-[36px] md:min-h-[36px] flex items-center justify-center" 
                title={notificationProducts.includes(product.id) ? "Remove Price Alert" : "Set Price Alert"}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleNotification(product.id);
                }}
              >
                <Bell className={`w-4 h-4 sm:w-5 sm:h-5 md:w-4 md:h-4 ${notificationProducts.includes(product.id) ? 'fill-current drop-shadow-lg' : 'drop-shadow-md'}`}
                      style={{color: notificationProducts.includes(product.id) ? '#ff6b35' : 'var(--primary-color)'}} />
              </button>
              
              {/* Quick View */}
              <button 
                className="p-2 sm:p-3 md:p-2 rounded-full hover:scale-110 transition-all duration-200 touch-manipulation min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] md:min-w-[36px] md:min-h-[36px] flex items-center justify-center" 
                title="Quick View"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  console.log('Quick view for:', product.name);
                  setQuickViewClicked(product.id);
                  // Show alert after a brief delay to allow color change to show
                  setTimeout(() => {
                    alert(`🔍 Quick View: ${product.name}\n💰 Price: $${product.price.toFixed(2)}${product.originalPrice ? ` (was $${product.originalPrice.toFixed(2)})` : ''}\n⭐ Rating: ${product.rating}/5 (${product.reviewCount} reviews)\n📦 In Stock: ${product.inStock ? 'Yes' : 'No'}\n🏷️ Brand: ${product.brand}`);
                    setQuickViewClicked(null); // Reset after showing alert
                  }, 200);
                }}
              >
                <Eye className="w-4 h-4 sm:w-5 sm:h-5 md:w-4 md:h-4 drop-shadow-lg" 
                     style={{color: quickViewClicked === product.id ? '#ff6b35' : 'var(--primary-color)'}} />
              </button>
              
              {/* Wishlist */}
              <button 
                className="p-2 sm:p-3 md:p-2 rounded-full hover:scale-110 transition-all duration-200 touch-manipulation min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] md:min-w-[36px] md:min-h-[36px] flex items-center justify-center" 
                title={actualWishlistProducts.includes(product.id) ? "Remove from Wishlist" : "Add to Wishlist"}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleActualWishlist(product.id);
                  const isAdding = !actualWishlistProducts.includes(product.id);
                  console.log(`${isAdding ? 'Added to' : 'Removed from'} wishlist:`, product.name);
                }}
              >
                <Star className={`w-4 h-4 sm:w-5 sm:h-5 md:w-4 md:h-4 ${actualWishlistProducts.includes(product.id) ? 'fill-current drop-shadow-lg' : 'drop-shadow-md'}`}
                       style={{color: 'var(--primary-color)'}} />
              </button>
            </div>
          </div>
        </Link>
        
        {/* Product Details */}
        <div className="p-2.5 flex flex-col flex-grow">
          {/* Product Name - Clickable */}
          <Link href={`/product/${product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`}>
            <h3 className="font-semibold text-sm mb-1 text-gray-900 dark:text-white line-clamp-2 min-h-[2.25rem] flex items-start hover:underline cursor-pointer">
              {product.name}
            </h3>
          </Link>
          
          {/* Enhanced Rating - More Prominent */}
          <div className="flex items-center justify-between mb-2 bg-gray-50 dark:bg-gray-700 rounded-lg p-2">
            <div className="flex items-center space-x-1">
              {renderStars(product.rating)}
              <span className="text-sm font-bold ml-1" style={{ color: 'var(--primary-color)' }}>
                {product.rating}
              </span>
            </div>
            <div className="text-xs text-gray-600 dark:text-gray-400 font-medium">
              ({product.reviewCount} reviews)
            </div>
          </div>
          
          {/* Pricing - Optimized Spacing */}
          <div className="mb-2 flex-grow flex items-end">
            <div className="flex items-baseline space-x-2">
              <span className="text-lg font-bold" style={{ color: 'var(--primary-color)' }}>
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-sm text-gray-500 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
          </div>
          
          {/* Add to Cart Button - Optimized Size */}
          <button 
            className="w-full py-2 rounded-lg text-sm font-semibold transition-all duration-200 text-white hover:brightness-110 active:scale-95 shadow-sm flex items-center justify-center gap-2" 
            style={{ backgroundColor: 'var(--primary-color)' }}
            onClick={() => addToCart(product)}
          >
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </button>
        </div>
      </div>
    );
  };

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
                    .filter(product => product.isNew && (selectedCategory === 'all' || product.categoryId === selectedCategory || product.category.toLowerCase() === categories.find(cat => cat.id === selectedCategory)?.name.toLowerCase()))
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
                    .filter(product => selectedCategory === 'all' || product.categoryId === selectedCategory || product.category.toLowerCase() === categories.find(cat => cat.id === selectedCategory)?.name.toLowerCase())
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
                    .filter(product => selectedCategory === 'all' || product.categoryId === selectedCategory || product.category.toLowerCase() === categories.find(cat => cat.id === selectedCategory)?.name.toLowerCase())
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