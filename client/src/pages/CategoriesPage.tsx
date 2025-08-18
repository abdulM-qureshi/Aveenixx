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
  const [displayedProducts, setDisplayedProducts] = useState(12);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isSwitchingCategory, setIsSwitchingCategory] = useState(false);
  
  // Filter states
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 0]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [ratingFilter, setRatingFilter] = useState(0);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  
  // Category-specific filter states
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [selectedSpecifications, setSelectedSpecifications] = useState<string[]>([]);

  // Simplified color swatches
  const colorSwatches: Record<string, string> = {
    'Black': '#000000',
    'White': '#FFFFFF',
    'Red': '#DC2626',
    'Blue': '#2563EB',
    'Green': '#059669',
    'Yellow': '#FBBF24',
    'Pink': '#EC4899',
    'Gray': '#6B7280',
    'Brown': '#92400E',
    'Purple': '#7C3AED',
    'Navy': '#1E3A8A',
    'Beige': '#FEF3C7',
    'Gold': '#F59E0B',
    'Silver': '#9CA3AF',
    'Rose Gold': '#F97316'
  };

  // Get category-specific filters based on selected category
  const getCategoryFilters = () => {
    const categoryName = categories.find(cat => cat.id === selectedCategory)?.name?.toLowerCase() || '';
    
    // Fashion categories
    if (categoryName.includes('fashion') || categoryName.includes('clothing') || categoryName.includes('apparel')) {
      return {
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Black', 'White', 'Red', 'Blue', 'Gray', 'Navy', 'Brown', 'Green'],
        materials: ['Cotton', 'Polyester', 'Wool', 'Silk', 'Linen', 'Denim'],
        specifications: []
      };
    }
    
    // Electronics categories  
    if (categoryName.includes('electronics') || categoryName.includes('tech') || categoryName.includes('computer')) {
      return {
        sizes: [],
        colors: ['Black', 'White', 'Silver', 'Gray', 'Blue', 'Red'],
        materials: [],
        specifications: ['Wireless', 'Bluetooth', '4K', 'USB-C', 'Fast Charging', 'Water Resistant']
      };
    }
    
    // Home categories
    if (categoryName.includes('home') || categoryName.includes('furniture') || categoryName.includes('decor')) {
      return {
        sizes: ['Small', 'Medium', 'Large', 'XL'],
        colors: ['White', 'Black', 'Brown', 'Gray', 'Beige', 'Blue', 'Green'],
        materials: ['Wood', 'Metal', 'Plastic', 'Glass', 'Fabric', 'Leather'],
        specifications: []
      };
    }
    
    // Default - no filters
    return {
      sizes: [],
      colors: [],
      materials: [],
      specifications: []
    };
  };

  // Data fetching
  const { data: categories = [] } = useQuery({ queryKey: ['/api/categories'] });
  const { data: products = [] } = useQuery({ queryKey: ['/api/products'] });

  // Computed values
  const availableBrands = useMemo(() => {
    const brands = [...new Set(products.map((p: any) => p.brand).filter(Boolean))];
    return brands.sort();
  }, [products]);

  const realPriceRange = useMemo(() => {
    if (products.length === 0) return [0, 1000];
    const prices = products.map((p: any) => p.price);
    return [Math.floor(Math.min(...prices)), Math.ceil(Math.max(...prices))];
  }, [products]);

  const availableRatings = [1, 2, 3, 4, 5];

  // Initialize price range when products are loaded
  useEffect(() => {
    if (products.length > 0 && priceRange[0] === 0 && priceRange[1] === 0) {
      setPriceRange(realPriceRange as [number, number]);
    }
  }, [products, realPriceRange, priceRange]);

  // Filter products
  const filteredProducts = useMemo(() => {
    let filtered = products;

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter((product: any) =>
        product.categoryId === selectedCategory ||
        (selectedSubcategory && product.subcategoryId === selectedSubcategory)
      );
    }

    // Price filter
    filtered = filtered.filter((product: any) =>
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    // Brand filter
    if (selectedBrands.length > 0) {
      filtered = filtered.filter((product: any) =>
        selectedBrands.includes(product.brand)
      );
    }

    // Rating filter
    if (ratingFilter > 0) {
      filtered = filtered.filter((product: any) =>
        product.averageRating >= ratingFilter
      );
    }

    // Category-specific filters
    const categoryFilters = getCategoryFilters();
    
    if (selectedSizes.length > 0) {
      filtered = filtered.filter((product: any) => {
        const productText = `${product.name} ${product.description}`.toLowerCase();
        return selectedSizes.some(size => 
          productText.includes(size.toLowerCase()) ||
          productText.includes(`size ${size.toLowerCase()}`)
        );
      });
    }

    if (selectedColors.length > 0) {
      filtered = filtered.filter((product: any) => {
        const productText = `${product.name} ${product.description}`.toLowerCase();
        return selectedColors.some(color => 
          productText.includes(color.toLowerCase())
        );
      });
    }

    if (selectedMaterials.length > 0) {
      filtered = filtered.filter((product: any) => {
        const productText = `${product.name} ${product.description}`.toLowerCase();
        return selectedMaterials.some(material => 
          productText.includes(material.toLowerCase())
        );
      });
    }

    if (selectedSpecifications.length > 0) {
      filtered = filtered.filter((product: any) => {
        const productText = `${product.name} ${product.description}`.toLowerCase();
        return selectedSpecifications.some(spec => 
          productText.includes(spec.toLowerCase())
        );
      });
    }

    // Sort products
    switch (sortBy) {
      case 'price-low':
        return filtered.sort((a: any, b: any) => a.price - b.price);
      case 'price-high':
        return filtered.sort((a: any, b: any) => b.price - a.price);
      case 'rating':
        return filtered.sort((a: any, b: any) => (b.averageRating || 0) - (a.averageRating || 0));
      case 'newest':
        return filtered.sort((a: any, b: any) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
      default:
        return filtered;
    }
  }, [products, selectedCategory, selectedSubcategory, priceRange, selectedBrands, ratingFilter, selectedSizes, selectedColors, selectedMaterials, selectedSpecifications, sortBy]);

  // Active filters count
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (selectedBrands.length > 0) count += selectedBrands.length;
    if (ratingFilter > 0) count += 1;
    if (selectedSizes.length > 0) count += selectedSizes.length;
    if (selectedColors.length > 0) count += selectedColors.length;
    if (selectedMaterials.length > 0) count += selectedMaterials.length;
    if (selectedSpecifications.length > 0) count += selectedSpecifications.length;
    if (priceRange[0] !== realPriceRange[0] || priceRange[1] !== realPriceRange[1]) count += 1;
    return count;
  }, [selectedBrands, ratingFilter, selectedSizes, selectedColors, selectedMaterials, selectedSpecifications, priceRange, realPriceRange]);

  // Clear all filters
  const clearAllFilters = () => {
    setSelectedBrands([]);
    setRatingFilter(0);
    setSelectedSizes([]);
    setSelectedColors([]);
    setSelectedMaterials([]);
    setSelectedSpecifications([]);
    setPriceRange(realPriceRange as [number, number]);
  };

  // Category selection
  const selectCategory = (categoryId: string) => {
    setIsSwitchingCategory(true);
    setSelectedCategory(categoryId);
    setSelectedSubcategory('');
    setDisplayedProducts(12);
    
    // Reset category-specific filters when switching categories
    setSelectedSizes([]);
    setSelectedColors([]);
    setSelectedMaterials([]);
    setSelectedSpecifications([]);
    
    setTimeout(() => setIsSwitchingCategory(false), 300);
  };

  // Load more products
  const loadMoreProducts = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      setDisplayedProducts(prev => prev + 12);
      setIsLoadingMore(false);
    }, 500);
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
                  onClick={clearAllFilters}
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

          {/* Basic Filters */}
          <div className="space-y-3 mb-3">
            {/* Sort Dropdown */}
            <div className="flex items-center">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full h-9">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Most Relevant</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="newest">Newest First</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {/* Rating Filter */}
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

          {/* Category-Specific Filters */}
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
                          className="w-8 h-8 rounded-full border-2 border-gray-300 dark:border-gray-600"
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
                                backgroundColor: color === 'White' || color === 'Yellow' ? '#000' : '#fff'
                              }}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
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

              {/* Specifications Filters */}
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

          {/* Advanced Filters */}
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

  return (
    <MainEcommerceLayout>
      <SEO 
        title={seoTitle}
        description={seoDescription}
        keywords={`${selectedCategoryName.toLowerCase()}, online shopping, products`}
        canonicalUrl={`https://aveenix.com/categories${selectedCategory !== 'all' ? `?category=${selectedCategory}` : ''}`}
      />
      <OfflineIndicator />
      <ErrorBoundary>
        <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
          <div className="max-w-[1500px] mx-auto px-2 pt-0 pb-2">
            {/* Breadcrumb Navigation */}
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
              <span className="text-gray-900 dark:text-white font-medium">
                {selectedCategoryName}
              </span>
            </div>

            <div className="flex gap-6">
              {/* Desktop Sidebar */}
              <div className="hidden lg:block w-80 flex-shrink-0">
                {/* Categories */}
                <Card className="mb-3">
                  <CardContent className="p-3">
                    <h3 className="font-medium mb-3 flex items-center gap-2">
                      <Layers className="h-4 w-4" />
                      Categories
                    </h3>
                    <div className="space-y-1">
                      <Button
                        variant={selectedCategory === 'all' ? 'default' : 'ghost'}
                        className="w-full justify-start text-left h-8"
                        onClick={() => selectCategory('all')}
                      >
                        All Products
                        <Badge variant="secondary" className="ml-auto text-xs">
                          {products.length}
                        </Badge>
                      </Button>
                      
                      {categories.map((category: any) => (
                        <Button
                          key={category.id}
                          variant={selectedCategory === category.id ? 'default' : 'ghost'}
                          className="w-full justify-start text-left h-8"
                          onClick={() => selectCategory(category.id)}
                        >
                          {React.createElement(getIconByName(category.icon), { className: "w-4 h-4 mr-2" })}
                          {category.name}
                          <Badge variant="secondary" className="ml-auto text-xs">
                            {products.filter((p: any) => p.categoryId === category.id).length}
                          </Badge>
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Filters */}
                <FilterPanel />
              </div>

              {/* Main Content */}
              <div className="flex-1 min-w-0">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {selectedCategoryName}
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                      {filteredProducts.length} products found
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant={viewMode === 'grid' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setViewMode('grid')}
                    >
                      <Grid3x3 className="h-4 w-4" />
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

                {/* Product Grid */}
                {isSwitchingCategory ? (
                  <ProductGridSkeleton count={12} />
                ) : (
                  <>
                    <div className={`grid gap-4 ${
                      viewMode === 'grid' 
                        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                        : 'grid-cols-1'
                    }`}>
                      {filteredProducts.slice(0, displayedProducts).map((product: any, index: number) => (
                        <LazyProductCard 
                          key={product.id} 
                          product={product} 
                          index={index}
                          viewMode={viewMode}
                        />
                      ))}
                    </div>

                    {/* Load More */}
                    {filteredProducts.length > displayedProducts && (
                      <div className="text-center mt-8">
                        <Button
                          onClick={loadMoreProducts}
                          disabled={isLoadingMore}
                          size="lg"
                          className="px-8"
                        >
                          {isLoadingMore ? 'Loading...' : `Load More (${filteredProducts.length - displayedProducts} remaining)`}
                        </Button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </ErrorBoundary>
    </MainEcommerceLayout>
  );
}