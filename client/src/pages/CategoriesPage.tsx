import { useState, useEffect, useMemo } from 'react';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';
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
  Map, RotateCcw, Package, Tag, BarChart3
} from 'lucide-react';

export default function CategoriesPage() {
  // State management
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('');
  const [expandedCategories, setExpandedCategories] = useState<string[]>(['electronics']);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('relevance');
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(12);
  const [isLoading, setIsLoading] = useState(false);
  
  // Filter states
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [ratingFilter, setRatingFilter] = useState(0);
  const [showInStockOnly, setShowInStockOnly] = useState(false);
  const [showOnSaleOnly, setShowOnSaleOnly] = useState(false);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [allExpanded, setAllExpanded] = useState(false);
  
  // Interactive states
  const [wishlistProducts, setWishlistProducts] = useState<string[]>([]);
  const [compareProducts, setCompareProducts] = useState<string[]>([]);
  const [notificationProducts, setNotificationProducts] = useState<string[]>([]);
  const [actualWishlistProducts, setActualWishlistProducts] = useState<string[]>([]);
  const [quickViewClicked, setQuickViewClicked] = useState<string | null>(null);

  // Icon mappings for breadcrumb
  const categoryIcons: { [key: string]: any } = {
    'electronics': Zap,
    'fashion': Shirt,
    'home': Home,
    'sports': Dumbbell,
    'automotive': Car,
    'all': Home
  };

  const subcategoryIcons: { [key: string]: any } = {
    'laptops': Laptop,
    'smartphones': Smartphone,
    'headphones': Headphones,
    'cameras': Camera,
    'mens': Shirt,
    'womens': Shirt,
    'shoes': Layers,
    'furniture': Home,
    'kitchen': Utensils
  };

  // Mock categories data
  const categories = [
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

  // Mock products data with realistic e-commerce data
  const products = [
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
    setSelectedCategory(categoryId);
    setSelectedSubcategory(subcategoryId || '');
    setCurrentPage(1);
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
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = products.filter(product => {
      // Category filter
      if (selectedCategory !== 'all') {
        if (selectedSubcategory) {
          if (product.categoryId !== selectedSubcategory) return false;
        } else {
          const category = categories.find(cat => cat.id === selectedCategory);
          const validSubcategories = category?.subcategories.map(sub => sub.id) || [];
          if (!validSubcategories.includes(product.categoryId)) return false;
        }
      }
      
      // Price filter
      if (product.price < priceRange[0] || product.price > priceRange[1]) return false;
      
      // Brand filter
      if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) return false;
      
      // Rating filter
      if (ratingFilter > 0 && product.rating < ratingFilter) return false;
      
      // Stock filter
      if (showInStockOnly && !product.inStock) return false;
      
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
  }, [selectedCategory, selectedSubcategory, priceRange, selectedBrands, ratingFilter, showInStockOnly, showOnSaleOnly, sortBy]);

  const getCurrentPageProducts = () => {
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    return filteredProducts.slice(startIndex, endIndex);
  };

  // Calculate active filters count
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (priceRange[0] > 0 || priceRange[1] < 5000) count++;
    if (selectedBrands.length > 0) count++;
    if (ratingFilter > 0) count++;
    if (showInStockOnly) count++;
    if (showOnSaleOnly) count++;
    return count;
  }, [priceRange, selectedBrands, ratingFilter, showInStockOnly, showOnSaleOnly]);

  // Category Tree Component
  const CategoryTree = () => (
    <div className="space-y-1">
      <div className="p-4 border-b bg-gradient-to-r from-primary/5 to-primary/10 rounded-t-lg">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Layers className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg text-primary">All Categories</h3>
              <p className="text-sm text-muted-foreground">Browse our product categories</p>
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
                  className={`flex items-center p-2 rounded cursor-pointer transition-colors hover:bg-muted ${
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
        <div className="flex text-yellow-400 text-xs">
          {[...Array(5)].map((_, i) => (
            <i key={i} className={`fas fa-star ${i < Math.floor(rating) ? '' : 'opacity-30'}`}></i>
          ))}
        </div>
      );
    };

    // Enhanced card structure with consistent heights and improved hover effects
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-2xl transition-all duration-300 relative overflow-hidden group transform hover:-translate-y-2 hover:scale-105 flex flex-col h-full">
        {/* Discount Badge - perfectly positioned */}
        {discountPercentage > 0 && (
          <div className="absolute top-4 left-4 z-20">
            <span className="bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded shadow-lg">
              -{discountPercentage}%
            </span>
          </div>
        )}
        
        {/* Product Image */}
        <div className="relative overflow-hidden p-3 flex-shrink-0">
          <div className="relative overflow-hidden rounded-lg">
            <img 
              src={product.images?.[0] || product.image} 
              alt={product.name} 
              className="w-full h-48 object-cover border-2 border-gray-200 dark:border-gray-600 group-hover:scale-110 transition-transform duration-500" 
            />
          </div>
          
          {/* Action Icons - Enhanced for Mobile Touch */}
          <div className="absolute top-4 bottom-4 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 flex flex-col justify-between">
            <div className="flex flex-col justify-between h-full">
              {/* Compare */}
              <button 
                className="p-2 sm:p-3 md:p-2 rounded-full hover:scale-110 transition-all duration-200 touch-manipulation min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] md:min-w-[36px] md:min-h-[36px] flex items-center justify-center" 
                title="Compare"
                onClick={() => toggleCompare(product.id)}
              >
                <Scale className={`w-4 h-4 sm:w-5 sm:h-5 md:w-4 md:h-4 ${compareProducts.includes(product.id) ? 'fill-current drop-shadow-lg' : 'drop-shadow-md'}`}
                       style={{color: 'var(--primary-color)'}} />
              </button>
              
              {/* Favourite */}
              <button 
                className="p-2 sm:p-3 md:p-2 rounded-full hover:scale-110 transition-all duration-200 touch-manipulation min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] md:min-w-[36px] md:min-h-[36px] flex items-center justify-center" 
                title="Add to Favourites"
                onClick={() => toggleWishlist(product.id)}
              >
                <Heart className={`w-4 h-4 sm:w-5 sm:h-5 md:w-4 md:h-4 ${wishlistProducts.includes(product.id) ? 'fill-current drop-shadow-lg' : 'drop-shadow-md'}`}
                       style={{color: 'var(--primary-color)'}} />
              </button>
              
              {/* Notification */}
              <button 
                className="p-2 sm:p-3 md:p-2 rounded-full hover:scale-110 transition-all duration-200 touch-manipulation min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] md:min-w-[36px] md:min-h-[36px] flex items-center justify-center" 
                title={notificationProducts.includes(product.id) ? "Remove Price Alert" : "Set Price Alert"}
                onClick={() => {
                  toggleNotification(product.id);
                  const isAdding = !notificationProducts.includes(product.id);
                  console.log(`Price alert ${isAdding ? 'set' : 'removed'} for:`, product.name);
                }}
              >
                <Bell className={`w-4 h-4 sm:w-5 sm:h-5 md:w-4 md:h-4 ${notificationProducts.includes(product.id) ? 'fill-current drop-shadow-lg' : 'drop-shadow-md'}`}
                       style={{color: 'var(--primary-color)'}} />
              </button>
              
              {/* Quick View */}
              <button 
                className="p-2 sm:p-3 md:p-2 rounded-full hover:scale-110 transition-all duration-200 touch-manipulation min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] md:min-w-[36px] md:min-h-[36px] flex items-center justify-center" 
                title="Quick View"
                onClick={() => {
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
                onClick={() => {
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
        </div>
        
        {/* Product Details */}
        <div className="p-2.5 flex flex-col flex-grow">
          {/* Product Name - Optimized Height */}
          <h3 className="font-semibold text-sm mb-1 text-gray-900 dark:text-white line-clamp-2 min-h-[2.25rem] flex items-start">
            {product.name}
          </h3>
          
          {/* Rating */}
          <div className="flex items-center space-x-1 mb-1.5">
            {renderStars(product.rating)}
            <span className="text-xs text-gray-500 ml-1">({product.reviewCount})</span>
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

  // Filter Panel Component
  const FilterPanel = () => {

    return (
      <Card className="mb-4">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-4">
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
                  onValueChange={(value) => setPriceRange(value as [number, number])}
                  max={5000}
                  min={0}
                  step={50}
                  className="mb-2"
                />
              </div>
              
              {/* Brand Filter */}
              <div>
                <label className="text-sm font-medium mb-2 block">Brands</label>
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
                      <label htmlFor={brand} className="text-sm">{brand}</label>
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
      <div className="max-w-[1500px] mx-auto p-4">
        <div className="grid lg:grid-cols-[300px_1fr] gap-6">
          {/* Left Sidebar */}
          <div className="space-y-4">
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
          <div className="space-y-4">
            {/* Enhanced Breadcrumb Navigation */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-lg p-4 shadow-sm border">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white flex items-center gap-2">
                  <Map className="h-5 w-5" style={{ color: 'var(--primary-color)' }} />
                  Navigation Path
                </h2>
                <div className="flex items-center gap-2">
                  {(selectedCategory !== 'all' || selectedSubcategory) && (
                    <button
                      onClick={() => {
                        selectCategory('all');
                        setSelectedSubcategory(null);
                      }}
                      className="text-xs px-3 py-1 rounded-full bg-white dark:bg-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-500 transition-colors flex items-center gap-1"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Reset
                    </button>
                  )}
                </div>
              </div>

              {/* Breadcrumb Trail */}
              <nav className="flex items-center space-x-1 text-sm">
                {/* Home Icon */}
                <button
                  onClick={() => {
                    selectCategory('all');
                    setSelectedSubcategory(null);
                  }}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white dark:hover:bg-gray-600 transition-all duration-200 group"
                  title="All Categories"
                >
                  <Home className="h-4 w-4 text-gray-500 group-hover:text-primary" />
                  <span className={`font-medium transition-colors ${selectedCategory === 'all' ? 'text-white px-3 py-1 rounded-full' : 'text-gray-700 dark:text-gray-300 group-hover:text-primary'}`}
                        style={selectedCategory === 'all' ? { backgroundColor: 'var(--primary-color)' } : {}}>
                    All Categories
                  </span>
                </button>

                {/* Category Level */}
                {selectedCategory !== 'all' && (
                  <>
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                    <button
                      onClick={() => setSelectedSubcategory(null)}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white dark:hover:bg-gray-600 transition-all duration-200 group"
                    >
                      {(() => {
                        const category = categories.find(cat => cat.id === selectedCategory);
                        const IconComponent = categoryIcons[selectedCategory] || Package;
                        return <IconComponent className="h-4 w-4 text-gray-500 group-hover:text-primary" />;
                      })()}
                      <span className={`font-medium transition-colors ${!selectedSubcategory ? 'text-white px-3 py-1 rounded-full' : 'text-gray-700 dark:text-gray-300 group-hover:text-primary'}`}
                            style={!selectedSubcategory ? { backgroundColor: 'var(--primary-color)' } : {}}>
                        {categories.find(cat => cat.id === selectedCategory)?.name}
                      </span>
                      {!selectedSubcategory && (
                        <Badge variant="secondary" className="ml-1 text-xs">
                          {categories.find(cat => cat.id === selectedCategory)?.productCount || 0} items
                        </Badge>
                      )}
                    </button>
                  </>
                )}

                {/* Subcategory Level */}
                {selectedSubcategory && (
                  <>
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white dark:bg-gray-600 shadow-sm">
                      {(() => {
                        const category = categories.find(cat => cat.id === selectedCategory);
                        const subcategory = category?.subcategories.find(sub => sub.id === selectedSubcategory);
                        const IconComponent = subcategoryIcons[selectedSubcategory] || Tag;
                        return <IconComponent className="h-4 w-4" style={{ color: 'var(--primary-color)' }} />;
                      })()}
                      <span className="font-semibold text-white px-3 py-1 rounded-full"
                            style={{ backgroundColor: 'var(--primary-color)' }}>
                        {categories
                          .find(cat => cat.id === selectedCategory)
                          ?.subcategories.find(sub => sub.id === selectedSubcategory)?.name
                        }
                      </span>
                      <Badge variant="secondary" className="ml-1 text-xs">
                        {categories
                          .find(cat => cat.id === selectedCategory)
                          ?.subcategories.find(sub => sub.id === selectedSubcategory)?.productCount || 0
                        } items
                      </Badge>
                    </div>
                  </>
                )}
              </nav>

              {/* Category Quick Actions */}
              {selectedCategory !== 'all' && (
                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-200 dark:border-gray-600">
                  <span className="text-xs text-gray-500 dark:text-gray-400">Quick Actions:</span>
                  <button
                    onClick={() => {
                      // Add all category products to compare
                      console.log('Compare all in category');
                    }}
                    className="text-xs px-2 py-1 rounded bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors flex items-center gap-1"
                  >
                    <BarChart3 className="h-3 w-3" />
                    Compare All
                  </button>
                  <button
                    onClick={() => {
                      console.log('View category details');
                    }}
                    className="text-xs px-2 py-1 rounded bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 hover:bg-green-200 dark:hover:bg-green-800 transition-colors flex items-center gap-1"
                  >
                    <Eye className="h-3 w-3" />
                    Category Info
                  </button>
                  {categories.find(cat => cat.id === selectedCategory)?.subcategories?.length > 0 && !selectedSubcategory && (
                    <button
                      onClick={() => {
                        // Expand first subcategory
                        const firstSub = categories.find(cat => cat.id === selectedCategory)?.subcategories[0];
                        if (firstSub) setSelectedSubcategory(firstSub.id);
                      }}
                      className="text-xs px-2 py-1 rounded bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 hover:bg-purple-200 dark:hover:bg-purple-800 transition-colors flex items-center gap-1"
                    >
                      <ChevronDown className="h-3 w-3" />
                      Explore Subcategories
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Enhanced View and Sort Controls */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  {/* Enhanced View Toggle */}
                  <div className="flex items-center gap-1 p-1 bg-gray-100 dark:bg-gray-700 rounded-lg">
                    <Button
                      variant={viewMode === 'grid' ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setViewMode('grid')}
                      className={`px-4 py-2 ${viewMode === 'grid' ? 'shadow-sm' : ''}`}
                    >
                      <Grid3x3 className="h-4 w-4 mr-2" />
                      Grid
                    </Button>
                    <Button
                      variant={viewMode === 'list' ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setViewMode('list')}
                      className={`px-4 py-2 ${viewMode === 'list' ? 'shadow-sm' : ''}`}
                    >
                      <List className="h-4 w-4 mr-2" />
                      List
                    </Button>
                  </div>
                  
                  {/* Sort Selector */}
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

                  {/* Active Filters Indicator */}
                  {activeFiltersCount > 0 && (
                    <Badge 
                      variant="secondary" 
                      className="text-sm px-3 py-1 font-medium"
                      style={{ backgroundColor: 'var(--primary-color)', color: 'white' }}
                    >
                      {activeFiltersCount} filter{activeFiltersCount > 1 ? 's' : ''} active
                    </Badge>
                  )}
                </div>
                
                {/* Enhanced Products Count */}
                <div className="text-base font-semibold text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-700 px-4 py-2 rounded-lg">
                  Showing <span style={{ color: 'var(--primary-color)' }}>{getCurrentPageProducts().length}</span> of <span style={{ color: 'var(--primary-color)' }}>{filteredProducts.length}</span> products
                </div>
              </div>
            </div>
            
            {/* Products Display */}
            <div className={viewMode === 'grid' ? 
              "grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 sm:gap-4 md:gap-6" :
              "space-y-4"
            }>
              {getCurrentPageProducts().map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            
            {/* Load More Button */}
            {filteredProducts.length > currentPage * productsPerPage && (
              <div className="flex justify-center mt-8">
                <Button
                  onClick={() => setCurrentPage(prev => prev + 1)}
                  disabled={isLoading}
                  className="px-8 py-2"
                >
                  {isLoading ? 'Loading...' : 'Load More Products'}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}