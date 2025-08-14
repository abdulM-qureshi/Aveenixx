import React, { useState, useEffect, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { OfflineIndicator } from '@/components/OfflineIndicator';
import { SEO } from '@/components/SEO';
import { CategorySidebar } from '@/components/categories/CategorySidebar';
import { ProductGrid } from '@/components/categories/ProductGrid';
import { MobileFilters } from '@/components/categories/MobileFilters';
import { Badge } from '@/components/ui/badge';
import { ChevronRight, Home } from 'lucide-react';

export default function CategoriesPage() {
  // Core state management
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('');
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('relevance');
  const [displayedProducts, setDisplayedProducts] = useState(12);
  const [allExpanded, setAllExpanded] = useState(false);
  
  // Filter states
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 0]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [ratingFilter, setRatingFilter] = useState(0);
  const [showOnSaleOnly, setShowOnSaleOnly] = useState(false);
  
  // Loading states
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Fetch categories from API
  const { data: apiCategories = [], isLoading: categoriesLoading } = useQuery({
    queryKey: ['/api/categories/master'],
    queryFn: async () => {
      const response = await fetch('/api/categories/master');
      if (!response.ok) throw new Error('Failed to fetch categories');
      return await response.json();
    },
  });

  // Transform API categories
  const categories = useMemo(() => {
    if (categoriesLoading) return [];
    
    const filteredCategories = apiCategories.filter((cat: any) => 
      cat.name && cat.name.toLowerCase() !== 'uncategorized'
    );
    
    const uniqueCategories = Array.from(
      new Map(filteredCategories.map((cat: any) => [cat.name, cat])).values()
    );
    
    return uniqueCategories.map((cat: any) => ({
      id: cat.slug || cat.name.toLowerCase().replace(/\s+/g, '-'),
      name: cat.name,
      icon: cat.icon,
      productCount: cat.productCount || 0,
      subcategories: cat.subcategories?.map((sub: any) => ({
        id: sub.slug || sub.name.toLowerCase().replace(/\s+/g, '-'),
        name: sub.name,
        icon: sub.icon,
        productCount: sub.productCount || 0,
        trending: sub.isTrending || false
      })) || []
    }));
  }, [apiCategories, categoriesLoading]);

  // Fetch products from API
  const { data: apiProducts, isLoading: isProductsLoading } = useQuery({
    queryKey: ['/api/products'],
    queryFn: async () => {
      const response = await fetch('/api/products?limit=200');
      if (!response.ok) throw new Error('Failed to fetch products');
      return response.json();
    }
  });

  // Transform API products
  const products = useMemo(() => {
    if (!apiProducts) return [];
    
    return apiProducts.filter((product: any) => 
      ['published', 'approved'].includes(product.approvalStatus)
    ).map((product: any) => {
      const categoryName = product.category || 'Uncategorized';
      const categoryId = categoryName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      
      return {
        id: product.id,
        name: product.name,
        image: product.imageUrl || `/api/placeholder/300/200?text=${encodeURIComponent(product.name)}`,
        imageUrl: product.imageUrl || `/api/placeholder/300/200?text=${encodeURIComponent(product.name)}`,
        images: [product.imageUrl || `/api/placeholder/300/200?text=${encodeURIComponent(product.name)}`],
        price: parseFloat(product.price) || 0,
        originalPrice: product.originalPrice ? parseFloat(product.originalPrice) : parseFloat(product.price),
        rating: parseFloat(product.rating) || 0,
        reviewCount: product.reviewCount || 0,
        brand: product.brand || '',
        categoryId: categoryId,
        inStock: product.isInStock !== false,
        isNew: product.isNew || (new Date(product.createdAt) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)),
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

  // Calculate dynamic price range
  const realPriceRange = useMemo(() => {
    if (products.length === 0) return [0, 100];
    const prices = products.map((p: any) => p.price).filter((p: any) => p > 0);
    if (prices.length === 0) return [0, 100];
    const minPrice = Math.floor(Math.min(...prices));
    const maxPrice = Math.ceil(Math.max(...prices));
    return [minPrice, maxPrice];
  }, [products]);

  // Update price range when data loads
  useEffect(() => {
    if (priceRange[0] === 0 && priceRange[1] === 0 && realPriceRange[1] > 0) {
      setPriceRange([realPriceRange[0], realPriceRange[1]]);
    }
  }, [realPriceRange, priceRange]);

  // Get available brands
  const availableBrands = useMemo(() => {
    const brands = Array.from(new Set(products.map((p: any) => p.brand).filter(Boolean)));
    return brands.sort();
  }, [products]);

  // Filter products based on selection and filters
  const filteredProducts = useMemo(() => {
    let filtered = products;

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter((product: any) => {
        if (selectedSubcategory) {
          // Filter by subcategory logic would go here
          return product.categoryId === selectedCategory;
        }
        return product.categoryId === selectedCategory;
      });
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
      filtered = filtered.filter((product: any) => product.rating >= ratingFilter);
    }

    // On sale filter
    if (showOnSaleOnly) {
      filtered = filtered.filter((product: any) => product.isOnSale);
    }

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
        filtered.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'bestseller':
        filtered.sort((a: any, b: any) => Number(b.isBestseller) - Number(a.isBestseller));
        break;
      default:
        // Keep relevance order (default API order)
        break;
    }

    return filtered;
  }, [products, selectedCategory, selectedSubcategory, priceRange, selectedBrands, ratingFilter, showOnSaleOnly, sortBy]);

  // Category selection handlers
  const handleSelectCategory = (categoryId: string, subcategoryId?: string) => {
    setSelectedCategory(categoryId);
    setSelectedSubcategory(subcategoryId || '');
    setDisplayedProducts(12);
  };

  const handleToggleCategory = (categoryId: string) => {
    setExpandedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleToggleAllCategories = () => {
    if (allExpanded) {
      setExpandedCategories([]);
    } else {
      setExpandedCategories(categories.map(cat => cat.id));
    }
    setAllExpanded(!allExpanded);
  };

  // Filter handlers
  const handleClearAllFilters = () => {
    setPriceRange([realPriceRange[0], realPriceRange[1]]);
    setSelectedBrands([]);
    setRatingFilter(0);
    setShowOnSaleOnly(false);
  };

  const handleLoadMore = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      setDisplayedProducts(prev => prev + 12);
      setIsLoadingMore(false);
    }, 500);
  };

  // SEO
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
        keywords={`${selectedCategoryName.toLowerCase()}, online shopping, ${selectedCategoryName.toLowerCase()} products`}
        canonicalUrl={`https://aveenix.com/categories${selectedCategory !== 'all' ? `?category=${selectedCategory}` : ''}`}
      />
      <OfflineIndicator />
      <ErrorBoundary>
        <div className="bg-orange-50 dark:bg-orange-950 min-h-screen">
          <div className="max-w-[1500px] mx-auto px-2 pt-0 pb-2">
            
            {/* Breadcrumb Navigation */}
            <div className="flex items-center gap-1 text-sm text-orange-600 dark:text-orange-400 bg-orange-100 dark:bg-orange-900 px-3 py-2 rounded-lg mb-3">
              <Home 
                className="h-4 w-4 cursor-pointer hover:text-orange-800 dark:hover:text-orange-200 transition-colors" 
                onClick={() => {
                  handleSelectCategory('all');
                }}
              />
              <span 
                className="cursor-pointer hover:text-orange-800 dark:hover:text-orange-200 transition-colors"
                onClick={() => handleSelectCategory('all')}
              >
                Home
              </span>
              
              <ChevronRight className="h-4 w-4" />
              <span 
                className="cursor-pointer hover:text-orange-800 dark:hover:text-orange-200 transition-colors"
                onClick={() => handleSelectCategory('all')}
              >
                Shop
              </span>
              
              {selectedCategory !== 'all' && (
                <>
                  <ChevronRight className="h-4 w-4" />
                  <span 
                    className={`cursor-pointer transition-colors ${!selectedSubcategory ? 'text-orange-900 dark:text-orange-100 font-medium' : 'hover:text-orange-800 dark:hover:text-orange-200'}`}
                    onClick={() => setSelectedSubcategory('')}
                  >
                    {categories.find(cat => cat.id === selectedCategory)?.name}
                  </span>
                </>
              )}
              
              {selectedSubcategory && (
                <>
                  <ChevronRight className="h-4 w-4" />
                  <span className="text-orange-900 dark:text-orange-100 font-medium">
                    {categories
                      .find(cat => cat.id === selectedCategory)
                      ?.subcategories.find((sub: any) => sub.id === selectedSubcategory)?.name
                    }
                  </span>
                </>
              )}
            </div>
            
            <div className="grid lg:grid-cols-[300px_1fr] gap-4">
              {/* Desktop Sidebar */}
              <div className="hidden lg:block">
                <CategorySidebar
                  categories={categories}
                  selectedCategory={selectedCategory}
                  selectedSubcategory={selectedSubcategory}
                  expandedCategories={expandedCategories}
                  allExpanded={allExpanded}
                  onSelectCategory={handleSelectCategory}
                  onToggleCategory={handleToggleCategory}
                  onToggleAllCategories={handleToggleAllCategories}
                  isLoading={categoriesLoading}
                />
              </div>
              
              {/* Main Content */}
              <div className="space-y-4">
                {/* Mobile Filters */}
                <MobileFilters
                  priceRange={priceRange}
                  realPriceRange={realPriceRange as [number, number]}
                  selectedBrands={selectedBrands}
                  availableBrands={availableBrands as string[]}
                  ratingFilter={ratingFilter}
                  showOnSaleOnly={showOnSaleOnly}
                  onPriceRangeChange={(range) => setPriceRange(range)}
                  onBrandsChange={(brands) => setSelectedBrands(brands)}
                  onRatingChange={setRatingFilter}
                  onSaleToggle={setShowOnSaleOnly}
                  onClearAll={handleClearAllFilters}
                />

                {/* Product Grid */}
                <ProductGrid
                  products={filteredProducts}
                  viewMode={viewMode}
                  sortBy={sortBy}
                  displayedProducts={displayedProducts}
                  isLoading={isProductsLoading}
                  isLoadingMore={isLoadingMore}
                  onViewModeChange={setViewMode}
                  onSortChange={setSortBy}
                  onLoadMore={handleLoadMore}
                  selectedCategoryName={selectedCategoryName}
                />
              </div>
            </div>
          </div>
        </div>
      </ErrorBoundary>
    </MainEcommerceLayout>
  );
}