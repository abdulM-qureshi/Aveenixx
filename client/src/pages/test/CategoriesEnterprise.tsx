import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Plus,
  Upload,
  Search,
  Grid3X3,
  List,
  TrendingUp,
  BarChart3,
  Settings,
  ExternalLink,
  Star,
  Eye,
  Filter,
  Download,
  Upload as UploadIcon,
  Smartphone,
  Laptop,
  Home,
  Car,
  ShirtIcon as Shirt,
  Gamepad2,
  Book,
  Heart,
  Baby,
  Wrench,
  ChevronRight,
  ChevronDown,
  GripVertical,
  HomeIcon,
  ChevronLeft,
  Image,
  X,
} from 'lucide-react';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';
import { Link } from 'wouter';

// Types
interface Category {
  id: string;
  name: string;
  slug: string;
  icon: any;
  productCount: number;
  salesPercentage: number;
  parentId?: string;
  children?: Category[];
  thumbnail: string;
  description: string;
  trending: boolean;
  isUncategorized?: boolean;
  externalMappings: {
    amazon?: string[];
    aliexpress?: string[];
    walmart?: string[];
  };
  topProducts?: Product[];
}

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviewCount: number;
}

interface CategoriesEnterpriseProps {
  role?: 'customer' | 'admin' | 'vendor';
}

// Mock Data
const mockCategories: Category[] = [
  {
    id: 'electronics',
    name: 'Electronics',
    slug: 'electronics',
    icon: Smartphone,
    productCount: 15420,
    salesPercentage: 28.5,
    thumbnail: '/api/placeholder/300/200',
    description: 'Latest gadgets and electronic devices',
    trending: true,
    externalMappings: {
      amazon: ['Electronics', 'Cell Phones & Accessories'],
      aliexpress: ['Consumer Electronics', 'Phone & Telecommunications'],
      walmart: ['Electronics']
    },
    topProducts: [
      { id: '1', name: 'iPhone 15 Pro Max', price: 1299, originalPrice: 1399, image: '/api/placeholder/150/150', rating: 4.8, reviewCount: 2547 },
      { id: '2', name: 'Samsung Galaxy S24 Ultra', price: 1199, image: '/api/placeholder/150/150', rating: 4.7, reviewCount: 1832 },
      { id: '3', name: 'MacBook Air M3', price: 1099, originalPrice: 1199, image: '/api/placeholder/150/150', rating: 4.9, reviewCount: 967 },
      { id: '4', name: 'Sony WH-1000XM5 Headphones', price: 349, image: '/api/placeholder/150/150', rating: 4.6, reviewCount: 1247 }
    ],
    children: [
      {
        id: 'smartphones',
        name: 'Smartphones',
        slug: 'smartphones',
        icon: Smartphone,
        productCount: 5240,
        salesPercentage: 12.3,
        parentId: 'electronics',
        thumbnail: '/api/placeholder/300/200',
        description: 'Latest smartphones and mobile devices',
        trending: true,
        externalMappings: {
          amazon: ['Cell Phones & Smartphones'],
          aliexpress: ['Mobile Phones'],
        }
      },
      {
        id: 'laptops',
        name: 'Laptops',
        slug: 'laptops',
        icon: Laptop,
        productCount: 3180,
        salesPercentage: 9.2,
        parentId: 'electronics',
        thumbnail: '/api/placeholder/300/200',
        description: 'Gaming and business laptops',
        trending: false,
        externalMappings: {
          amazon: ['Laptops'],
          aliexpress: ['Computer & Office'],
        }
      }
    ]
  },
  {
    id: 'home-garden',
    name: 'Home & Garden',
    slug: 'home-garden',
    icon: Home,
    productCount: 8900,
    salesPercentage: 18.2,
    thumbnail: '/api/placeholder/300/200',
    description: 'Home improvement and garden supplies',
    trending: false,
    externalMappings: {
      amazon: ['Home & Garden', 'Tools & Home Improvement'],
      aliexpress: ['Home & Garden'],
      walmart: ['Home']
    },
    children: [
      {
        id: 'furniture',
        name: 'Furniture',
        slug: 'furniture',
        icon: Home,
        productCount: 4200,
        salesPercentage: 8.5,
        parentId: 'home-garden',
        thumbnail: '/api/placeholder/300/200',
        description: 'Indoor and outdoor furniture',
        trending: false,
        externalMappings: {
          amazon: ['Home & Kitchen', 'Furniture'],
          aliexpress: ['Furniture'],
        }
      }
    ]
  },
  {
    id: 'automotive',
    name: 'Automotive',
    slug: 'automotive',
    icon: Car,
    productCount: 6350,
    salesPercentage: 15.8,
    thumbnail: '/api/placeholder/300/200',
    description: 'Car parts and automotive accessories',
    trending: true,
    externalMappings: {
      amazon: ['Automotive'],
      aliexpress: ['Automobiles & Motorcycles'],
      walmart: ['Auto & Tires']
    }
  },
  {
    id: 'fashion',
    name: 'Fashion',
    slug: 'fashion',
    icon: Shirt,
    productCount: 12300,
    salesPercentage: 22.1,
    thumbnail: '/api/placeholder/300/200',
    description: 'Clothing and fashion accessories',
    trending: true,
    externalMappings: {
      amazon: ['Clothing, Shoes & Jewelry'],
      aliexpress: ['Women\'s Clothing', 'Men\'s Clothing'],
      walmart: ['Clothing']
    },
    topProducts: [
      { id: '13', name: 'Nike Air Max Sneakers', price: 129, originalPrice: 149, image: '/api/placeholder/150/150', rating: 4.7, reviewCount: 2341 },
      { id: '14', name: 'Levi\'s 501 Original Jeans', price: 89, image: '/api/placeholder/150/150', rating: 4.5, reviewCount: 1876 },
      { id: '15', name: 'Calvin Klein T-Shirt Pack', price: 45, image: '/api/placeholder/150/150', rating: 4.3, reviewCount: 934 },
      { id: '16', name: 'Ray-Ban Aviator Sunglasses', price: 179, originalPrice: 199, image: '/api/placeholder/150/150', rating: 4.8, reviewCount: 1542 }
    ]
  },
  {
    id: 'gaming',
    name: 'Gaming',
    slug: 'gaming',
    icon: Gamepad2,
    productCount: 4850,
    salesPercentage: 11.4,
    thumbnail: '/api/placeholder/300/200',
    description: 'Gaming consoles and accessories',
    trending: true,
    externalMappings: {
      amazon: ['Video Games'],
      aliexpress: ['Consumer Electronics'],
      walmart: ['Video Games']
    }
  },
  {
    id: 'uncategorized',
    name: 'Uncategorized',
    slug: 'uncategorized',
    icon: Settings,
    productCount: 340,
    salesPercentage: 2.0,
    thumbnail: '/api/placeholder/300/200',
    description: 'Products without assigned categories',
    trending: false,
    isUncategorized: true,
    externalMappings: {}
  }
];

const mockBrands = ['Apple', 'Samsung', 'Sony', 'LG', 'Nike', 'Adidas', 'IKEA', 'Toyota'];

// Animated Counter Component
const AnimatedCounter = ({ value, duration = 1000 }: { value: number; duration?: number }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);

  useEffect(() => {
    const startTime = Date.now();
    const startValue = countRef.current;
    const endValue = value;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      
      const currentValue = Math.floor(startValue + (endValue - startValue) * easeOutQuart);
      setCount(currentValue);
      countRef.current = currentValue;

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  }, [value, duration]);

  return <span>{count.toLocaleString()}</span>;
};

// Loading Skeleton Components
const CategoryCardSkeleton = () => (
  <Card className="animate-pulse">
    <div className="relative">
      <div className="w-full h-32 bg-gray-300 dark:bg-gray-700 rounded-t-lg"></div>
      <div className="absolute top-2 right-2 bg-gray-300 dark:bg-gray-700 h-6 w-16 rounded"></div>
      <div className="absolute top-2 left-2 bg-gray-300 dark:bg-gray-700 h-8 w-8 rounded"></div>
    </div>
    <CardContent className="p-4">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="h-5 w-5 bg-gray-300 dark:bg-gray-700 rounded"></div>
          <div className="h-5 w-24 bg-gray-300 dark:bg-gray-700 rounded"></div>
        </div>
        <div className="h-8 w-8 bg-gray-300 dark:bg-gray-700 rounded"></div>
      </div>
      <div className="h-4 w-full bg-gray-300 dark:bg-gray-700 rounded mb-1"></div>
      <div className="h-4 w-3/4 bg-gray-300 dark:bg-gray-700 rounded mb-3"></div>
      
      <div className="space-y-2 mb-3">
        <div className="flex justify-between items-center">
          <div className="h-3 w-16 bg-gray-300 dark:bg-gray-700 rounded"></div>
          <div className="h-4 w-12 bg-gray-300 dark:bg-gray-700 rounded"></div>
        </div>
        <div className="flex justify-between items-center">
          <div className="h-3 w-20 bg-gray-300 dark:bg-gray-700 rounded"></div>
          <div className="h-4 w-10 bg-gray-300 dark:bg-gray-700 rounded"></div>
        </div>
      </div>
      
      <div className="flex gap-1 mb-3">
        <div className="h-5 w-16 bg-gray-300 dark:bg-gray-700 rounded"></div>
        <div className="h-5 w-14 bg-gray-300 dark:bg-gray-700 rounded"></div>
      </div>
      
      <div className="flex gap-2">
        <div className="h-9 w-20 bg-gray-300 dark:bg-gray-700 rounded"></div>
        <div className="h-9 w-8 bg-gray-300 dark:bg-gray-700 rounded"></div>
      </div>
    </CardContent>
  </Card>
);

const SidebarSkeleton = () => (
  <div className="space-y-4 animate-pulse">
    <div className="h-8 w-3/4 bg-gray-300 dark:bg-gray-700 rounded"></div>
    <div className="space-y-2">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 bg-gray-300 dark:bg-gray-700 rounded"></div>
            <div className="h-4 w-20 bg-gray-300 dark:bg-gray-700 rounded"></div>
          </div>
          <div className="h-4 w-8 bg-gray-300 dark:bg-gray-700 rounded"></div>
        </div>
      ))}
    </div>
  </div>
);

export default function CategoriesEnterprise({ role = 'customer' }: CategoriesEnterpriseProps) {
  const [activeTab, setActiveTab] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<string[]>(['electronics']);
  
  // Quick Actions state
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [bookmarkedCategories, setBookmarkedCategories] = useState<string[]>(['electronics', 'fashion']);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(['gaming', 'automotive', 'home-garden', 'fashion', 'electronics']);
  const [isCompareMode, setIsCompareMode] = useState(false);
  
  // Hover preview state
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  
  // Loading state for demo
  const [isLoading, setIsLoading] = useState(false);
  
  // Image gallery state
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [galleryImages, setGalleryImages] = useState<string[]>([]);

  const isAdmin = role === 'admin';
  const isVendor = role === 'vendor';
  const hasManagementAccess = isAdmin || isVendor;

  // Quick Actions utility functions
  const toggleCategorySelection = (categoryId: string) => {
    setSelectedCategories(prev => 
      prev.includes(categoryId) 
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const toggleBookmark = (categoryId: string) => {
    setBookmarkedCategories(prev => 
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const visitCategory = (categoryId: string) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(id => id !== categoryId);
      return [categoryId, ...filtered].slice(0, 5);
    });
  };

  const addPopularItemsToCart = (categoryId: string) => {
    const category = mockCategories.find(cat => cat.id === categoryId);
    if (category) {
      console.log(`Adding popular items from ${category.name} to cart`);
      // Here you would integrate with your cart system
    }
  };

  const triggerLoadingDemo = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 3000); // Show loading for 3 seconds
  };

  const openImageGallery = (categoryId: string) => {
    const category = mockCategories.find(cat => cat.id === categoryId);
    if (category?.topProducts) {
      const images = [category.thumbnail, ...category.topProducts.map(p => p.image)];
      setGalleryImages(images);
      setCurrentImageIndex(0);
      setGalleryOpen(true);
    }
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  // Filter categories based on active tab
  const getFilteredCategories = () => {
    let filtered = mockCategories;

    switch (activeTab) {
      case 'trending':
        filtered = mockCategories.filter(cat => cat.trending);
        break;
      case 'uncategorized':
        filtered = mockCategories.filter(cat => cat.isUncategorized);
        break;
      case 'mapped':
        filtered = mockCategories.filter(cat => 
          Object.keys(cat.externalMappings).length > 0 && !cat.isUncategorized
        );
        break;
      default:
        filtered = mockCategories;
    }

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(cat =>
        cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cat.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  };

  const toggleCategoryExpanded = (categoryId: string) => {
    setExpandedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const renderCategoryTree = (categories: Category[], level = 0) => {
    return categories.map(category => (
      <div key={category.id} className={`${level > 0 ? 'ml-4 border-l border-border pl-4' : ''}`}>
        <div className="flex items-center justify-between py-2 hover:bg-muted/50 rounded px-2">
          <div className="flex items-center gap-2">
            {category.children && category.children.length > 0 ? (
              <Button
                variant="ghost"
                size="sm"
                className="p-0 h-auto"
                onClick={() => toggleCategoryExpanded(category.id)}
              >
                {expandedCategories.includes(category.id) ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </Button>
            ) : (
              <div className="w-4" />
            )}
            <category.icon className="h-4 w-4" />
            <span className="text-sm font-medium">{category.name}</span>
          </div>
          <Badge variant="secondary" className="text-xs">
            {category.productCount}
          </Badge>
        </div>
        {category.children && 
         expandedCategories.includes(category.id) && 
         renderCategoryTree(category.children, level + 1)}
      </div>
    ));
  };

  const renderCategoryCard = (category: Category) => (
    <Card 
      key={category.id} 
      className="hover:shadow-md transition-shadow relative group"
      onMouseEnter={() => setHoveredCategory(category.id)}
      onMouseLeave={() => setHoveredCategory(null)}
    >
      <div className="relative">
        <img
          src={category.thumbnail}
          alt={category.name}
          className="w-full h-32 object-cover rounded-t-lg"
        />
        {category.trending && (
          <Badge className="absolute top-2 right-2 bg-gradient-to-r from-orange-500 to-red-500">
            <TrendingUp className="h-3 w-3 mr-1" />
            Trending
          </Badge>
        )}
        
        {/* Quick Action Buttons */}
        <div className="absolute top-2 left-2 flex gap-1">
          <Button
            size="sm"
            variant={bookmarkedCategories.includes(category.id) ? 'default' : 'secondary'}
            className="w-8 h-8 p-0"
            onClick={(e) => {
              e.stopPropagation();
              toggleBookmark(category.id);
            }}
          >
            <Heart className={`h-3 w-3 ${bookmarkedCategories.includes(category.id) ? 'fill-current' : ''}`} />
          </Button>
          
          {isCompareMode && (
            <Button
              size="sm"
              variant={selectedCategories.includes(category.id) ? 'default' : 'secondary'}
              className="w-8 h-8 p-0"
              onClick={(e) => {
                e.stopPropagation();
                toggleCategorySelection(category.id);
              }}
            >
              <BarChart3 className="h-3 w-3" />
            </Button>
          )}
        </div>

        {/* Hover Preview Overlay */}
        {hoveredCategory === category.id && category.topProducts && (
          <div className="absolute inset-0 bg-gradient-to-b from-black/90 to-black/95 rounded-t-lg z-10 p-3 transition-all duration-300 ease-in-out animate-in fade-in-0 zoom-in-95">
            <div className="text-white h-full flex flex-col">
              <h4 className="font-semibold mb-2 text-sm text-center">Top Products</h4>
              <div className="grid grid-cols-2 gap-1.5 flex-1">
                {category.topProducts.slice(0, 4).map((product) => (
                  <div key={product.id} className="bg-white/15 rounded-lg p-1.5 backdrop-blur-sm border border-white/10">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-10 object-cover rounded mb-1"
                    />
                    <p className="text-[10px] font-medium truncate leading-tight">{product.name}</p>
                    <div className="flex items-center justify-between text-[10px] mt-0.5">
                      <span className="text-yellow-400 font-bold">${product.price}</span>
                      <div className="flex items-center">
                        <Star className="h-2 w-2 fill-yellow-400 text-yellow-400 mr-0.5" />
                        <span className="text-white/80">{product.rating}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Button 
                size="sm" 
                className="w-full mt-2 bg-primary hover:bg-primary/90 text-xs py-1 h-7"
                onClick={() => visitCategory(category.id)}
              >
                View All Products
              </Button>
            </div>
          </div>
        )}
      </div>
      
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            <category.icon className="h-5 w-5 text-primary" />
            <h3 className="font-semibold">{category.name}</h3>
          </div>
          {hasManagementAccess && (
            <Button variant="ghost" size="sm">
              <Settings className="h-4 w-4" />
            </Button>
          )}
        </div>
        
        <p className="text-sm text-muted-foreground mb-3">
          {category.description}
        </p>

        <div className="space-y-2 mb-3">
          <div className="flex justify-between items-center">
            <span className="text-xs text-muted-foreground">Products</span>
            <span className="text-sm font-medium"><AnimatedCounter value={category.productCount} /></span>
          </div>
          {hasManagementAccess && (
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground">Sales Share</span>
              <span className="text-sm font-medium">{category.salesPercentage}%</span>
            </div>
          )}
        </div>

        {hasManagementAccess && Object.keys(category.externalMappings).length > 0 && (
          <div className="mb-3">
            <div className="flex flex-wrap gap-1">
              {Object.entries(category.externalMappings).map(([platform, mappings]) => (
                <Badge key={platform} variant="outline" className="text-xs">
                  {platform}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button 
            className="flex-1" 
            variant="outline"
            onClick={() => visitCategory(category.id)}
          >
            <Eye className="h-4 w-4 mr-2" />
            View Products
          </Button>
          {category.topProducts && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => openImageGallery(category.id)}
              title="View image gallery"
            >
              <Image className="h-4 w-4" />
            </Button>
          )}
          <Button
            variant="secondary"
            size="sm"
            onClick={() => addPopularItemsToCart(category.id)}
            title="Add popular items to cart"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <MainEcommerceLayout>
      <div className="min-h-screen bg-background">
        {/* Breadcrumb Navigation */}
        <div className="bg-white dark:bg-gray-800 border-b">
          <div className="max-w-[1500px] mx-auto px-6 py-3">
            <div className="flex flex-col space-y-3">
              <nav className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                <Link href="/" className="hover:text-primary flex items-center transition-colors">
                  <HomeIcon className="w-4 h-4 mr-1" />
                  Home
                </Link>
                <ChevronRight className="w-4 h-4" />
                <Link href="/test-api" className="hover:text-primary transition-colors">
                  Test Tools
                </Link>
                <ChevronRight className="w-4 h-4" />
                <span className="text-foreground font-medium">
                  Categories Enterprise
                </span>
              </nav>

              {/* Recently Viewed Categories */}
              {recentlyViewed.length > 0 && (
                <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                  <span>Recently viewed:</span>
                  <div className="flex items-center space-x-1 flex-wrap">
                    {recentlyViewed.slice(0, 5).map((categoryId, index) => {
                      const category = mockCategories.find(cat => cat.id === categoryId);
                      return category ? (
                        <div key={categoryId} className="flex items-center">
                          {index > 0 && <ChevronRight className="w-3 h-3 mx-1 text-muted-foreground" />}
                          <Button 
                            variant="link" 
                            className="p-0 h-auto text-xs text-primary hover:underline font-normal"
                            onClick={() => visitCategory(categoryId)}
                          >
                            {category.name}
                          </Button>
                        </div>
                      ) : null;
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-background border-b">
          <div className="max-w-[1500px] mx-auto px-6 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Categories Management</h1>
                <p className="text-muted-foreground mt-1">
                  {hasManagementAccess 
                    ? 'Manage your product categories and marketplace mappings' 
                    : 'Browse our product categories'}
                </p>
              </div>
              {hasManagementAccess && (
                <div className="flex gap-2">
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Category
                  </Button>
                  <Button variant="outline">
                    <Upload className="h-4 w-4 mr-2" />
                    Bulk Import
                  </Button>
                  <Button variant="outline" onClick={triggerLoadingDemo}>
                    <Settings className="h-4 w-4 mr-2" />
                    Demo Loading
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="max-w-[1500px] mx-auto px-6 py-6">
          <div className="grid lg:grid-cols-5 gap-6">
            {/* Left Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* All Categories */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <List className="h-5 w-5" />
                    All Categories
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <div className="space-y-1 max-h-80 overflow-y-auto">
                    {renderCategoryTree(mockCategories)}
                  </div>
                </CardContent>
              </Card>

              {/* Filters */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Filter className="h-5 w-5" />
                    Filters
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Brand Filter */}
                  <div>
                    <Label className="text-sm font-medium">Brands</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select brands" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockBrands.map(brand => (
                          <SelectItem key={brand} value={brand}>{brand}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Price Range */}
                  <div>
                    <Label className="text-sm font-medium">Price Range</Label>
                    <div className="px-3 mt-2">
                      <Slider
                        value={priceRange}
                        onValueChange={setPriceRange}
                        max={1000}
                        step={10}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-muted-foreground mt-1">
                        <span>${priceRange[0]}</span>
                        <span>${priceRange[1]}</span>
                      </div>
                    </div>
                  </div>

                  {/* Rating */}
                  <div>
                    <Label className="text-sm font-medium">Minimum Rating</Label>
                    <div className="flex items-center gap-2 mt-2">
                      <Slider
                        value={[minRating]}
                        onValueChange={(value) => setMinRating(value[0])}
                        max={5}
                        step={0.5}
                        className="flex-1"
                      />
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-current text-yellow-400" />
                        <span className="text-sm">{minRating}</span>
                      </div>
                    </div>
                  </div>

                  {/* In Stock Only */}
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium">In Stock Only</Label>
                    <Switch
                      checked={inStockOnly}
                      onCheckedChange={setInStockOnly}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Admin/Vendor Tools */}
              {hasManagementAccess && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="h-5 w-5" />
                      Management Tools
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button variant="outline" className="w-full justify-start">
                      <GripVertical className="h-4 w-4 mr-2" />
                      Reorder Categories
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Platform Mapping
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      SEO Optimization
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Download className="h-4 w-4 mr-2" />
                      Export Data
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* Performance Summary */}
              {hasManagementAccess && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      Performance Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Total Products</span>
                      <span className="text-sm font-medium">
                        {mockCategories.reduce((sum, cat) => sum + cat.productCount, 0).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Categories</span>
                      <span className="text-sm font-medium">{mockCategories.length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Trending</span>
                      <span className="text-sm font-medium">
                        {mockCategories.filter(cat => cat.trending).length}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Uncategorized</span>
                      <span className="text-sm font-medium text-orange-600">
                        {mockCategories.find(cat => cat.isUncategorized)?.productCount || 0}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Main Content */}
            <div className="lg:col-span-4">
              {/* Tabs and View Controls */}
              <div className="flex items-center justify-between mb-6">
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList>
                    <TabsTrigger value="all">All Categories</TabsTrigger>
                    <TabsTrigger value="trending">Trending</TabsTrigger>
                    {hasManagementAccess && (
                      <>
                        <TabsTrigger value="uncategorized">Uncategorized</TabsTrigger>
                        <TabsTrigger value="mapped">Mapped to External</TabsTrigger>
                      </>
                    )}
                  </TabsList>
                </Tabs>

                <div className="flex items-center gap-2">
                  <Button
                    variant={isCompareMode ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setIsCompareMode(!isCompareMode)}
                  >
                    <BarChart3 className="h-4 w-4 mr-1" />
                    Compare ({selectedCategories.length})
                  </Button>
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
              </div>

              {/* Compare Categories Panel */}
              {isCompareMode && selectedCategories.length > 0 && (
                <Card className="mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <BarChart3 className="h-5 w-5" />
                        Comparing Categories ({selectedCategories.length})
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => {
                          setSelectedCategories([]);
                          setIsCompareMode(false);
                        }}
                      >
                        Clear All
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {selectedCategories.map(categoryId => {
                        const category = mockCategories.find(cat => cat.id === categoryId);
                        if (!category) return null;
                        return (
                          <div key={categoryId} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                            <div className="flex items-center gap-2">
                              <category.icon className="h-4 w-4" />
                              <span className="font-medium">{category.name}</span>
                              <Badge variant="secondary">{category.productCount}</Badge>
                            </div>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => toggleCategorySelection(categoryId)}
                            >
                              ×
                            </Button>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Categories Grid */}
              <div className={`grid gap-3 ${viewMode === 'grid' ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5' : 'grid-cols-1'}`}>
                {isLoading ? (
                  // Show loading skeletons
                  Array.from({ length: 10 }).map((_, index) => (
                    <CategoryCardSkeleton key={`skeleton-${index}`} />
                  ))
                ) : (
                  // Show actual categories
                  getFilteredCategories().map(renderCategoryCard)
                )}
              </div>

              {/* Empty State */}
              {getFilteredCategories().length === 0 && (
                <Card className="text-center py-12">
                  <CardContent>
                    <Search className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No categories found</h3>
                    <p className="text-muted-foreground">
                      Try adjusting your search or filter criteria
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>

        {/* Image Gallery Modal */}
        <Dialog open={galleryOpen} onOpenChange={setGalleryOpen}>
          <DialogContent className="max-w-4xl h-[80vh]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Image className="h-5 w-5" />
                Category Image Gallery
              </DialogTitle>
            </DialogHeader>
            
            {galleryImages.length > 0 && (
              <div className="relative flex-1 flex items-center justify-center bg-muted/20 rounded-lg overflow-hidden">
                <img
                  src={galleryImages[currentImageIndex]}
                  alt={`Gallery image ${currentImageIndex + 1}`}
                  className="max-w-full max-h-full object-contain"
                />
                
                {galleryImages.length > 1 && (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white"
                      onClick={prevImage}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white"
                      onClick={nextImage}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                    
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
                      {currentImageIndex + 1} of {galleryImages.length}
                    </div>
                  </>
                )}
                
                <Button
                  variant="outline"
                  size="sm"
                  className="absolute top-4 right-4 bg-white/90 hover:bg-white"
                  onClick={() => setGalleryOpen(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}
            
            {/* Image Thumbnails */}
            {galleryImages.length > 1 && (
              <div className="flex gap-2 overflow-x-auto p-2 bg-muted/20 rounded-lg">
                {galleryImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-16 h-16 rounded overflow-hidden border-2 transition-all ${
                      index === currentImageIndex 
                        ? 'border-primary' 
                        : 'border-transparent hover:border-muted-foreground'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </MainEcommerceLayout>
  );
}