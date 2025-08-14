import React from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Grid3x3, List, Loader2 } from 'lucide-react';
import LazyProductCard from '@/components/LazyProductCard';
import { ProductGridSkeleton } from '@/components/ProductCardSkeleton';

interface Product {
  id: string;
  name: string;
  image: string;
  imageUrl: string;
  images: string[];
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  brand: string;
  categoryId: string;
  inStock: boolean;
  isNew: boolean;
  isHot: boolean;
  lowStock: boolean;
  isBestseller: boolean;
  description: string;
  category: string;
  isOnSale: boolean;
  createdAt: string;
  discountPercentage: number;
}

interface ProductGridProps {
  products: Product[];
  viewMode: 'grid' | 'list';
  sortBy: string;
  displayedProducts: number;
  isLoading: boolean;
  isLoadingMore: boolean;
  onViewModeChange: (mode: 'grid' | 'list') => void;
  onSortChange: (sort: string) => void;
  onLoadMore: () => void;
  selectedCategoryName: string;
}

export function ProductGrid({
  products,
  viewMode,
  sortBy,
  displayedProducts,
  isLoading,
  isLoadingMore,
  onViewModeChange,
  onSortChange,
  onLoadMore,
  selectedCategoryName
}: ProductGridProps) {
  const visibleProducts = products.slice(0, displayedProducts);
  const hasMoreProducts = displayedProducts < products.length;

  return (
    <div className="flex-1">
      {/* Results Header */}
      <div className="bg-orange-50 dark:bg-orange-950 border border-orange-200 dark:border-orange-800 rounded-lg p-4 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Results Info */}
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-semibold text-orange-800 dark:text-orange-200">
              {selectedCategoryName}
            </h2>
            <span className="text-orange-600 dark:text-orange-400">
              Showing {Math.min(displayedProducts, products.length)} of {products.length} products
            </span>
          </div>

          {/* View and Sort Controls */}
          <div className="flex items-center gap-4">
            {/* View Mode Toggle */}
            <div className="flex items-center border border-orange-200 dark:border-orange-800 rounded-lg overflow-hidden">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onViewModeChange('grid')}
                className={viewMode === 'grid' 
                  ? 'bg-orange-500 hover:bg-orange-600 text-white' 
                  : 'text-orange-600 hover:text-orange-700 hover:bg-orange-100 dark:hover:bg-orange-900'
                }
              >
                <Grid3x3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onViewModeChange('list')}
                className={viewMode === 'list' 
                  ? 'bg-orange-500 hover:bg-orange-600 text-white' 
                  : 'text-orange-600 hover:text-orange-700 hover:bg-orange-100 dark:hover:bg-orange-900'
                }
              >
                <List className="h-4 w-4" />
              </Button>
            </div>

            {/* Sort Dropdown */}
            <Select value={sortBy} onValueChange={onSortChange}>
              <SelectTrigger className="w-[180px] border-orange-200 dark:border-orange-800 bg-white dark:bg-orange-950">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Most Relevant</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="bestseller">Best Sellers</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {isLoading ? (
        <ProductGridSkeleton />
      ) : products.length === 0 ? (
        <div className="text-center py-12">
          <div className="max-w-md mx-auto">
            <div className="w-24 h-24 mx-auto mb-4 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
              <span className="text-3xl text-orange-500">📦</span>
            </div>
            <h3 className="text-lg font-semibold text-orange-800 dark:text-orange-200 mb-2">
              No products found
            </h3>
            <p className="text-orange-600 dark:text-orange-400">
              Try adjusting your filters or browse different categories.
            </p>
          </div>
        </div>
      ) : (
        <>
          <div className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
              : 'space-y-4'
          }>
            {visibleProducts.map((product) => (
              <LazyProductCard
                key={product.id}
                product={product}
                viewMode={viewMode}
              />
            ))}
          </div>

          {/* Load More Button */}
          {hasMoreProducts && (
            <div className="text-center mt-8">
              <Button
                onClick={onLoadMore}
                disabled={isLoadingMore}
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-2"
              >
                {isLoadingMore ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Loading...
                  </>
                ) : (
                  'Load More Products'
                )}
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}