import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import MainEcommerceLayout from "@/components/layout/MainEcommerceLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

import { Star, ShoppingCart, ExternalLink, Home, Grid, List, Filter, Check, Clock, ChevronDown, ChevronUp, Menu } from "lucide-react";
import { cn } from "@/lib/utils";

// Unified categories matching the database structure
const unifiedCategories = [
  { name: "All Categories", slug: "all", icon: "📋", isHot: false },
  { name: "Athletic Shoes", slug: "athletic-shoes", icon: "👟", isHot: false },
  { name: "Leather Shoes", slug: "leather-shoes", icon: "👞", isHot: false },
  { name: "Boots", slug: "boots", icon: "🥾", isHot: false },
  { name: "Loafers", slug: "loafers", icon: "🥿", isHot: false },
  { name: "High Heels", slug: "high-heels", icon: "👠", isHot: false },
  { name: "Sneakers", slug: "sneakers", icon: "👟", isHot: true },
  { name: "Sandals", slug: "sandals", icon: "👡", isHot: false },
  { name: "Backpacks", slug: "backpacks", icon: "🎒", isHot: false },
  { name: "Belts", slug: "belts", icon: "📿", isHot: false },
  { name: "Handbags", slug: "handbags", icon: "👜", isHot: false },
  { name: "Electronics", slug: "electronics", icon: "📱", isHot: true },
  { name: "Fashion", slug: "fashion", icon: "👗", isHot: true },
  { name: "Home & Garden", slug: "home-garden", icon: "🏠", isHot: false },
  { name: "Health & Beauty", slug: "health-beauty", icon: "💄", isHot: true },
  { name: "Sports & Outdoors", slug: "sports-outdoors", icon: "⚽", isHot: false },
];

interface UnifiedProduct {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  brand: string;
  imageUrl: string;
  rating: number;
  reviewCount: number;
  isOnSale: boolean;
  discountPercentage: number;
  sourcePlatform: 'amazon' | 'aliexpress' | 'walmart' | 'aveenix';
  productType: 'affiliate' | 'dropship' | 'multivendor' | 'native';
  affiliateUrl?: string;
  isInStock: boolean;
}

export default function CategoryNavigation() {
  const [location, setLocation] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [categoriesExpanded, setCategoriesExpanded] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [filterTab, setFilterTab] = useState('main');
  const [quickFilters, setQuickFilters] = useState({
    inStock: false,
    onSale: false,
    new: false,
    fourStars: false
  });
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);

  // Extract category from URL params
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const categoryFromUrl = urlParams.get('category') || 'all';
    setSelectedCategory(categoryFromUrl);
  }, [location]);

  // Fetch real products from API
  const { data: apiProducts, isLoading } = useQuery({
    queryKey: ['/api/products', selectedCategory, searchTerm],
    select: (data) => {
      let filtered = data || [];
      if (selectedCategory !== 'all') {
        filtered = filtered.filter((p: any) => p.category.toLowerCase() === selectedCategory.toLowerCase());
      }
      if (searchTerm) {
        filtered = filtered.filter((p: any) => 
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.description?.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }
      return filtered;
    }
  });

  const products = apiProducts || [];

  const handleCategorySelect = (categorySlug: string) => {
    setSelectedCategory(categorySlug);
    const params = new URLSearchParams();
    if (categorySlug !== 'all') params.set('category', categorySlug);
    const newUrl = `/categories${params.toString() ? '?' + params.toString() : ''}`;
    setLocation(newUrl);
  };

  const handleProductClick = (product: UnifiedProduct) => {
    if (product.productType === 'affiliate' && product.affiliateUrl) {
      // Open affiliate link in new tab
      window.open(product.affiliateUrl, '_blank');
    } else {
      // Navigate to AVEENIX product page
      setLocation(`/product/${product.id}`);
    }
  };

  const getPlatformBadge = (platform: string) => {
    const badges = {
      amazon: { name: 'Amazon', color: 'bg-orange-500' },
      aliexpress: { name: 'AliExpress', color: 'bg-red-500' },
      walmart: { name: 'Walmart', color: 'bg-blue-500' },
      aveenix: { name: 'AVEENIX', color: 'bg-yellow-500' }
    };
    return badges[platform] || { name: platform, color: 'bg-gray-500' };
  };

  const selectedCategoryName = unifiedCategories.find(cat => cat.slug === selectedCategory)?.name || 'All Categories';

  return (
    <MainEcommerceLayout showSearch={true} searchValue={searchTerm} onSearchChange={setSearchTerm}>
      {/* Breadcrumb Navigation */}
      <div className="bg-background dark:bg-background border-b border-border dark:border-border px-6 py-3">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground dark:text-muted-foreground">
          <Link href="/" className="hover:text-foreground dark:hover:text-foreground transition-colors">
            <Home className="h-4 w-4" />
          </Link>
          <span>›</span>
          <Link href="/shop" className="hover:text-foreground dark:hover:text-foreground transition-colors">
            Shop
          </Link>
          <span>›</span>
          <span className="text-foreground dark:text-foreground font-medium">All Categories</span>
        </div>
      </div>
      
      {/* Sorting and View Controls */}
      <div className="bg-background dark:bg-background border-b border-border dark:border-border px-4 md:px-6 py-3">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          {/* Quick Filters */}
          <div className="flex flex-wrap items-center gap-2 md:gap-3">
            <span className="text-sm font-medium text-foreground dark:text-foreground hidden md:inline">Quick Filters:</span>
            
            <button
              onClick={() => setQuickFilters(prev => ({ ...prev, inStock: !prev.inStock }))}
              className={cn(
                "flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-sm border transition-colors",
                quickFilters.inStock 
                  ? "bg-green-100 dark:bg-green-900 border-green-300 dark:border-green-600 text-green-800 dark:text-green-200"
                  : "bg-background dark:bg-background border-border dark:border-border text-foreground dark:text-foreground hover:bg-muted dark:hover:bg-muted"
              )}
            >
              <Check className="h-3 w-3" />
              <span className="hidden sm:inline">In Stock</span>
              <span className="sm:hidden">Stock</span>
            </button>
            
            <button
              onClick={() => setQuickFilters(prev => ({ ...prev, onSale: !prev.onSale }))}
              className={cn(
                "flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-sm border transition-colors",
                quickFilters.onSale 
                  ? "text-black border-transparent" 
                  : "bg-background dark:bg-background border-border dark:border-border text-foreground dark:text-foreground hover:bg-muted dark:hover:bg-muted"
              )}
              style={{
                backgroundColor: quickFilters.onSale ? 'var(--primary-color)' : 'transparent'
              }}
            >
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: quickFilters.onSale ? 'black' : 'var(--primary-color)' }}></span>
              <span className="hidden sm:inline">On Sale</span>
              <span className="sm:hidden">Sale</span>
            </button>
            
            <button
              onClick={() => setQuickFilters(prev => ({ ...prev, new: !prev.new }))}
              className={cn(
                "flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-sm border transition-colors",
                quickFilters.new 
                  ? "bg-blue-100 dark:bg-blue-900 border-blue-300 dark:border-blue-600 text-blue-800 dark:text-blue-200"
                  : "bg-background dark:bg-background border-border dark:border-border text-foreground dark:text-foreground hover:bg-muted dark:hover:bg-muted"
              )}
            >
              <Clock className="h-3 w-3" />
              New
            </button>
            
            <button
              onClick={() => setQuickFilters(prev => ({ ...prev, fourStars: !prev.fourStars }))}
              className={cn(
                "flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-sm border transition-colors",
                quickFilters.fourStars 
                  ? "bg-yellow-100 dark:bg-yellow-900 border-yellow-300 dark:border-yellow-600 text-yellow-800 dark:text-yellow-200"
                  : "bg-background dark:bg-background border-border dark:border-border text-foreground dark:text-foreground hover:bg-muted dark:hover:bg-muted"
              )}
            >
              <Star className="h-3 w-3" />
              <span className="hidden sm:inline">4+ Stars</span>
              <span className="sm:hidden">4+★</span>
            </button>
          </div>
          
          {/* Sorting and view controls */}
          <div className="flex items-center gap-2">
            <select className="border border-border dark:border-border rounded-lg px-3 py-1.5 text-sm bg-background dark:bg-background text-foreground dark:text-foreground">
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Customer Rating</option>
              <option value="newest">Newest</option>
            </select>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-1.5 px-2.5"
            >
              <Filter className="h-4 w-4" />
              <span className="hidden sm:inline">Filters</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="p-2"
              style={{
                backgroundColor: 'var(--primary-color)',
                color: 'black',
                borderColor: 'var(--primary-color)'
              }}
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="p-2"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
      
      <div className="flex min-h-screen bg-background">
        {/* Advanced Filters Panel */}
        {showFilters && (
          <div className="w-full md:w-80 bg-card dark:bg-card border-r border-border dark:border-border p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                <span className="font-semibold text-foreground dark:text-foreground">Filters</span>
              </div>
              <button
                onClick={() => setShowFilters(false)}
                className="text-muted-foreground dark:text-muted-foreground hover:text-foreground dark:hover:text-foreground transition-colors"
              >
                Clear All
              </button>
            </div>
            
            {/* Filter Tabs */}
            <div className="flex bg-muted dark:bg-muted rounded-lg p-1 mb-4">
              <button
                onClick={() => setFilterTab('main')}
                className={cn(
                  "flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors",
                  filterTab === 'main' 
                    ? "bg-background dark:bg-background text-foreground dark:text-foreground shadow-sm" 
                    : "text-muted-foreground dark:text-muted-foreground hover:text-foreground dark:hover:text-foreground"
                )}
              >
                Main
              </button>
              <button
                onClick={() => setFilterTab('advanced')}
                className={cn(
                  "flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors",
                  filterTab === 'advanced' 
                    ? "bg-background dark:bg-background text-foreground dark:text-foreground shadow-sm" 
                    : "text-muted-foreground dark:text-muted-foreground hover:text-foreground dark:hover:text-foreground"
                )}
              >
                Advanced
              </button>
            </div>
            
            {/* Price Range */}
            <div className="mb-4">
              <h3 className="font-medium mb-3 text-foreground dark:text-foreground">Price Range</h3>
              <div className="space-y-2">
                <div className="relative">
                  <div className="h-2 bg-muted dark:bg-muted rounded-full">
                    <div 
                      className="h-2 rounded-full"
                      style={{ 
                        backgroundColor: 'var(--primary-color)',
                        width: `${(priceRange[1] / 1000) * 100}%`
                      }}
                    ></div>
                  </div>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground dark:text-muted-foreground">
                  <span>$0</span>
                  <span>$1000</span>
                </div>
              </div>
            </div>
            
            {/* Brands */}
            <div className="mb-4">
              <h3 className="font-medium mb-3 text-foreground dark:text-foreground">Brands</h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {[
                  { name: 'All Brands', count: 20 },
                  { name: 'TechSound', count: 1 },
                  { name: 'FitTech', count: 1 },
                  { name: 'ComfortSeating', count: 1 },
                  { name: 'BrewMaster', count: 1 },
                  { name: 'ChefPro', count: 1 },
                  { name: 'CottonCraft', count: 1 }
                ].map((brand) => (
                  <div key={brand.name} className="flex items-center justify-between">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand.name)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedBrands([...selectedBrands, brand.name]);
                          } else {
                            setSelectedBrands(selectedBrands.filter(b => b !== brand.name));
                          }
                        }}
                        className="rounded border-border dark:border-border accent-[var(--primary-color)]"
                      />
                      <span className="text-sm text-foreground dark:text-foreground">{brand.name}</span>
                    </label>
                    <span className="text-xs text-muted-foreground dark:text-muted-foreground">{brand.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        
        {/* Sidebar Navigation */}
        <div className="w-64 bg-card dark:bg-card border-r border-border dark:border-border hidden md:block">
          <div className="p-2 border-b border-border dark:border-border">
            <button
              onClick={() => setCategoriesExpanded(!categoriesExpanded)}
              className="w-full flex items-center justify-between gap-2 p-3 rounded-lg text-left transition-colors text-black font-semibold"
              style={{ backgroundColor: 'var(--primary-color)' }}
              title={categoriesExpanded ? "Collapse categories" : "Expand categories"}
            >
              <div className="flex items-center gap-2">
                <Menu className="h-4 w-4" />
                <span className="font-semibold text-sm">
                  All Categories
                </span>
              </div>
              {categoriesExpanded ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
          </div>

          {categoriesExpanded && (
            <div className="border-b border-border dark:border-border">
              <div className="p-2 space-y-1 max-h-64 overflow-y-auto bg-background dark:bg-background">
                {/* Show first 6 categories by default, all when expanded */}
                {unifiedCategories
                  .filter(category => category.slug !== 'all' && category.name !== 'All Categories')
                  .slice(0, 6)
                  .map((category) => (
                    <button
                      key={category.slug}
                      onClick={() => handleCategorySelect(category.slug)}
                      className={cn(
                        "w-full flex items-center gap-2 p-2.5 rounded-lg text-left transition-colors hover:bg-muted dark:hover:bg-muted",
                        selectedCategory === category.slug 
                          ? "text-black font-medium" 
                          : "text-foreground dark:text-foreground"
                      )}
                      style={{
                        backgroundColor: selectedCategory === category.slug ? 'var(--primary-color)' : 'transparent'
                      }}
                    >
                      <span className="text-lg">{category.icon}</span>
                      <span className="flex-1 text-sm font-medium">
                        {category.name}
                      </span>
                      {category.isHot && (
                        <Badge 
                          variant="destructive" 
                          className="text-xs px-1.5 py-0.5"
                          style={{ backgroundColor: 'var(--primary-color)', color: 'black' }}
                        >
                          Hot
                        </Badge>
                      )}
                    </button>
                  ))}
              </div>
            </div>
          )}
        </div>
        
        {/* Separate Filters Container - Adjacent to Categories */}
        <div className="w-64 bg-card dark:bg-card border-r border-border dark:border-border hidden md:block">
          {/* Filters Section */}
          <div className="p-4 border-b border-border dark:border-border">
            {/* Filters Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-foreground dark:text-foreground" />
                <span className="text-sm font-medium text-foreground dark:text-foreground">Filters</span>
              </div>
              <button 
                onClick={() => {
                  setQuickFilters({ inStock: false, onSale: false, new: false, fourStars: false });
                  setPriceRange([0, 1000]);
                  setSelectedBrands([]);
                }}
                className="text-xs text-muted-foreground dark:text-muted-foreground hover:text-foreground dark:hover:text-foreground"
              >
                Clear All
              </button>
            </div>

            {/* Filter Tabs */}
            <div className="flex rounded-lg bg-muted dark:bg-muted p-1 mb-4">
              <button
                onClick={() => setFilterTab('main')}
                className={cn(
                  "flex-1 px-3 py-1.5 text-xs font-medium rounded-md transition-colors",
                  filterTab === 'main'
                    ? "bg-background dark:bg-background text-foreground dark:text-foreground shadow-sm"
                    : "text-muted-foreground dark:text-muted-foreground hover:text-foreground dark:hover:text-foreground"
                )}
              >
                Main
              </button>
              <button
                onClick={() => setFilterTab('advanced')}
                className={cn(
                  "flex-1 px-3 py-1.5 text-xs font-medium rounded-md transition-colors",
                  filterTab === 'advanced'
                    ? "bg-background dark:bg-background text-foreground dark:text-foreground shadow-sm"
                    : "text-muted-foreground dark:text-muted-foreground hover:text-foreground dark:hover:text-foreground"
                )}
              >
                Advanced
              </button>
            </div>

            {/* Filter Content */}
            {filterTab === 'main' && (
              <div className="space-y-4">
                {/* Price Range */}
                <div>
                  <h3 className="text-sm font-medium text-foreground dark:text-foreground mb-2">Price Range</h3>
                  <div className="px-1">
                    <div className="relative">
                      <div className="h-2 rounded-full" style={{ backgroundColor: 'var(--primary-color)' }}></div>
                      <div className="absolute left-0 top-0 h-2 w-4 rounded-full bg-white dark:bg-gray-800 border-2" style={{ borderColor: 'var(--primary-color)' }}></div>
                      <div className="absolute right-0 top-0 h-2 w-4 rounded-full bg-white dark:bg-gray-800 border-2" style={{ borderColor: 'var(--primary-color)' }}></div>
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-muted-foreground dark:text-muted-foreground">
                      <span>${priceRange[0]}</span>
                      <span>${priceRange[1]}</span>
                    </div>
                  </div>
                </div>

                {/* Brands */}
                <div>
                  <h3 className="text-sm font-medium text-foreground dark:text-foreground mb-2">Brands</h3>
                  <div className="space-y-2">
                    {[
                      { name: 'All Brands', count: 20 },
                      { name: 'TechSound', count: 1 },
                      { name: 'FitTech', count: 1 },
                      { name: 'ComfortSeating', count: 1 },
                      { name: 'BrewMaster', count: 1 },
                      { name: 'ChefPro', count: 1 },
                      { name: 'CottonCraft', count: 1 }
                    ].map((brand) => (
                      <div key={brand.name} className="flex items-center justify-between">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedBrands.includes(brand.name)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedBrands([...selectedBrands, brand.name]);
                              } else {
                                setSelectedBrands(selectedBrands.filter(b => b !== brand.name));
                              }
                            }}
                            className="rounded border-border dark:border-border accent-[var(--primary-color)]"
                          />
                          <span className="text-sm text-foreground dark:text-foreground">{brand.name}</span>
                        </label>
                        <span className="text-xs text-muted-foreground dark:text-muted-foreground">{brand.count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {filterTab === 'advanced' && (
              <div className="space-y-4">
                <div className="text-sm text-muted-foreground dark:text-muted-foreground">
                  Advanced filtering options coming soon...
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Quick Filters - Always visible at top */}
          <div className="border-b border-border dark:border-border bg-card dark:bg-card p-4">
            <div className="flex items-center gap-4 flex-wrap">
              <span className="text-sm font-medium text-foreground dark:text-foreground">Quick Filters:</span>
              
              <button
                onClick={() => setQuickFilters(prev => ({ ...prev, inStock: !prev.inStock }))}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors border",
                  quickFilters.inStock
                    ? "bg-green-100 dark:bg-green-900/30 border-green-300 dark:border-green-700 text-green-800 dark:text-green-300"
                    : "bg-background dark:bg-background border-border dark:border-border text-muted-foreground dark:text-muted-foreground hover:bg-muted dark:hover:bg-muted"
                )}
              >
                {quickFilters.inStock ? (
                  <Check className="h-3 w-3" />
                ) : (
                  <div className="h-3 w-3 rounded-full border border-current" />
                )}
                In Stock
              </button>
              
              <button
                onClick={() => setQuickFilters(prev => ({ ...prev, onSale: !prev.onSale }))}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors border",
                  quickFilters.onSale
                    ? "border-orange-300 dark:border-orange-700 text-black"
                    : "bg-background dark:bg-background border-border dark:border-border text-muted-foreground dark:text-muted-foreground hover:bg-muted dark:hover:bg-muted"
                )}
                style={{
                  backgroundColor: quickFilters.onSale ? 'var(--primary-color)' : '',
                  color: quickFilters.onSale ? 'black' : ''
                }}
              >
                {quickFilters.onSale ? (
                  <div className="h-3 w-3 rounded-full bg-current" />
                ) : (
                  <div className="h-3 w-3 rounded-full border border-current" />
                )}
                On Sale
              </button>
              
              <button
                onClick={() => setQuickFilters(prev => ({ ...prev, new: !prev.new }))}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors border",
                  quickFilters.new
                    ? "bg-blue-100 dark:bg-blue-900/30 border-blue-300 dark:border-blue-700 text-blue-800 dark:text-blue-300"
                    : "bg-background dark:bg-background border-border dark:border-border text-muted-foreground dark:text-muted-foreground hover:bg-muted dark:hover:bg-muted"
                )}
              >
                <div className="h-3 w-3 rounded-full border border-current" />
                New
              </button>
              
              <button
                onClick={() => setQuickFilters(prev => ({ ...prev, fourStars: !prev.fourStars }))}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors border",
                  quickFilters.fourStars
                    ? "bg-yellow-100 dark:bg-yellow-900/30 border-yellow-300 dark:border-yellow-700 text-yellow-800 dark:text-yellow-300"
                    : "bg-background dark:bg-background border-border dark:border-border text-muted-foreground dark:text-muted-foreground hover:bg-muted dark:hover:bg-muted"
                )}
              >
                <Star className="h-3 w-3" fill={quickFilters.fourStars ? "currentColor" : "none"} />
                4+ Stars
              </button>
            </div>
          </div>
          
          {/* Header */}
          <div className="border-b border-border dark:border-border bg-card dark:bg-card p-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-foreground dark:text-foreground">{selectedCategoryName}</h1>
                <p className="text-sm text-muted-foreground dark:text-muted-foreground">
                  {products.length} products
                </p>
              </div>
            </div>
          </div>

          {/* Mobile Category Selector */}
          <div className="md:hidden border-b border-border dark:border-border p-4">
            <select 
              value={selectedCategory}
              onChange={(e) => handleCategorySelect(e.target.value)}
              className="w-full border border-border dark:border-border rounded-lg px-3 py-2 text-sm bg-background dark:bg-background text-foreground dark:text-foreground"
            >
              <option value="all">All Categories</option>
              {unifiedCategories.filter(cat => cat.slug !== 'all').map((category) => (
                <option key={category.slug} value={category.slug}>
                  {category.icon} {category.name} {category.isHot ? '🔥' : ''}
                </option>
              ))}
            </select>
          </div>

          {/* Products Grid */}
          <div className="flex-1 p-4 md:p-6">
            {isLoading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-6">
                {Array.from({ length: 8 }).map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <div className="aspect-square bg-muted dark:bg-muted"></div>
                    <CardContent className="p-3 md:p-4">
                      <div className="h-3 md:h-4 bg-muted dark:bg-muted rounded mb-2"></div>
                      <div className="h-2 md:h-3 bg-muted dark:bg-muted rounded mb-2"></div>
                      <div className="h-2 md:h-3 bg-muted dark:bg-muted rounded w-1/2"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-6">
                {products.map((product) => {
                  const platformBadge = getPlatformBadge(product.sourcePlatform);
                  const isAffiliate = product.productType === 'affiliate';
                  
                  return (
                    <Card 
                      key={product.id} 
                      className="group cursor-pointer hover:shadow-lg dark:hover:shadow-xl transition-all duration-200 bg-card dark:bg-card border-border dark:border-border"
                      onClick={() => handleProductClick(product)}
                    >
                      <div className="aspect-square relative overflow-hidden">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                        />
                        {product.isOnSale && (
                          <Badge className="absolute top-1.5 left-1.5 md:top-2 md:left-2 bg-red-500 text-white text-xs px-1.5 py-0.5">
                            -{product.discountPercentage}%
                          </Badge>
                        )}
                        <Badge 
                          className={cn("absolute top-1.5 right-1.5 md:top-2 md:right-2 text-white text-xs px-1.5 py-0.5", platformBadge.color)}
                        >
                          {platformBadge.name}
                        </Badge>
                        {isAffiliate && (
                          <div className="absolute bottom-1.5 right-1.5 md:bottom-2 md:right-2">
                            <ExternalLink className="h-3 w-3 md:h-4 md:w-4 text-white bg-black/50 rounded p-0.5 md:p-1" />
                          </div>
                        )}
                      </div>
                      
                      <CardContent className="p-3 md:p-4">
                        <h3 className="font-medium text-xs md:text-sm text-foreground dark:text-foreground line-clamp-2 mb-2">
                          {product.name}
                        </h3>
                        
                        <div className="flex items-center gap-1 mb-2">
                          <div className="flex">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={cn(
                                  "h-2.5 w-2.5 md:h-3 md:w-3",
                                  i < Math.floor(product.rating) 
                                    ? "fill-yellow-400 text-yellow-400" 
                                    : "text-gray-300 dark:text-gray-600"
                                )}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-muted-foreground dark:text-muted-foreground">
                            ({product.reviewCount})
                          </span>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-2">
                            <span className="font-bold text-xs md:text-sm text-foreground dark:text-foreground">
                              ${product.price}
                            </span>
                            {product.originalPrice && (
                              <span className="text-xs text-muted-foreground dark:text-muted-foreground line-through">
                                ${product.originalPrice}
                              </span>
                            )}
                          </div>
                          
                          {!isAffiliate && product.isInStock && (
                            <Button 
                              size="sm" 
                              variant="outline"
                              style={{
                                backgroundColor: 'var(--primary-color)',
                                color: 'black',
                                borderColor: 'var(--primary-color)'
                              }}
                              className="p-1.5 md:p-2"
                            >
                              <ShoppingCart className="h-3 w-3" />
                            </Button>
                          )}
                        </div>

                        <div className="mt-1.5 md:mt-2 text-xs text-muted-foreground dark:text-muted-foreground">
                          {product.brand} • {product.productType}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-16 md:py-24">
                <div className="text-4xl md:text-6xl mb-4">📦</div>
                <h3 className="text-lg md:text-xl font-semibold text-foreground dark:text-foreground mb-2">No products found</h3>
                <p className="text-muted-foreground dark:text-muted-foreground max-w-md mx-auto">
                  {searchTerm 
                    ? `No products match "${searchTerm}" in ${selectedCategoryName}`
                    : `No products available in ${selectedCategoryName}`
                  }
                </p>
                {searchTerm && (
                  <Button 
                    variant="outline" 
                    className="mt-4"
                    onClick={() => setSearchTerm("")}
                    style={{
                      backgroundColor: 'var(--primary-color)',
                      color: 'black',
                      borderColor: 'var(--primary-color)'
                    }}
                  >
                    Clear search
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}