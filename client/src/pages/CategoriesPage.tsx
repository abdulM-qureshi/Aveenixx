import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'wouter';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ChevronRight, 
  ChevronDown,
  Search,
  Grid3X3,
  List,
  Star,
  ShoppingCart,
  Heart,
  Smartphone,
  Laptop,
  Car,
  Shirt,
  Gamepad2,
  Home,
  Dumbbell,
  Filter,
  ChevronUp,
  Eye,
  Clock,
  TrendingUp,
  Share2,
  Bell,
  Camera,
  Mic,
  ArrowUp,
  RefreshCw,
  Scale,
  Zap,
  MapPin,
  Timer,
  AlertTriangle,
  Users,
  Award,
  Target,
  Volume2,
  VolumeX,
  Layers,
  Plus
} from 'lucide-react';

// Simple category data for shopping
const categories = [
  {
    id: 'electronics',
    name: 'Electronics',
    icon: Smartphone,
    productCount: 15420,
    subcategories: [
      { id: 'smartphones', name: 'Smartphones', productCount: 3240, trending: true },
      { id: 'laptops', name: 'Laptops', productCount: 1380, trending: false },
      { id: 'headphones', name: 'Headphones', productCount: 890, trending: true },
      { id: 'cameras', name: 'Cameras', productCount: 520, trending: false },
      { id: 'watches', name: 'Smart Watches', productCount: 670, trending: true }
    ]
  },
  {
    id: 'fashion',
    name: 'Fashion & Apparel',
    icon: Shirt,
    productCount: 12300,
    subcategories: [
      { id: 'mens', name: "Men's Clothing", productCount: 4500, trending: true },
      { id: 'womens', name: "Women's Clothing", productCount: 5200, trending: true },
      { id: 'shoes', name: 'Shoes', productCount: 1800, trending: false },
      { id: 'accessories', name: 'Accessories', productCount: 800, trending: false }
    ]
  },
  {
    id: 'home-garden',
    name: 'Home & Garden',
    icon: Home,
    productCount: 8900,
    subcategories: [
      { id: 'furniture', name: 'Furniture', productCount: 2340, trending: false },
      { id: 'decor', name: 'Home Decor', productCount: 1890, trending: true },
      { id: 'kitchen', name: 'Kitchen', productCount: 1560, trending: false },
      { id: 'garden', name: 'Garden', productCount: 980, trending: false }
    ]
  },
  {
    id: 'gaming',
    name: 'Gaming',
    icon: Gamepad2,
    productCount: 4850,
    subcategories: [
      { id: 'consoles', name: 'Gaming Consoles', productCount: 340, trending: true },
      { id: 'games', name: 'Video Games', productCount: 2890, trending: true },
      { id: 'accessories', name: 'Gaming Accessories', productCount: 1120, trending: false },
      { id: 'pc-gaming', name: 'PC Gaming', productCount: 500, trending: true }
    ]
  },
  {
    id: 'automotive',
    name: 'Automotive',
    icon: Car,
    productCount: 6350,
    subcategories: [
      { id: 'parts', name: 'Car Parts', productCount: 2100, trending: false },
      { id: 'accessories', name: 'Car Accessories', productCount: 1890, trending: true },
      { id: 'tools', name: 'Tools', productCount: 890, trending: false },
      { id: 'tires', name: 'Tires', productCount: 670, trending: false }
    ]
  },
  {
    id: 'sports',
    name: 'Sports & Fitness',
    icon: Dumbbell,
    productCount: 3200,
    subcategories: [
      { id: 'fitness', name: 'Fitness Equipment', productCount: 890, trending: true },
      { id: 'outdoor', name: 'Outdoor Sports', productCount: 1200, trending: false },
      { id: 'apparel', name: 'Sports Apparel', productCount: 780, trending: false },
      { id: 'supplements', name: 'Supplements', productCount: 330, trending: true }
    ]
  }
];

// Enhanced product data with all features
const products = [
  {
    id: 'prod-1',
    name: 'iPhone 15 Pro Max',
    price: 1199,
    originalPrice: 1299,
    rating: 4.8,
    reviews: 2341,
    brand: 'Apple',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=300&fit=crop',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=300&fit=crop',
      'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=300&h=300&fit=crop'
    ],
    categoryId: 'smartphones',
    trending: true,
    inStock: true,
    stockLevel: 3,
    colors: ['Black', 'Blue', 'White'],
    sizes: [],
    description: 'Latest iPhone with titanium design and advanced camera system',
    features: ['A17 Pro Chip', '48MP Camera', '5G Ready', 'Face ID'],
    saleEndTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    isOnSale: true,
    viewCount: 15420,
    isPopularInArea: true,
    priceHistory: [1299, 1249, 1199],
    tags: ['flagship', 'camera', 'premium']
  },
  {
    id: 'prod-2',
    name: 'Samsung Galaxy S24 Ultra',
    price: 1099,
    originalPrice: 1199,
    rating: 4.7,
    reviews: 1892,
    brand: 'Samsung',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=300&fit=crop',
      'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=300&h=300&fit=crop'
    ],
    categoryId: 'smartphones',
    trending: true,
    inStock: true,
    stockLevel: 12,
    colors: ['Phantom Black', 'Phantom Silver'],
    sizes: [],
    description: 'Premium Android phone with S Pen and advanced AI features',
    features: ['200MP Camera', 'S Pen', '5G', 'AI Features'],
    saleEndTime: null,
    isOnSale: true,
    viewCount: 12340,
    isPopularInArea: false,
    priceHistory: [1199, 1149, 1099],
    tags: ['android', 'stylus', 'camera']
  },
  {
    id: 'prod-3',
    name: 'MacBook Pro 16"',
    price: 2499,
    originalPrice: 2699,
    rating: 4.9,
    reviews: 987,
    brand: 'Apple',
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=300&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=300&h=300&fit=crop',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=300&fit=crop'
    ],
    categoryId: 'laptops',
    trending: false,
    inStock: true,
    stockLevel: 7,
    colors: ['Space Gray', 'Silver'],
    sizes: [],
    description: 'Powerful laptop for professionals with M3 Pro chip',
    features: ['M3 Pro Chip', '16GB RAM', '512GB SSD', 'Retina Display'],
    saleEndTime: null,
    isOnSale: true,
    viewCount: 8920,
    isPopularInArea: true,
    priceHistory: [2699, 2599, 2499],
    tags: ['professional', 'laptop', 'performance']
  },
  {
    id: 'prod-4',
    name: 'Sony WH-1000XM5',
    price: 399,
    originalPrice: 449,
    rating: 4.6,
    reviews: 1456,
    brand: 'Sony',
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300&h=300&fit=crop',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=300&h=300&fit=crop'
    ],
    categoryId: 'headphones',
    trending: true,
    inStock: true,
    stockLevel: 15,
    colors: ['Black', 'Silver'],
    sizes: [],
    description: 'Premium noise-canceling headphones with superior sound quality',
    features: ['Noise Canceling', '30hr Battery', 'Quick Charge', 'Bluetooth 5.2'],
    saleEndTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days
    isOnSale: true,
    viewCount: 6780,
    isPopularInArea: false,
    priceHistory: [449, 424, 399],
    tags: ['audio', 'wireless', 'noise-canceling']
  },
  {
    id: 'prod-5',
    name: 'iPad Air 11"',
    price: 899,
    originalPrice: 999,
    rating: 4.7,
    reviews: 1523,
    brand: 'Apple',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300&h=300&fit=crop',
      'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=300&h=300&fit=crop'
    ],
    categoryId: 'laptops',
    trending: false,
    inStock: true,
    stockLevel: 18,
    colors: ['Space Gray', 'Starlight', 'Pink', 'Blue'],
    sizes: [],
    description: 'Versatile tablet with M2 chip perfect for work and creativity',
    features: ['M2 Chip', '11-inch Display', 'All-Day Battery', 'Apple Pencil Ready'],
    saleEndTime: null,
    isOnSale: true,
    viewCount: 9340,
    isPopularInArea: true,
    priceHistory: [999, 949, 899],
    tags: ['tablet', 'creative', 'portable']
  },
  {
    id: 'prod-6',
    name: "Men's Casual Shirt",
    price: 39,
    originalPrice: 49,
    rating: 4.3,
    reviews: 234,
    brand: 'StyleCo',
    image: 'https://images.unsplash.com/photo-1564246975315-8c2e05b0e167?w=300&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1564246975315-8c2e05b0e167?w=300&h=300&fit=crop',
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=300&h=300&fit=crop'
    ],
    categoryId: 'mens',
    trending: true,
    inStock: true,
    stockLevel: 25,
    colors: ['Blue', 'White', 'Black'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'Comfortable casual shirt perfect for everyday wear',
    features: ['100% Cotton', 'Machine Washable', 'Classic Fit', 'Breathable'],
    saleEndTime: null,
    isOnSale: true,
    viewCount: 3420,
    isPopularInArea: true,
    priceHistory: [49, 44, 39],
    tags: ['casual', 'cotton', 'comfort']
  },
  {
    id: 'prod-6',
    name: "Women's Summer Dress",
    price: 79,
    originalPrice: 99,
    rating: 4.5,
    reviews: 456,
    brand: 'FashionPlus',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&h=300&fit=crop',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=300&h=300&fit=crop'
    ],
    categoryId: 'womens',
    trending: true,
    inStock: true,
    stockLevel: 18,
    colors: ['Red', 'Blue', 'Yellow', 'Green'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'Stylish summer dress with floral patterns',
    features: ['Floral Print', 'Lightweight', 'Easy Care', 'Comfortable Fit'],
    saleEndTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days
    isOnSale: true,
    viewCount: 5670,
    isPopularInArea: false,
    priceHistory: [99, 89, 79],
    tags: ['summer', 'dress', 'floral']
  },
  // Additional products for better testing
  {
    id: 'prod-7',
    name: 'Gaming Chair Pro',
    price: 299,
    originalPrice: 399,
    rating: 4.4,
    reviews: 892,
    brand: 'GamerZone',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop'
    ],
    categoryId: 'pc-gaming',
    trending: true,
    inStock: true,
    stockLevel: 8,
    colors: ['Black', 'Red', 'Blue'],
    sizes: [],
    description: 'Ergonomic gaming chair with lumbar support',
    features: ['Lumbar Support', 'Adjustable Height', 'Tilt Function', 'Durable Materials'],
    saleEndTime: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // 1 day
    isOnSale: true,
    viewCount: 4230,
    isPopularInArea: true,
    priceHistory: [399, 349, 299],
    tags: ['gaming', 'chair', 'ergonomic']
  },
  {
    id: 'prod-8',
    name: 'Fitness Tracker Band',
    price: 89,
    originalPrice: 119,
    rating: 4.2,
    reviews: 1205,
    brand: 'FitTech',
    image: 'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=300&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=300&h=300&fit=crop'
    ],
    categoryId: 'fitness',
    trending: false,
    inStock: true,
    stockLevel: 32,
    colors: ['Black', 'Pink', 'Blue', 'Green'],
    sizes: ['S', 'M', 'L'],
    description: 'Advanced fitness tracker with heart rate monitoring',
    features: ['Heart Rate Monitor', '7-day Battery', 'Water Resistant', 'Sleep Tracking'],
    saleEndTime: null,
    isOnSale: true,
    viewCount: 2890,
    isPopularInArea: false,
    priceHistory: [119, 104, 89],
    tags: ['fitness', 'health', 'tracking']
  }
];

function CategoriesPage() {
  // Basic state
  const [expandedCategories, setExpandedCategories] = useState<string[]>(['electronics']);
  const [selectedCategory, setSelectedCategory] = useState<string>('electronics');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [wishlistProducts, setWishlistProducts] = useState<string[]>([]);

  // Advanced filtering state
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [ratingFilter, setRatingFilter] = useState(0);
  const [showInStockOnly, setShowInStockOnly] = useState(false);
  const [showOnSaleOnly, setShowOnSaleOnly] = useState(false);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  // Enhanced features state
  const [quickViewProduct, setQuickViewProduct] = useState<any>(null);
  const [compareProducts, setCompareProducts] = useState<string[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [priceAlerts, setPriceAlerts] = useState<string[]>([]);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [stickyCategories, setStickyCategories] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(10);

  // Voice and AI features
  const [isListening, setIsListening] = useState(false);
  const [voiceSupported] = useState('webkitSpeechRecognition' in window || 'SpeechRecognition' in window);
  const [searchSuggestions, setSearchSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Performance and analytics
  const [userLocation] = useState('Auckland, NZ'); // Mock location
  const [personalizedProducts, setPersonalizedProducts] = useState<string[]>([]);
  
  // Refs
  const searchInputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Enhanced search suggestions
  const generateSearchSuggestions = useCallback((term: string) => {
    if (!term) return [];
    const suggestions = [
      `${term} on sale`,
      `best ${term}`,
      `${term} reviews`,
      `cheap ${term}`,
      `${term} deals`
    ];
    return suggestions.slice(0, 5);
  }, []);

  // Voice search functionality
  const startVoiceSearch = useCallback(() => {
    if (!voiceSupported) return;
    
    setIsListening(true);
    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSearchTerm(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  }, [voiceSupported]);

  // Scroll effects
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setShowBackToTop(scrollTop > 400);
      setStickyCategories(scrollTop > 200);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Search suggestions
  useEffect(() => {
    if (searchTerm) {
      const suggestions = generateSearchSuggestions(searchTerm);
      setSearchSuggestions(suggestions);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  }, [searchTerm, generateSearchSuggestions]);

  // Basic functions
  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => 
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const selectCategory = (categoryId: string, subcategoryId?: string) => {
    setSelectedCategory(categoryId);
    setSelectedSubcategory(subcategoryId || '');
  };

  const toggleFavorite = (productId: string) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const toggleWishlist = (productId: string) => {
    setWishlistProducts(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const addToCart = (product: any) => {
    // Mock add to cart functionality
    console.log('Added to cart:', product.name);
    // In a real app, this would integrate with cart state/API
  };

  // Advanced features
  const toggleCompare = (productId: string) => {
    setCompareProducts(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      } else if (prev.length < 3) {
        return [...prev, productId];
      }
      return prev;
    });
  };

  const togglePriceAlert = (productId: string) => {
    setPriceAlerts(prev => 
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const addToRecentlyViewed = (productId: string) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(id => id !== productId);
      return [productId, ...filtered].slice(0, 10);
    });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const loadMoreProducts = async () => {
    setLoadingMore(true);
    // Simulate loading delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    setCurrentPage(prev => prev + 1);
    setLoadingMore(false);
  };

  // Brand and color extraction
  const getAllBrands = () => {
    const brands = [...new Set(products.map(p => p.brand))];
    return brands.sort();
  };

  const getAllColors = () => {
    const colors = [...new Set(products.flatMap(p => p.colors || []))];
    return colors.sort();
  };

  const getAllSizes = () => {
    const sizes = [...new Set(products.flatMap(p => p.sizes || []))];
    return sizes.sort();
  };

  const getFilteredProducts = () => {
    let filtered = products;

    // Category filtering
    if (selectedSubcategory) {
      filtered = filtered.filter(product => product.categoryId === selectedSubcategory);
    } else if (selectedCategory) {
      const category = categories.find(cat => cat.id === selectedCategory);
      if (category) {
        const subcategoryIds = category.subcategories.map(sub => sub.id);
        filtered = filtered.filter(product => subcategoryIds.includes(product.categoryId));
      }
    }

    // Search filtering
    if (searchTerm) {
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Price range filtering
    filtered = filtered.filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    // Brand filtering
    if (selectedBrands.length > 0) {
      filtered = filtered.filter(product => selectedBrands.includes(product.brand));
    }

    // Color filtering
    if (selectedColors.length > 0) {
      filtered = filtered.filter(product => 
        product.colors?.some(color => selectedColors.includes(color))
      );
    }

    // Size filtering
    if (selectedSizes.length > 0) {
      filtered = filtered.filter(product => 
        product.sizes?.some(size => selectedSizes.includes(size))
      );
    }

    // Rating filtering
    if (ratingFilter > 0) {
      filtered = filtered.filter(product => product.rating >= ratingFilter);
    }

    // Stock filtering
    if (showInStockOnly) {
      filtered = filtered.filter(product => product.inStock);
    }

    // Sale filtering
    if (showOnSaleOnly) {
      filtered = filtered.filter(product => product.isOnSale);
    }

    // Sort products
    switch (sortBy) {
      case 'price-low':
        return filtered.sort((a, b) => a.price - b.price);
      case 'price-high':
        return filtered.sort((a, b) => b.price - a.price);
      case 'rating':
        return filtered.sort((a, b) => b.rating - a.rating);
      case 'newest':
        return filtered.sort((a, b) => b.trending ? 1 : -1);
      case 'popular':
        return filtered.sort((a, b) => b.viewCount - a.viewCount);
      case 'discount':
        return filtered.sort((a, b) => {
          const discountA = ((a.originalPrice - a.price) / a.originalPrice) * 100;
          const discountB = ((b.originalPrice - b.price) / b.originalPrice) * 100;
          return discountB - discountA;
        });
      default:
        return filtered;
    }
  };

  // Paginated products for infinite scroll
  const getPaginatedProducts = () => {
    const filtered = getFilteredProducts();
    const startIndex = 0;
    const endIndex = currentPage * productsPerPage;
    return filtered.slice(startIndex, endIndex);
  };

  // AI-powered recommendations
  const getRecommendedProducts = (baseProduct: any) => {
    return products
      .filter(p => p.id !== baseProduct.id)
      .filter(p => p.categoryId === baseProduct.categoryId || p.brand === baseProduct.brand)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 4);
  };

  const CategoryTree = () => (
    <div className="space-y-1">
      <div className="p-4 border-b bg-gradient-to-r from-primary/5 to-primary/10 rounded-t-lg">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Layers className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-lg text-primary">All Categories</h3>
            <p className="text-sm text-muted-foreground">Browse our product categories</p>
          </div>
        </div>
      </div>
      
      {categories.map(category => (
        <div key={category.id} className="space-y-1">
          <div 
            className={`flex items-center p-2 mx-2 rounded-lg cursor-pointer transition-colors hover:bg-muted ${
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
            <category.icon className="h-4 w-4 mr-2" />
            <span className="flex-1 text-sm font-medium">{category.name}</span>
            <Badge variant="secondary" className="text-xs">
              {category.productCount.toLocaleString()}
            </Badge>
          </div>
          
          {expandedCategories.includes(category.id) && (
            <div className="ml-8 space-y-1">
              {category.subcategories.map(subcategory => (
                <div
                  key={subcategory.id}
                  className={`flex items-center p-2 rounded cursor-pointer transition-colors hover:bg-muted ${
                    selectedSubcategory === subcategory.id ? 'bg-primary/10 text-primary' : ''
                  }`}
                  onClick={() => selectCategory(category.id, subcategory.id)}
                >
                  <span className="flex-1 text-sm">{subcategory.name}</span>
                  <div className="flex items-center gap-2">
                    {subcategory.trending && (
                      <Badge variant="destructive" className="text-xs">Trending</Badge>
                    )}
                    <Badge variant="outline" className="text-xs">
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

  // Product Card with iPad Air 11" Gaming Headset Pro RGB Style
  const ProductCard = ({ product }: { product: any }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [showImageHover, setShowImageHover] = useState(false);
    
    const discountPercentage = product.originalPrice 
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

    const timeUntilSaleEnd = product.saleEndTime 
      ? new Date(product.saleEndTime).getTime() - Date.now()
      : null;

    const formatTimeLeft = (time: number) => {
      const days = Math.floor(time / (1000 * 60 * 60 * 24));
      const hours = Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
      
      if (days > 0) return `${days}d ${hours}h`;
      if (hours > 0) return `${hours}h ${minutes}m`;
      return `${minutes}m`;
    };

    const renderStars = (rating: number) => {
      return (
        <div className="flex text-yellow-400 text-xs">
          {[...Array(5)].map((_, i) => (
            <i key={i} className={`fas fa-star ${i < Math.floor(rating) ? '' : 'opacity-30'}`} style={{ fontSize: '10px' }}></i>
          ))}
        </div>
      );
    };

    // Special Sony WH-1000XM5 styling with hover effects
    if (product.name === "Sony WH-1000XM5") {
      return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 relative overflow-hidden group transform hover:-translate-y-1">
          {/* Product Image */}
          <div className="relative overflow-hidden">
            <img 
              src={product.image || `https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop&crop=center`}
              alt={product.name} 
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              onLoad={() => addToRecentlyViewed(product.id)}
            />
            
            {/* Price Alert Bell - Top left - Show on hover */}
            <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
              <Button
                size="sm"
                variant="outline"
                className="w-8 h-8 p-0 bg-white/95 backdrop-blur-sm shadow-lg hover:bg-white"
                onClick={() => togglePriceAlert(product.id)}
              >
                <Bell className={`h-4 w-4 ${priceAlerts.includes(product.id) ? 'text-blue-500' : 'text-gray-600'}`} />
              </Button>
            </div>
            
            {/* Action Buttons - Top right vertical stack - Show on hover */}
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
              <div className="flex flex-col gap-1">
                {/* 1. Compare */}
                <Button
                  size="sm"
                  variant="outline"
                  className="w-8 h-8 p-0 bg-white/95 backdrop-blur-sm shadow-lg hover:bg-white"
                  onClick={() => toggleCompare(product.id)}
                  disabled={compareProducts.length >= 3 && !compareProducts.includes(product.id)}
                >
                  <Scale className={`h-4 w-4 ${compareProducts.includes(product.id) ? 'text-blue-500' : 'text-gray-600'}`} />
                </Button>
                
                {/* 2. Favourites */}
                <Button
                  size="sm"
                  variant="outline"
                  className="w-8 h-8 p-0 bg-white/95 backdrop-blur-sm shadow-lg hover:bg-white"
                  onClick={() => toggleFavorite(product.id)}
                >
                  <Heart className={`h-4 w-4 ${favorites.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                </Button>
                
                {/* 3. Quick View */}
                <Button
                  size="sm"
                  variant="outline"
                  className="w-8 h-8 p-0 bg-white/95 backdrop-blur-sm shadow-lg hover:bg-white"
                  onClick={() => setQuickViewProduct(product)}
                >
                  <Eye className="h-4 w-4 text-gray-600" />
                </Button>
                
                {/* 4. Wishlist */}
                <Button
                  size="sm"
                  variant="outline"
                  className="w-8 h-8 p-0 bg-white/95 backdrop-blur-sm shadow-lg hover:bg-white"
                  onClick={() => toggleWishlist(product.id)}
                >
                  <Star className={`h-4 w-4 ${wishlistProducts.includes(product.id) ? 'fill-yellow-500 text-yellow-500' : 'text-gray-600'}`} />
                </Button>
              </div>
            </div>
          </div>
          
          {/* Product Details */}
          <div className="p-4">
            {/* Product Name */}
            <h3 className="font-semibold text-sm mb-2 text-gray-900 dark:text-white line-clamp-2">
              {product.name}
            </h3>
            
            {/* Rating */}
            <div className="flex items-center space-x-1 mb-3">
              {renderStars(product.rating)}
              <span className="text-xs text-gray-500 ml-1">({product.reviews})</span>
            </div>
            
            {/* Pricing */}
            <div className="mb-4">
              <div className="flex items-center space-x-2">
                <span className="text-lg font-bold" style={{ color: 'var(--primary-color)' }}>${product.price}</span>
                {product.originalPrice > product.price && (
                  <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
                )}
              </div>
            </div>
            
            {/* Add to Cart Button */}
            <button 
              className="w-full mt-2 py-1.5 rounded text-sm font-semibold transition-colors text-white hover-color-bg"
              style={{ backgroundColor: 'var(--primary-color)' }}
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        </div>
      );
    }

    // Special iPad Air 11" styling
    if (product.name === "iPad Air 11\"") {
      return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 relative overflow-hidden group transform hover:-translate-y-1">
          {/* Discount Badge */}
          {discountPercentage > 0 && (
            <div className="absolute top-3 left-3 z-10">
              <span className="bg-red-500 text-white text-sm font-bold px-2 py-1 rounded">
                -{discountPercentage}%
              </span>
            </div>
          )}
          
          {/* Product Image */}
          <div className="relative overflow-hidden">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
              onLoad={() => addToRecentlyViewed(product.id)}
            />
            
            {/* All Icons in Vertical Stack */}
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity z-10">
              <div className="flex flex-col gap-1">
                <button 
                  className="bg-white dark:bg-gray-800 p-1.5 rounded-full shadow-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors" 
                  title="Add to Wishlist"
                  onClick={() => toggleFavorite(product.id)}
                >
                  <Heart className={`w-3.5 h-3.5 ${favorites.includes(product.id) ? 'fill-red-500 text-red-500' : ''}`} style={{ color: favorites.includes(product.id) ? '#ef4444' : 'var(--primary-color)' }} />
                </button>
                <button 
                  className="bg-white dark:bg-gray-800 p-1.5 rounded-full shadow-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors" 
                  title="Quick View"
                  onClick={() => setQuickViewProduct(product)}
                >
                  <Eye className="w-3.5 h-3.5" style={{ color: 'var(--primary-color)' }} />
                </button>
                <button 
                  className="bg-white dark:bg-gray-800 p-1.5 rounded-full shadow-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors" 
                  title="Compare"
                  onClick={() => toggleCompare(product.id)}
                >
                  <Scale className={`w-3.5 h-3.5 ${compareProducts.includes(product.id) ? 'text-blue-500' : ''}`} style={{ color: compareProducts.includes(product.id) ? '#3b82f6' : 'var(--primary-color)' }} />
                </button>
              </div>
            </div>
          </div>
          
          {/* Product Details */}
          <div className="p-4">
            {/* Product Name */}
            <h3 className="font-semibold text-sm mb-2 text-gray-900 dark:text-white line-clamp-2">
              {product.name}
            </h3>
            
            {/* Rating */}
            <div className="flex items-center space-x-1 mb-3">
              {renderStars(product.rating)}
              <span className="text-xs text-gray-500 ml-1">({product.reviews})</span>
            </div>
            
            {/* Pricing */}
            <div className="mb-4">
              <div className="flex items-center space-x-2">
                <span className="text-lg font-bold" style={{ color: 'var(--primary-color)' }}>${product.price}</span>
                {product.originalPrice > product.price && (
                  <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
                )}
              </div>
            </div>
            
            {/* Add to Cart Button */}
            <button 
              className="w-full mt-2 py-1.5 rounded text-sm font-semibold transition-colors text-white hover-color-bg" 
              style={{ backgroundColor: 'var(--primary-color)' }}
            >
              Add to Cart
            </button>
          </div>
        </div>
      );
    }

    // Default card styling for all other products
    return (
      <Card className="group hover:shadow-lg transition-all duration-300 relative">
        <CardContent className="p-2">
          {/* Enhanced Image Section */}
          <div 
            className="relative mb-2"
            onMouseEnter={() => setShowImageHover(true)}
            onMouseLeave={() => setShowImageHover(false)}
          >
            <img
              src={product.images?.[currentImageIndex] || product.image}
              alt={product.name}
              className="w-full h-36 object-cover rounded-lg transition-transform group-hover:scale-105"
              onLoad={() => addToRecentlyViewed(product.id)}
            />
            
            {/* Image Navigation Dots */}
            {product.images && product.images.length > 1 && showImageHover && (
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
                {product.images.map((_: any, index: number) => (
                  <button
                    key={index}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                    }`}
                    onClick={() => setCurrentImageIndex(index)}
                  />
                ))}
              </div>
            )}

            {/* Action Buttons for other products (not Sony) */}
            <div className="absolute top-2 right-2 flex flex-col gap-1">
              <Button
                size="sm"
                variant="outline"
                className="w-8 h-8 p-0 bg-white/90"
                onClick={() => toggleFavorite(product.id)}
              >
                <Heart className={`h-4 w-4 ${favorites.includes(product.id) ? 'fill-red-500 text-red-500' : ''}`} />
              </Button>
              
              <Button
                size="sm"
                variant="outline"
                className="w-8 h-8 p-0 bg-white/90"
                onClick={() => setQuickViewProduct(product)}
              >
                <Eye className="h-4 w-4" />
              </Button>
              
              <Button
                size="sm"
                variant="outline"
                className="w-8 h-8 p-0 bg-white/90"
                onClick={() => toggleCompare(product.id)}
                disabled={compareProducts.length >= 3 && !compareProducts.includes(product.id)}
              >
                <Scale className={`h-4 w-4 ${compareProducts.includes(product.id) ? 'text-blue-500' : ''}`} />
              </Button>
            </div>

            {/* Badges - Hide all badges for Sony WH-1000XM5 */}
            {product.name !== "Sony WH-1000XM5" && (
              <div className="absolute top-2 left-2 flex flex-col gap-1">
                {product.trending && (
                  <Badge className="bg-red-500 text-white">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    Trending
                  </Badge>
                )}
                
                {product.isPopularInArea && (
                  <Badge className="bg-green-500 text-white">
                    <MapPin className="h-3 w-3 mr-1" />
                    Popular Here
                  </Badge>
                )}
                
                {discountPercentage > 0 && (
                  <Badge className="bg-orange-500 text-white">
                    -{discountPercentage}%
                  </Badge>
                )}
                
                {product.stockLevel <= 5 && product.inStock && (
                  <Badge className="bg-yellow-500 text-white">
                    <AlertTriangle className="h-3 w-3 mr-1" />
                    Only {product.stockLevel} left!
                  </Badge>
                )}
              </div>
            )}

            {/* Sale Countdown - Hide for Sony WH-1000XM5 */}
            {product.name !== "Sony WH-1000XM5" && timeUntilSaleEnd && timeUntilSaleEnd > 0 && (
              <div className="absolute bottom-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs flex items-center">
                <Timer className="h-3 w-3 mr-1" />
                {formatTimeLeft(timeUntilSaleEnd)}
              </div>
            )}
          </div>
          
          {/* Product Info */}
          <div className="space-y-1">
            <div className="flex items-start justify-between">
              <h3 className="font-medium text-sm line-clamp-2 flex-1">{product.name}</h3>
              {/* Bell icon moved to top-left for Sony WH-1000XM5, keep here for other products */}
              {product.name !== "Sony WH-1000XM5" && (
                <Button
                  size="sm"
                  variant="ghost"
                  className="w-6 h-6 p-0 ml-2"
                  onClick={() => togglePriceAlert(product.id)}
                >
                  <Bell className={`h-3 w-3 ${priceAlerts.includes(product.id) ? 'text-blue-500' : 'text-gray-400'}`} />
                </Button>
              )}
            </div>
            
            {/* Rating & Price */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3 w-3 ${
                        i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">
                  {product.rating}
                </span>
              </div>
              <span className="text-xs text-muted-foreground">by {product.brand}</span>
            </div>
            
            {/* Price */}
            <div className="flex items-center gap-2">
              <span className="font-bold text-base">${product.price.toLocaleString()}</span>
              {product.originalPrice > product.price && (
                <span className="text-sm text-muted-foreground line-through">
                  ${product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
            
            {/* Actions */}
            <div className="pt-2">
              <Button size="sm" className="w-full h-8 text-xs" style={{backgroundColor: 'var(--primary-color)', color: 'white'}}>
                <ShoppingCart className="h-3 w-3 mr-1" />
                Add to Cart
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  // Advanced Filter Components
  const AdvancedFilters = () => {
    const activeFiltersCount = [
      priceRange[0] > 0 || priceRange[1] < 5000,
      selectedBrands.length > 0,
      selectedColors.length > 0,
      selectedSizes.length > 0,
      ratingFilter > 0,
      showInStockOnly,
      showOnSaleOnly
    ].filter(Boolean).length;

    return (
      <Card className="mb-4">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Filters & Search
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
                    setSelectedColors([]);
                    setSelectedSizes([]);
                    setRatingFilter(0);
                    setShowInStockOnly(false);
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
          <div className="flex flex-wrap gap-2 mb-4">
            <Button
              variant={showInStockOnly ? "default" : "outline"}
              size="sm"
              onClick={() => setShowInStockOnly(!showInStockOnly)}
            >
              In Stock Only
            </Button>
            
            <Button
              variant={showOnSaleOnly ? "default" : "outline"}
              size="sm"
              onClick={() => setShowOnSaleOnly(!showOnSaleOnly)}
            >
              On Sale
            </Button>
            
            <Button
              variant={ratingFilter >= 4 ? "default" : "outline"}
              size="sm"
              onClick={() => setRatingFilter(ratingFilter >= 4 ? 0 : 4)}
            >
              <Star className="h-3 w-3 mr-1" />
              4+ Stars
            </Button>
          </div>
        
        {showAdvancedFilters && (
          <div className="space-y-4">
            {/* Price Range */}
            <div>
              <label className="text-sm font-medium mb-2 block">
                Price Range: ${priceRange[0]} - ${priceRange[1]}
              </label>
              <Slider
                value={priceRange}
                onValueChange={setPriceRange}
                max={5000}
                min={0}
                step={50}
                className="mb-2"
              />
            </div>
            
            {/* Brand Filter */}
            <div>
              <label className="text-sm font-medium mb-2 block">Brands</label>
              <div className="grid grid-cols-2 gap-2">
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
                    <label htmlFor={brand} className="text-sm">{brand}</label>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Rating Filter */}
            <div>
              <label className="text-sm font-medium mb-2 block">Minimum Rating</label>
              <div className="flex gap-2">
                {[0, 3, 4, 4.5].map(rating => (
                  <Button
                    key={rating}
                    variant={ratingFilter === rating ? "default" : "outline"}
                    size="sm"
                    onClick={() => setRatingFilter(rating)}
                  >
                    {rating === 0 ? 'Any' : (
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-current" />
                        {rating}+
                      </div>
                    )}
                  </Button>
                ))}
              </div>
            </div>
            
            {/* Stock and Sale Filters */}
            <div className="flex gap-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="inStock"
                  checked={showInStockOnly}
                  onCheckedChange={setShowInStockOnly}
                />
                <label htmlFor="inStock" className="text-sm">In Stock Only</label>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="onSale"
                  checked={showOnSaleOnly}
                  onCheckedChange={setShowOnSaleOnly}
                />
                <label htmlFor="onSale" className="text-sm">On Sale Only</label>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
    );
  };

  // Quick View Modal
  const QuickViewModal = () => {
    if (!quickViewProduct) return null;
    
    return (
      <Dialog open={!!quickViewProduct} onOpenChange={() => setQuickViewProduct(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{quickViewProduct.name}</DialogTitle>
          </DialogHeader>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <img
                src={quickViewProduct.image}
                alt={quickViewProduct.name}
                className="w-full h-96 object-cover rounded-lg"
              />
              
              {quickViewProduct.images && quickViewProduct.images.length > 1 && (
                <div className="flex gap-2 mt-4">
                  {quickViewProduct.images.map((img: string, index: number) => (
                    <img
                      key={index}
                      src={img}
                      alt=""
                      className="w-16 h-16 object-cover rounded cursor-pointer border hover:border-yellow-500"
                    />
                  ))}
                </div>
              )}
            </div>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">by {quickViewProduct.brand}</p>
                <h2 className="text-2xl font-bold">{quickViewProduct.name}</h2>
              </div>
              
              <div className="flex items-center gap-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.floor(quickViewProduct.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {quickViewProduct.rating} ({quickViewProduct.reviews.toLocaleString()} reviews)
                </span>
              </div>
              
              <div className="flex items-center gap-3">
                <span className="text-3xl font-bold">${quickViewProduct.price}</span>
                {quickViewProduct.originalPrice > quickViewProduct.price && (
                  <span className="text-lg text-muted-foreground line-through">
                    ${quickViewProduct.originalPrice}
                  </span>
                )}
              </div>
              
              <p className="text-muted-foreground">{quickViewProduct.description}</p>
              
              {quickViewProduct.features && (
                <div>
                  <h4 className="font-medium mb-2">Features:</h4>
                  <div className="flex flex-wrap gap-2">
                    {quickViewProduct.features.map((feature: string, index: number) => (
                      <Badge key={index} variant="secondary">{feature}</Badge>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="flex gap-2">
                <Button className="flex-1">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Add to Cart
                </Button>
                <Button variant="outline" onClick={() => toggleFavorite(quickViewProduct.id)}>
                  <Heart className={`h-4 w-4 ${favorites.includes(quickViewProduct.id) ? 'fill-red-500 text-red-500' : ''}`} />
                </Button>
                <Button variant="outline" onClick={() => toggleCompare(quickViewProduct.id)}>
                  <Scale className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
          
          {/* Recommendations */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4">You might also like</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {getRecommendedProducts(quickViewProduct).map(product => (
                <Card key={product.id} className="cursor-pointer hover:shadow-md">
                  <CardContent className="p-3">
                    <img src={product.image} alt={product.name} className="w-full h-32 object-cover rounded mb-2" />
                    <h4 className="text-sm font-medium mb-1 line-clamp-2">{product.name}</h4>
                    <p className="text-sm font-bold">${product.price}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  };

  // Recently Viewed Section
  const RecentlyViewedSection = () => {
    if (recentlyViewed.length === 0) return null;
    
    const recentProducts = recentlyViewed.map(id => products.find(p => p.id === id)).filter(Boolean);
    
    return (
      <div className="mt-12 mb-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Recently Viewed
        </h3>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {recentProducts.slice(0, 6).map(product => (
            <Card key={product.id} className="flex-shrink-0 w-48 cursor-pointer hover:shadow-md">
              <CardContent className="p-3">
                <img src={product.image} alt={product.name} className="w-full h-32 object-cover rounded mb-2" />
                <h4 className="text-sm font-medium mb-1 line-clamp-2">{product.name}</h4>
                <p className="text-sm font-bold">${product.price}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  };

  return (
    <MainEcommerceLayout>
      <div className="w-full px-4 py-5">
        <div className="flex flex-col lg:flex-row gap-6 max-w-[1500px] mx-auto">
          {/* Left Sidebar - Categories and Filters */}
          <div className={`w-full lg:w-80 flex-shrink-0 ${stickyCategories ? 'lg:sticky lg:top-6' : ''}`}>
            {/* Categories */}
            <Card className="mb-3">
              <CardContent className="p-3">
                {/* Compare Products Badge */}
                {compareProducts.length > 0 && (
                  <div className="mb-3">
                    <Badge className="bg-primary text-primary-foreground">
                      Compare ({compareProducts.length})
                    </Badge>
                  </div>
                )}
                <CategoryTree />
              </CardContent>
            </Card>

            {/* Advanced Filters */}
            <AdvancedFilters />
          </div>

          {/* Right Content - Products */}
          <div className="flex-1">
            {/* Controls */}
            <div className="mb-5">
              <div className="flex items-center gap-3 flex-wrap">
                {/* Enhanced Sort Options */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="newest">Newest</option>
                  <option value="popular">Most Popular</option>
                  <option value="discount">Best Deals</option>
                </select>

                {/* View Mode Toggle */}
                <div className="flex items-center gap-1">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>

                {/* Share Options */}
                <Button variant="outline" size="sm">
                  <Share2 className="h-4 w-4 mr-1" />
                  Share
                </Button>
              </div>
              
              {/* Results Info */}
              <div className="flex items-center justify-between flex-wrap gap-2 mt-3">
                <div className="text-sm text-muted-foreground">
                  {getPaginatedProducts().length} of {getFilteredProducts().length} products
                  {userLocation && (
                    <span className="ml-2" style={{color: 'var(--primary-color)'}}>
                      • Showing results for {userLocation}
                    </span>
                  )}
                </div>
                
                <div className="flex items-center gap-2">
                  {compareProducts.length > 0 && (
                    <Button variant="outline" size="sm">
                      <Scale className="h-4 w-4 mr-1" />
                      Compare ({compareProducts.length})
                    </Button>
                  )}
                  
                  {priceAlerts.length > 0 && (
                    <Button variant="outline" size="sm">
                      <Bell className="h-4 w-4 mr-1" />
                      Price Alerts ({priceAlerts.length})
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Products Grid/List */}
            <div className={viewMode === 'grid' 
              ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3' 
              : 'space-y-3'
            }>
              {getPaginatedProducts().map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Load More / Infinite Scroll */}
            {getPaginatedProducts().length < getFilteredProducts().length && (
              <div className="flex justify-center mt-6">
                <Button 
                  onClick={loadMoreProducts}
                  disabled={loadingMore}
                  size="lg"
                >
                  {loadingMore ? (
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Eye className="h-4 w-4 mr-2" />
                  )}
                  {loadingMore ? 'Loading...' : 'Load More Products'}
                </Button>
              </div>
            )}

            {/* No products message */}
            {getFilteredProducts().length === 0 && (
              <div className="text-center py-10">
                <Search className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
                <p className="text-lg font-medium mb-2">No products found</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Try adjusting your filters or browse different categories
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-2">
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setSearchTerm('');
                      setPriceRange([0, 5000]);
                      setSelectedBrands([]);
                      setSelectedColors([]);
                      setSelectedSizes([]);
                      setRatingFilter(0);
                      setShowInStockOnly(false);
                      setShowOnSaleOnly(false);
                    }}
                  >
                    Clear All Filters
                  </Button>
                  <Button>
                    Browse Categories
                  </Button>
                </div>
              </div>
            )}

            {/* Recently Viewed */}
            <RecentlyViewedSection />
          </div>
        </div>

        {/* Back to Top Button */}
        {showBackToTop && (
          <Button
            className="fixed bottom-6 right-6 z-50 rounded-full shadow-lg"
            size="lg"
            onClick={scrollToTop}
          >
            <ArrowUp className="h-4 w-4" />
          </Button>
        )}

        {/* Quick View Modal */}
        <QuickViewModal />
      </div>
    </MainEcommerceLayout>
  );
}

export default CategoriesPage;