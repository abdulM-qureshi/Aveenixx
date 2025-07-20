import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import MainEcommerceLayout from "@/components/layout/MainEcommerceLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

import { Search, Menu, Star, ShoppingCart, ExternalLink, Home, Grid, List, Filter, Check, Clock, X } from "lucide-react";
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

  // Mock products data for now
  const mockProducts: UnifiedProduct[] = [
    {
      id: "1",
      name: "iPhone 15 Pro Max",
      description: "Latest Apple smartphone with advanced features",
      price: 1199,
      originalPrice: 1299,
      category: "Electronics",
      brand: "Apple",
      imageUrl: "https://images.unsplash.com/photo-1592921870789-04563d55041c?w=400",
      rating: 4.8,
      reviewCount: 2456,
      isOnSale: true,
      discountPercentage: 8,
      sourcePlatform: 'amazon',
      productType: 'affiliate',
      affiliateUrl: "https://amazon.com/iphone15",
      isInStock: true
    },
    {
      id: "2", 
      name: "Samsung Galaxy S24 Ultra",
      description: "Premium Android smartphone with S Pen",
      price: 999,
      category: "Electronics",
      brand: "Samsung", 
      imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
      rating: 4.7,
      reviewCount: 1876,
      isOnSale: false,
      discountPercentage: 0,
      sourcePlatform: 'aveenix',
      productType: 'native',
      isInStock: true
    }
  ];

  // Filter products by category and search term
  const products = (() => {
    let filtered = mockProducts;
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase());
    }
    if (searchTerm) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    return filtered;
  })();

  const isLoading = false;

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
      <div className="bg-background border-b px-6 py-3">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground transition-colors">
            <Home className="h-4 w-4" />
          </Link>
          <span>›</span>
          <Link href="/shop" className="hover:text-foreground transition-colors">
            Shop
          </Link>
          <span>›</span>
          <span className="text-foreground font-medium">All Categories</span>
        </div>
      </div>
      
      {/* Sorting and View Controls */}
      <div className="bg-background border-b px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Quick Filters on the left */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-foreground">Quick Filters:</span>
            
            <button
              onClick={() => setQuickFilters(prev => ({ ...prev, inStock: !prev.inStock }))}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-full text-sm border transition-colors",
                quickFilters.inStock 
                  ? "bg-green-100 border-green-300 text-green-800"
                  : "bg-background border-gray-300 text-foreground hover:bg-muted"
              )}
            >
              <Check className="h-3 w-3" />
              In Stock
            </button>
            
            <button
              onClick={() => setQuickFilters(prev => ({ ...prev, onSale: !prev.onSale }))}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-full text-sm border transition-colors",
                quickFilters.onSale 
                  ? "text-black border-transparent" 
                  : "bg-background border-gray-300 text-foreground hover:bg-muted"
              )}
              style={{
                backgroundColor: quickFilters.onSale ? 'var(--primary-color)' : 'transparent'
              }}
            >
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: quickFilters.onSale ? 'black' : 'var(--primary-color)' }}></span>
              On Sale
            </button>
            
            <button
              onClick={() => setQuickFilters(prev => ({ ...prev, new: !prev.new }))}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-full text-sm border transition-colors",
                quickFilters.new 
                  ? "bg-blue-100 border-blue-300 text-blue-800"
                  : "bg-background border-gray-300 text-foreground hover:bg-muted"
              )}
            >
              <Clock className="h-3 w-3" />
              New
            </button>
            
            <button
              onClick={() => setQuickFilters(prev => ({ ...prev, fourStars: !prev.fourStars }))}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-full text-sm border transition-colors",
                quickFilters.fourStars 
                  ? "bg-yellow-100 border-yellow-300 text-yellow-800"
                  : "bg-background border-gray-300 text-foreground hover:bg-muted"
              )}
            >
              <Star className="h-3 w-3" />
              4+ Stars
            </button>
          </div>
          
          {/* Sorting and view controls on the right */}
          <div className="flex items-center gap-4">
            <select className="border rounded-lg px-4 py-2 text-sm bg-background">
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
              className="flex items-center gap-2 px-3"
            >
              <Filter className="h-4 w-4" />
              Filters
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
          <div className="w-80 bg-card border-r p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                <span className="font-semibold">Filters</span>
              </div>
              <button
                onClick={() => setShowFilters(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                Clear All
              </button>
            </div>
            
            {/* Filter Tabs */}
            <div className="flex bg-muted rounded-lg p-1 mb-6">
              <button
                onClick={() => setFilterTab('main')}
                className={cn(
                  "flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors",
                  filterTab === 'main' 
                    ? "bg-background text-foreground shadow-sm" 
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                Main
              </button>
              <button
                onClick={() => setFilterTab('advanced')}
                className={cn(
                  "flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors",
                  filterTab === 'advanced' 
                    ? "bg-background text-foreground shadow-sm" 
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                Advanced
              </button>
            </div>
            
            {/* Price Range */}
            <div className="mb-6">
              <h3 className="font-medium mb-3">Price Range</h3>
              <div className="space-y-3">
                <div className="relative">
                  <div className="h-2 bg-muted rounded-full">
                    <div 
                      className="h-2 rounded-full"
                      style={{ 
                        backgroundColor: 'var(--primary-color)',
                        width: `${(priceRange[1] / 1000) * 100}%`
                      }}
                    ></div>
                  </div>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>$0</span>
                  <span>$1000</span>
                </div>
              </div>
            </div>
            
            {/* Brands */}
            <div className="mb-6">
              <h3 className="font-medium mb-3">Brands</h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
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
                        className="rounded border-gray-300"
                      />
                      <span className="text-sm">{brand.name}</span>
                    </label>
                    <span className="text-xs text-muted-foreground">{brand.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        
        {/* Sidebar Navigation */}
        <div className={cn(
          "bg-card border-r transition-all duration-300",
          sidebarOpen ? "w-80" : "w-16"
        )}>
          <div className="p-2 border-b">
            <div className="mb-3">
              <button
                onClick={() => {
                  if (sidebarOpen) {
                    handleCategorySelect('all');
                  } else {
                    setSidebarOpen(true);
                  }
                }}
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors",
                  selectedCategory === 'all' 
                    ? "text-black font-semibold" 
                    : "text-foreground hover:bg-muted"
                )}
                style={{
                  backgroundColor: selectedCategory === 'all' ? 'var(--primary-color)' : 'transparent'
                }}
              >
                <Menu className="h-4 w-4" />
                {sidebarOpen && (
                  <span className="flex-1 font-semibold">
                    Categories
                  </span>
                )}
              </button>
            </div>
          </div>

          <div className="h-[calc(100vh-180px)] overflow-y-auto">
            <div className="p-2">
              {unifiedCategories.filter(category => category.slug !== 'all' && category.name !== 'All Categories').map((category) => (
                <button
                  key={category.slug}
                  onClick={() => handleCategorySelect(category.slug)}
                  className={cn(
                    "w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors hover:bg-muted",
                    selectedCategory === category.slug ? "bg-primary text-primary-foreground" : "text-foreground"
                  )}
                >
                  <span className="text-lg">{category.icon}</span>
                  {sidebarOpen && (
                    <>
                      <span className="flex-1 text-sm font-medium">
                        {category.name}
                      </span>
                      {category.isHot && (
                        <Badge variant="destructive" className="text-xs">
                          Hot
                        </Badge>
                      )}
                    </>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <div className="border-b bg-card p-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">{selectedCategoryName}</h1>
                <p className="text-sm text-muted-foreground">
                  {products.length} products from Amazon, AliExpress, Walmart, and AVEENIX
                </p>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span>Amazon: {products.filter(p => p.sourcePlatform === 'amazon').length}</span>
                  <span>•</span>
                  <span>AliExpress: {products.filter(p => p.sourcePlatform === 'aliexpress').length}</span>
                  <span>•</span>
                  <span>Walmart: {products.filter(p => p.sourcePlatform === 'walmart').length}</span>
                  <span>•</span>
                  <span>AVEENIX: {products.filter(p => p.sourcePlatform === 'aveenix').length}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1 p-6">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {Array.from({ length: 8 }).map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <div className="aspect-square bg-muted"></div>
                    <CardContent className="p-4">
                      <div className="h-4 bg-muted rounded mb-2"></div>
                      <div className="h-3 bg-muted rounded mb-2"></div>
                      <div className="h-3 bg-muted rounded w-1/2"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product) => {
                  const platformBadge = getPlatformBadge(product.sourcePlatform);
                  const isAffiliate = product.productType === 'affiliate';
                  
                  return (
                    <Card 
                      key={product.id} 
                      className="group cursor-pointer hover:shadow-lg transition-all duration-200"
                      onClick={() => handleProductClick(product)}
                    >
                      <div className="aspect-square relative overflow-hidden">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                        />
                        {product.isOnSale && (
                          <Badge className="absolute top-2 left-2 bg-red-500">
                            -{product.discountPercentage}%
                          </Badge>
                        )}
                        <Badge 
                          className={cn("absolute top-2 right-2 text-white", platformBadge.color)}
                        >
                          {platformBadge.name}
                        </Badge>
                        {isAffiliate && (
                          <div className="absolute bottom-2 right-2">
                            <ExternalLink className="h-4 w-4 text-white bg-black/50 rounded p-1" />
                          </div>
                        )}
                      </div>
                      
                      <CardContent className="p-4">
                        <h3 className="font-medium text-sm text-foreground line-clamp-2 mb-2">
                          {product.name}
                        </h3>
                        
                        <div className="flex items-center gap-1 mb-2">
                          <div className="flex">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={cn(
                                  "h-3 w-3",
                                  i < Math.floor(product.rating) 
                                    ? "fill-yellow-400 text-yellow-400" 
                                    : "text-gray-300"
                                )}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-muted-foreground">
                            ({product.reviewCount})
                          </span>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-foreground">
                              ${product.price}
                            </span>
                            {product.originalPrice && (
                              <span className="text-sm text-muted-foreground line-through">
                                ${product.originalPrice}
                              </span>
                            )}
                          </div>
                          
                          {!isAffiliate && product.isInStock && (
                            <Button size="sm" variant="outline">
                              <ShoppingCart className="h-3 w-3" />
                            </Button>
                          )}
                        </div>

                        <div className="mt-2 text-xs text-muted-foreground">
                          {product.brand} • {product.productType}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📦</div>
                <h3 className="text-lg font-semibold text-foreground mb-2">No products found</h3>
                <p className="text-muted-foreground">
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