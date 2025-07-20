import React, { useState, useEffect } from 'react';
import { Link } from 'wouter';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  ChevronRight, 
  ChevronDown,
  Home as HomeIcon,
  Search,
  Grid3X3,
  List,
  Filter,
  SortAsc,
  Star,
  ShoppingCart,
  Heart,
  Eye,
  Smartphone,
  Laptop,
  Car,
  Shirt,
  Gamepad2,
  Headphones,
  Camera,
  Watch,
  Home,
  Dumbbell,
  BarChart3,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Package,
  AlertTriangle,
  CheckCircle,
  Clock,
  Settings,
  Download,
  Upload,
  RefreshCw,
  Zap,
  Target,
  Activity,
  PieChart,
  Calendar,
  FileText,
  Globe,
  ShoppingBag,
  Percent,
  ArrowUpDown,
  MoreHorizontal,
  Edit,
  Trash2,
  Copy,
  Archive,
  Plus,
  Minus,
  X,
  ExternalLink,
  Database,
  Layers
} from 'lucide-react';

// Enterprise category data with advanced metrics
const mockCategories = [
  {
    id: 'electronics',
    name: 'Electronics',
    icon: Smartphone,
    productCount: 15420,
    revenue: 2840000,
    growthRate: 12.5,
    conversionRate: 3.2,
    averageOrderValue: 450,
    inventory: { inStock: 14230, lowStock: 890, outOfStock: 300 },
    performance: { views: 245000, clickThrough: 4.8, bounceRate: 28.5 },
    trending: true,
    priority: 'high',
    status: 'active',
    lastUpdated: '2 hours ago',
    subcategories: [
      { 
        id: 'smartphones', 
        name: 'Smartphones', 
        productCount: 3240, 
        trending: true, 
        revenue: 1200000,
        conversionRate: 4.1,
        growthRate: 15.2 
      },
      { 
        id: 'laptops', 
        name: 'Laptops', 
        productCount: 1380, 
        trending: false, 
        revenue: 890000,
        conversionRate: 2.8,
        growthRate: -2.1 
      },
      { 
        id: 'headphones', 
        name: 'Headphones', 
        productCount: 890, 
        trending: true, 
        revenue: 340000,
        conversionRate: 3.8,
        growthRate: 18.7 
      },
      { 
        id: 'cameras', 
        name: 'Cameras', 
        productCount: 520, 
        trending: false, 
        revenue: 280000,
        conversionRate: 2.2,
        growthRate: -5.4 
      },
      { 
        id: 'watches', 
        name: 'Smart Watches', 
        productCount: 670, 
        trending: true, 
        revenue: 130000,
        conversionRate: 3.5,
        growthRate: 22.1 
      }
    ]
  },
  {
    id: 'home-garden',
    name: 'Home & Garden',
    icon: Home,
    productCount: 8900,
    revenue: 1650000,
    growthRate: 8.3,
    conversionRate: 2.9,
    averageOrderValue: 285,
    inventory: { inStock: 8100, lowStock: 520, outOfStock: 280 },
    performance: { views: 156000, clickThrough: 3.2, bounceRate: 35.8 },
    trending: false,
    priority: 'medium',
    status: 'active',
    lastUpdated: '4 hours ago',
    subcategories: [
      { id: 'furniture', name: 'Furniture', productCount: 2340, trending: false, revenue: 680000, conversionRate: 2.5, growthRate: 3.2 },
      { id: 'decor', name: 'Home Decor', productCount: 1890, trending: true, revenue: 420000, conversionRate: 3.8, growthRate: 14.5 },
      { id: 'kitchen', name: 'Kitchen', productCount: 1560, trending: false, revenue: 350000, conversionRate: 2.8, growthRate: 5.7 },
      { id: 'garden', name: 'Garden', productCount: 980, trending: false, revenue: 200000, conversionRate: 2.1, growthRate: -1.2 }
    ]
  },
  {
    id: 'automotive',
    name: 'Automotive',
    icon: Car,
    productCount: 6350,
    revenue: 1420000,
    growthRate: 4.2,
    conversionRate: 2.1,
    averageOrderValue: 280,
    inventory: { inStock: 5850, lowStock: 380, outOfStock: 120 },
    performance: { views: 125000, clickThrough: 2.8, bounceRate: 42.5 },
    trending: false,
    priority: 'medium',
    status: 'active',
    lastUpdated: '6 hours ago',
    subcategories: [
      { id: 'parts', name: 'Car Parts', productCount: 2100, trending: false, revenue: 780000, conversionRate: 1.9, growthRate: 2.8 },
      { id: 'accessories', name: 'Accessories', productCount: 1890, trending: true, revenue: 420000, conversionRate: 2.5, growthRate: 8.4 },
      { id: 'tools', name: 'Tools', productCount: 890, trending: false, revenue: 180000, conversionRate: 2.2, growthRate: 1.2 },
      { id: 'tires', name: 'Tires', productCount: 670, trending: false, revenue: 140000, conversionRate: 1.8, growthRate: -1.5 }
    ]
  },
  {
    id: 'fashion',
    name: 'Fashion',
    icon: Shirt,
    productCount: 12300,
    revenue: 2100000,
    growthRate: 15.8,
    conversionRate: 4.2,
    averageOrderValue: 180,
    inventory: { inStock: 11200, lowStock: 780, outOfStock: 320 },
    performance: { views: 320000, clickThrough: 5.2, bounceRate: 24.8 },
    trending: true,
    priority: 'high',
    status: 'active',
    lastUpdated: '1 hour ago',
    subcategories: [
      { id: 'mens', name: "Men's Clothing", productCount: 4500, trending: true, revenue: 750000, conversionRate: 3.8, growthRate: 12.4 },
      { id: 'womens', name: "Women's Clothing", productCount: 5200, trending: true, revenue: 980000, conversionRate: 4.6, growthRate: 18.2 },
      { id: 'shoes', name: 'Shoes', productCount: 1800, trending: false, revenue: 280000, conversionRate: 4.1, growthRate: 8.7 },
      { id: 'accessories-fashion', name: 'Accessories', productCount: 800, trending: false, revenue: 190000, conversionRate: 3.9, growthRate: 14.5 }
    ]
  },
  {
    id: 'gaming',
    name: 'Gaming',
    icon: Gamepad2,
    productCount: 4850,
    revenue: 1890000,
    growthRate: 28.4,
    conversionRate: 3.8,
    averageOrderValue: 320,
    inventory: { inStock: 4400, lowStock: 300, outOfStock: 150 },
    performance: { views: 180000, clickThrough: 6.1, bounceRate: 18.2 },
    trending: true,
    priority: 'high',
    status: 'active',
    lastUpdated: '3 hours ago',
    subcategories: [
      { id: 'consoles', name: 'Gaming Consoles', productCount: 340, trending: true, revenue: 680000, conversionRate: 2.9, growthRate: 35.6 },
      { id: 'games', name: 'Video Games', productCount: 2890, trending: true, revenue: 820000, conversionRate: 4.2, growthRate: 42.1 },
      { id: 'gaming-accessories', name: 'Gaming Accessories', productCount: 1120, trending: false, revenue: 290000, conversionRate: 4.8, growthRate: 12.8 },
      { id: 'pc-gaming', name: 'PC Gaming', productCount: 500, trending: true, revenue: 100000, conversionRate: 3.5, growthRate: 18.9 }
    ]
  },
  {
    id: 'sports',
    name: 'Sports & Fitness',
    icon: Dumbbell,
    productCount: 3200,
    revenue: 980000,
    growthRate: 18.7,
    conversionRate: 3.5,
    averageOrderValue: 160,
    inventory: { inStock: 2900, lowStock: 200, outOfStock: 100 },
    performance: { views: 145000, clickThrough: 4.2, bounceRate: 28.9 },
    trending: true,
    priority: 'medium',
    status: 'active',
    lastUpdated: '2 hours ago',
    subcategories: [
      { id: 'fitness', name: 'Fitness Equipment', productCount: 890, trending: true, revenue: 520000, conversionRate: 3.2, growthRate: 24.5 },
      { id: 'outdoor', name: 'Outdoor Sports', productCount: 1200, trending: false, revenue: 280000, conversionRate: 3.8, growthRate: 12.1 },
      { id: 'apparel', name: 'Sports Apparel', productCount: 780, trending: false, revenue: 120000, conversionRate: 3.6, growthRate: 8.4 },
      { id: 'supplements', name: 'Supplements', productCount: 330, trending: true, revenue: 60000, conversionRate: 4.2, growthRate: 28.9 }
    ]
  }
];

// Mock product data
const mockProducts = [
  {
    id: 'prod-1',
    name: 'iPhone 15 Pro Max',
    price: 1199,
    originalPrice: 1299,
    rating: 4.8,
    reviews: 2341,
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=300&fit=crop',
    categoryId: 'smartphones',
    trending: true,
    inStock: true
  },
  {
    id: 'prod-2',
    name: 'Samsung Galaxy S24 Ultra',
    price: 1099,
    originalPrice: 1199,
    rating: 4.7,
    reviews: 1892,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=300&fit=crop',
    categoryId: 'smartphones',
    trending: true,
    inStock: true
  },
  {
    id: 'prod-3',
    name: 'MacBook Pro 16"',
    price: 2499,
    originalPrice: 2699,
    rating: 4.9,
    reviews: 987,
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=300&h=300&fit=crop',
    categoryId: 'laptops',
    trending: false,
    inStock: true
  },
  {
    id: 'prod-4',
    name: 'Sony WH-1000XM5',
    price: 399,
    originalPrice: 449,
    rating: 4.8,
    reviews: 3421,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
    categoryId: 'headphones',
    trending: true,
    inStock: false
  },
  {
    id: 'prod-5',
    name: 'Canon EOS R6',
    price: 2299,
    originalPrice: 2499,
    rating: 4.6,
    reviews: 543,
    image: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=300&h=300&fit=crop',
    categoryId: 'cameras',
    trending: false,
    inStock: true
  },
  {
    id: 'prod-6',
    name: 'Apple Watch Series 9',
    price: 429,
    originalPrice: 499,
    rating: 4.7,
    reviews: 1234,
    image: 'https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=300&h=300&fit=crop',
    categoryId: 'watches',
    trending: true,
    inStock: true
  }
];

function CategoriesEnterprise() {
  // Core navigation state
  const [expandedCategories, setExpandedCategories] = useState<string[]>(['electronics']);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('');
  
  // View and interaction state
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [favorites, setFavorites] = useState<string[]>([]);
  
  // Enterprise features state
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [bulkActionMode, setBulkActionMode] = useState(false);
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive'>('all');
  const [filterPriority, setFilterPriority] = useState<'all' | 'high' | 'medium' | 'low'>('all');
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [analyticsTimeframe, setAnalyticsTimeframe] = useState<'7d' | '30d' | '90d' | '1y'>('30d');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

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

  // Enterprise functionality
  const toggleCategorySelection = (categoryId: string) => {
    setSelectedCategories(prev => 
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleBulkAction = (action: 'activate' | 'deactivate' | 'archive' | 'delete' | 'export') => {
    // Implement bulk operations
    console.log(`Bulk ${action} for categories:`, selectedCategories);
    setSelectedCategories([]);
    setBulkActionMode(false);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  };

  const getFilteredCategoriesForAnalytics = () => {
    let categories = mockCategories;
    
    if (filterStatus !== 'all') {
      categories = categories.filter(cat => 
        filterStatus === 'active' ? cat.status === 'active' : cat.status === 'inactive'
      );
    }
    
    if (filterPriority !== 'all') {
      categories = categories.filter(cat => cat.priority === filterPriority);
    }
    
    return categories;
  };

  const getTotalMetrics = () => {
    const filteredCategories = getFilteredCategoriesForAnalytics();
    return {
      totalProducts: filteredCategories.reduce((sum, cat) => sum + cat.productCount, 0),
      totalRevenue: filteredCategories.reduce((sum, cat) => sum + cat.revenue, 0),
      averageConversion: filteredCategories.reduce((sum, cat) => sum + cat.conversionRate, 0) / filteredCategories.length,
      averageGrowth: filteredCategories.reduce((sum, cat) => sum + cat.growthRate, 0) / filteredCategories.length,
      categoriesCount: filteredCategories.length
    };
  };

  const getFilteredProducts = () => {
    let products = mockProducts;

    // Filter by selected category/subcategory
    if (selectedSubcategory) {
      products = products.filter(p => p.categoryId === selectedSubcategory);
    } else if (selectedCategory) {
      const category = mockCategories.find(c => c.id === selectedCategory);
      if (category) {
        const subcategoryIds = category.subcategories.map(s => s.id);
        products = products.filter(p => subcategoryIds.includes(p.categoryId));
      }
    }

    // Filter by search term
    if (searchTerm) {
      products = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort products
    switch (sortBy) {
      case 'price-low':
        return products.sort((a, b) => a.price - b.price);
      case 'price-high':
        return products.sort((a, b) => b.price - a.price);
      case 'rating':
        return products.sort((a, b) => b.rating - a.rating);
      case 'newest':
        return products.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return products.sort((a, b) => b.trending ? 1 : -1);
    }
  };

  const EnterpriseAnalyticsDashboard = () => {
    const metrics = getTotalMetrics();
    
    return (
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Category Analytics Dashboard
            </CardTitle>
            <div className="flex items-center gap-2">
              <Select value={analyticsTimeframe} onValueChange={(value: '7d' | '30d' | '90d' | '1y') => setAnalyticsTimeframe(value)}>
                <SelectTrigger className="w-24">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7d">7 days</SelectItem>
                  <SelectItem value="30d">30 days</SelectItem>
                  <SelectItem value="90d">90 days</SelectItem>
                  <SelectItem value="1y">1 year</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm" onClick={handleRefresh} disabled={refreshing}>
                <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{metrics.categoriesCount}</div>
              <div className="text-sm text-muted-foreground">Categories</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{metrics.totalProducts.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Total Products</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">${(metrics.totalRevenue / 1000000).toFixed(1)}M</div>
              <div className="text-sm text-muted-foreground">Revenue</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{metrics.averageConversion.toFixed(1)}%</div>
              <div className="text-sm text-muted-foreground">Avg Conversion</div>
            </div>
            <div className="text-center">
              <div className={`text-2xl font-bold ${metrics.averageGrowth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {metrics.averageGrowth >= 0 ? '+' : ''}{metrics.averageGrowth.toFixed(1)}%
              </div>
              <div className="text-sm text-muted-foreground">Avg Growth</div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Top Performers</h4>
              {mockCategories.sort((a, b) => b.revenue - a.revenue).slice(0, 3).map(cat => (
                <div key={cat.id} className="flex items-center justify-between text-sm">
                  <span>{cat.name}</span>
                  <Badge variant="outline">${(cat.revenue / 1000).toFixed(0)}K</Badge>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Growth Leaders</h4>
              {mockCategories.sort((a, b) => b.growthRate - a.growthRate).slice(0, 3).map(cat => (
                <div key={cat.id} className="flex items-center justify-between text-sm">
                  <span>{cat.name}</span>
                  <Badge variant={cat.growthRate >= 0 ? "default" : "destructive"}>
                    {cat.growthRate >= 0 ? '+' : ''}{cat.growthRate.toFixed(1)}%
                  </Badge>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Conversion Leaders</h4>
              {mockCategories.sort((a, b) => b.conversionRate - a.conversionRate).slice(0, 3).map(cat => (
                <div key={cat.id} className="flex items-center justify-between text-sm">
                  <span>{cat.name}</span>
                  <Badge variant="secondary">{cat.conversionRate.toFixed(1)}%</Badge>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  const CategoryTree = () => (
    <div className="space-y-1">
      <div className="p-3 border-b">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-lg">Enterprise Categories</h3>
            <p className="text-sm text-muted-foreground">Advanced category management</p>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setBulkActionMode(!bulkActionMode)}
              className={bulkActionMode ? 'bg-primary text-primary-foreground' : ''}
            >
              <CheckCircle className="h-4 w-4 mr-1" />
              Bulk
            </Button>
            <Button variant="outline" size="sm" onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}>
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        {showAdvancedFilters && (
          <div className="mt-3 space-y-2">
            <div className="flex gap-2">
              <Select value={filterStatus} onValueChange={(value: 'all' | 'active' | 'inactive') => setFilterStatus(value)}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterPriority} onValueChange={(value: 'all' | 'high' | 'medium' | 'low') => setFilterPriority(value)}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priority</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}
        
        {bulkActionMode && selectedCategories.length > 0 && (
          <div className="mt-3 p-2 bg-primary/10 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">{selectedCategories.length} selected</span>
              <div className="flex gap-1">
                <Button size="sm" variant="outline" onClick={() => handleBulkAction('activate')}>
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Activate
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleBulkAction('deactivate')}>
                  <X className="h-3 w-3 mr-1" />
                  Deactivate
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleBulkAction('export')}>
                  <Download className="h-3 w-3 mr-1" />
                  Export
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {getFilteredCategoriesForAnalytics().map(category => (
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
            {bulkActionMode && (
              <Checkbox
                checked={selectedCategories.includes(category.id)}
                onCheckedChange={() => toggleCategorySelection(category.id)}
                className="mr-2"
                onClick={(e) => e.stopPropagation()}
              />
            )}
            {expandedCategories.includes(category.id) ? (
              <ChevronDown className="h-4 w-4 mr-2" />
            ) : (
              <ChevronRight className="h-4 w-4 mr-2" />
            )}
            <category.icon className="h-4 w-4 mr-2" />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{category.name}</span>
                {category.trending && <Badge variant="destructive" className="text-xs">Hot</Badge>}
                <Badge variant={category.priority === 'high' ? 'default' : category.priority === 'medium' ? 'secondary' : 'outline'} className="text-xs">
                  {category.priority}
                </Badge>
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                <span>{category.productCount.toLocaleString()} products</span>
                <span>${(category.revenue / 1000).toFixed(0)}K revenue</span>
                <span className={category.growthRate >= 0 ? 'text-green-600' : 'text-red-600'}>
                  {category.growthRate >= 0 ? '+' : ''}{category.growthRate.toFixed(1)}%
                </span>
              </div>
            </div>
            <div className="text-right">
              <Badge variant="secondary" className="text-xs mb-1">
                {category.conversionRate.toFixed(1)}% CR
              </Badge>
            </div>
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
                    <Badge variant="secondary" className="text-xs">
                      {subcategory.conversionRate.toFixed(1)}%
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

  const ProductCard = ({ product }: { product: typeof mockProducts[0] }) => (
    <Card className="group hover:shadow-lg transition-all duration-300">
      <CardContent className="p-4">
        <div className="relative mb-3">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-48 object-cover rounded-lg"
          />
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-2 right-2 bg-white/90 hover:bg-white"
            onClick={() => toggleFavorite(product.id)}
          >
            <Heart 
              className={`h-4 w-4 ${
                favorites.includes(product.id) 
                  ? 'fill-red-500 text-red-500' 
                  : 'text-gray-600'
              }`} 
            />
          </Button>
          {product.trending && (
            <Badge className="absolute top-2 left-2 bg-primary">
              Trending
            </Badge>
          )}
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center">
              <Badge variant="destructive">Out of Stock</Badge>
            </div>
          )}
        </div>
        
        <div className="space-y-2">
          <h3 className="font-semibold text-sm line-clamp-2">{product.name}</h3>
          
          <div className="flex items-center gap-1">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${
                    i < Math.floor(product.rating) 
                      ? 'fill-yellow-400 text-yellow-400' 
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">
              {product.rating} ({product.reviews})
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg">${product.price}</span>
              {product.originalPrice > product.price && (
                <span className="text-sm text-muted-foreground line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>
            {product.originalPrice > product.price && (
              <Badge variant="destructive" className="text-xs">
                Save ${product.originalPrice - product.price}
              </Badge>
            )}
          </div>
          
          <div className="flex gap-2">
            <Button className="flex-1" size="sm" disabled={!product.inStock}>
              <ShoppingCart className="h-4 w-4 mr-1" />
              Add to Cart
            </Button>
            <Button variant="outline" size="sm">
              <Eye className="h-4 w-4" />
            </Button>
          </div>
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
            <nav className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
              <Link href="/" className="hover:text-primary flex items-center transition-colors">
                <HomeIcon className="w-4 h-4 mr-1" />
                Home
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground font-medium">Categories</span>
              {selectedCategory && (
                <>
                  <ChevronRight className="w-4 h-4" />
                  <span className="text-foreground font-medium">
                    {mockCategories.find(c => c.id === selectedCategory)?.name}
                  </span>
                </>
              )}
              {selectedSubcategory && (
                <>
                  <ChevronRight className="w-4 h-4" />
                  <span className="text-foreground font-medium">
                    {mockCategories
                      .find(c => c.id === selectedCategory)
                      ?.subcategories.find(s => s.id === selectedSubcategory)?.name}
                  </span>
                </>
              )}
            </nav>
          </div>
        </div>

        <div className="max-w-[1500px] mx-auto px-6 py-6">
          <div className="grid grid-cols-12 gap-6">
            {/* Left Sidebar - Category Tree */}
            <div className="col-span-3">
              <Card className="sticky top-6">
                <CategoryTree />
              </Card>
            </div>

            {/* Right Main Content - Enterprise Dashboard */}
            <div className="col-span-9">
              {/* Enterprise Analytics Dashboard */}
              <EnterpriseAnalyticsDashboard />

              {/* Enhanced Filters and Controls */}
              <Card className="mb-6">
                <CardContent className="p-4">
                  <Tabs defaultValue="products" className="w-full">
                    <div className="flex items-center justify-between mb-4">
                      <TabsList>
                        <TabsTrigger value="products">Products</TabsTrigger>
                        <TabsTrigger value="analytics">Analytics</TabsTrigger>
                        <TabsTrigger value="performance">Performance</TabsTrigger>
                        <TabsTrigger value="inventory">Inventory</TabsTrigger>
                      </TabsList>
                      
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => setShowAnalytics(!showAnalytics)}>
                          <BarChart3 className="h-4 w-4 mr-1" />
                          {showAnalytics ? 'Hide' : 'Show'} Charts
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-1" />
                          Export
                        </Button>
                        <Button variant="outline" size="sm">
                          <Settings className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <TabsContent value="products">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4 flex-1">
                          <div className="relative flex-1 max-w-md">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                              placeholder="Search products & categories..."
                              value={searchTerm}
                              onChange={(e) => setSearchTerm(e.target.value)}
                              className="pl-9"
                            />
                          </div>
                          
                          <Select value={sortBy} onValueChange={setSortBy}>
                            <SelectTrigger className="w-48">
                              <SelectValue placeholder="Sort by" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="featured">Featured</SelectItem>
                              <SelectItem value="price-low">Price: Low to High</SelectItem>
                              <SelectItem value="price-high">Price: High to Low</SelectItem>
                              <SelectItem value="rating">Highest Rated</SelectItem>
                              <SelectItem value="revenue">Revenue</SelectItem>
                              <SelectItem value="conversion">Conversion Rate</SelectItem>
                              <SelectItem value="growth">Growth Rate</SelectItem>
                              <SelectItem value="newest">Newest</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div className="flex items-center gap-2">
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
                    </TabsContent>
                    
                    <TabsContent value="analytics">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Card>
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-sm text-muted-foreground">Total Revenue</p>
                                <p className="text-2xl font-bold">${(getTotalMetrics().totalRevenue / 1000000).toFixed(1)}M</p>
                              </div>
                              <DollarSign className="h-8 w-8 text-green-600" />
                            </div>
                            <Progress value={85} className="mt-2" />
                            <p className="text-xs text-muted-foreground mt-1">+12% from last month</p>
                          </CardContent>
                        </Card>
                        
                        <Card>
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-sm text-muted-foreground">Conversion Rate</p>
                                <p className="text-2xl font-bold">{getTotalMetrics().averageConversion.toFixed(1)}%</p>
                              </div>
                              <Target className="h-8 w-8 text-blue-600" />
                            </div>
                            <Progress value={getTotalMetrics().averageConversion * 10} className="mt-2" />
                            <p className="text-xs text-muted-foreground mt-1">+2.1% from last month</p>
                          </CardContent>
                        </Card>
                        
                        <Card>
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-sm text-muted-foreground">Growth Rate</p>
                                <p className="text-2xl font-bold">+{getTotalMetrics().averageGrowth.toFixed(1)}%</p>
                              </div>
                              <TrendingUp className="h-8 w-8 text-purple-600" />
                            </div>
                            <Progress value={Math.max(0, getTotalMetrics().averageGrowth * 2)} className="mt-2" />
                            <p className="text-xs text-muted-foreground mt-1">Above industry average</p>
                          </CardContent>
                        </Card>
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="performance">
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Category Performance Metrics</h3>
                        <div className="space-y-3">
                          {mockCategories.map(category => (
                            <div key={category.id} className="flex items-center justify-between p-3 border rounded-lg">
                              <div className="flex items-center gap-3">
                                <category.icon className="h-5 w-5" />
                                <div>
                                  <p className="font-medium">{category.name}</p>
                                  <p className="text-sm text-muted-foreground">{category.productCount.toLocaleString()} products</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-4">
                                <div className="text-right">
                                  <p className="text-sm font-medium">${(category.revenue / 1000).toFixed(0)}K</p>
                                  <p className="text-xs text-muted-foreground">Revenue</p>
                                </div>
                                <div className="text-right">
                                  <p className="text-sm font-medium">{category.conversionRate.toFixed(1)}%</p>
                                  <p className="text-xs text-muted-foreground">Conversion</p>
                                </div>
                                <div className="text-right">
                                  <p className={`text-sm font-medium ${category.growthRate >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                    {category.growthRate >= 0 ? '+' : ''}{category.growthRate.toFixed(1)}%
                                  </p>
                                  <p className="text-xs text-muted-foreground">Growth</p>
                                </div>
                                <Progress value={category.conversionRate * 10} className="w-20" />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="inventory">
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Inventory Overview</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {mockCategories.map(category => (
                            <Card key={category.id}>
                              <CardContent className="p-4">
                                <div className="flex items-center gap-2 mb-3">
                                  <category.icon className="h-4 w-4" />
                                  <h4 className="font-medium">{category.name}</h4>
                                </div>
                                <div className="space-y-2">
                                  <div className="flex justify-between items-center">
                                    <span className="text-sm text-muted-foreground">In Stock</span>
                                    <Badge variant="secondary">{category.inventory.inStock.toLocaleString()}</Badge>
                                  </div>
                                  <div className="flex justify-between items-center">
                                    <span className="text-sm text-muted-foreground">Low Stock</span>
                                    <Badge variant="outline">{category.inventory.lowStock.toLocaleString()}</Badge>
                                  </div>
                                  <div className="flex justify-between items-center">
                                    <span className="text-sm text-muted-foreground">Out of Stock</span>
                                    <Badge variant="destructive">{category.inventory.outOfStock.toLocaleString()}</Badge>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>

              {/* Products Grid */}
              {selectedCategory || selectedSubcategory ? (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold">
                        {selectedSubcategory 
                          ? mockCategories
                              .find(c => c.id === selectedCategory)
                              ?.subcategories.find(s => s.id === selectedSubcategory)?.name
                          : mockCategories.find(c => c.id === selectedCategory)?.name
                        }
                      </h2>
                      <p className="text-muted-foreground">
                        {getFilteredProducts().length} products found
                      </p>
                    </div>
                  </div>
                  
                  <div className={`grid gap-4 ${
                    viewMode === 'grid' 
                      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                      : 'grid-cols-1'
                  }`}>
                    {getFilteredProducts().map(product => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                  
                  {getFilteredProducts().length === 0 && (
                    <Card className="text-center py-12">
                      <CardContent>
                        <Search className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                        <h3 className="text-lg font-semibold mb-2">No products found</h3>
                        <p className="text-muted-foreground">
                          Try adjusting your search or browse different categories
                        </p>
                      </CardContent>
                    </Card>
                  )}
                </div>
              ) : (
                <Card className="text-center py-12">
                  <CardContent>
                    <Grid3X3 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Select a Category</h3>
                    <p className="text-muted-foreground">
                      Choose a category from the left sidebar to browse products
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}

export default CategoriesEnterprise;