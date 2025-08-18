import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLocation, useSearch } from 'wouter';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';
import LazyProductCard from '@/components/LazyProductCard';
import { ProductGridSkeleton } from '@/components/ProductCardSkeleton';
import { SEO } from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { Trophy, ChevronRight } from 'lucide-react';

export default function CategoriesPageClean() {
  // URL parameter handling
  const [location] = useLocation();
  const search = useSearch();
  
  // Parse URL parameters
  const urlParams = new URLSearchParams(search);
  const categoryFromUrl = urlParams.get('category') || '';
  
  // State management
  const [selectedCategory, setSelectedCategory] = useState<string>(categoryFromUrl);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('');

  // Data fetching
  const { data: categories = [] } = useQuery({ queryKey: ['/api/categories'] });
  
  // Determine which API to use based on category selection
  const shouldFetchByCategory = selectedCategory !== 'all' && selectedCategory !== '';
  const categoryName = (categories as any[]).find((cat: any) => cat.id === parseInt(selectedCategory))?.name || selectedCategory;
  const isDefaultView = !selectedCategory && !selectedSubcategory;
  
  // Fetch best rated and bestsellers for default view (first visit)
  const { data: bestRatedData = [], isLoading: bestRatedLoading } = useQuery({
    queryKey: ['/api/products/best-rated-and-bestsellers'],
    queryFn: () => fetch('/api/products/best-rated-and-bestsellers?limit=5').then(res => res.json()),
    enabled: isDefaultView
  });
  
  // Fetch all products (fallback if no best rated data)
  const { data: allProducts = [] } = useQuery({
    queryKey: ['/api/products'],
    enabled: !shouldFetchByCategory && !isDefaultView
  });
  
  // Fetch products by category name when category is selected
  const { data: categoryProducts = [] } = useQuery({
    queryKey: ['/api/products', 'category', categoryName],
    queryFn: () => fetch(`/api/products?category=${encodeURIComponent(categoryName)}`).then(res => res.json()),
    enabled: shouldFetchByCategory && !selectedSubcategory && !!categoryName
  });
  
  // Fetch products by subcategory when subcategory is selected
  const { data: subcategoryProducts = [] } = useQuery({
    queryKey: ['/api/products/by-subcategory', selectedSubcategory],
    queryFn: () => fetch(`/api/products/by-subcategory/${encodeURIComponent(selectedSubcategory)}`).then(res => res.json()),
    enabled: !!selectedSubcategory
  });
  
  // Choose which products to use - flatten best rated data for product display
  const products = selectedSubcategory ? subcategoryProducts : 
                   shouldFetchByCategory ? categoryProducts : 
                   isDefaultView ? bestRatedData.flatMap((cat: any) => cat.products) :
                   allProducts;

  // SEO metadata
  const selectedCategoryName = (categories as any[]).find((c: any) => c.id === parseInt(selectedCategory))?.name || 'Categories';
  const seoTitle = `${selectedCategoryName} - Browse Products | Aveenix`;
  const seoDescription = `Browse ${products.length}+ ${selectedCategoryName?.toLowerCase() || 'category'} products. Find quality items at competitive prices.`;

  return (
    <MainEcommerceLayout>
      <SEO 
        title={seoTitle}
        description={seoDescription}
        keywords={`${selectedCategoryName.toLowerCase()}, online shopping, products`}
        canonicalUrl={`https://aveenix.com/categories?category=${selectedCategory}`}
      />
      
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
        <div className="max-w-[1500px] mx-auto px-4 py-6">
          
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {isDefaultView ? 'Best Rated & Best Sellers' : selectedCategoryName}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {isDefaultView ? 
                'Discover top-quality products from our most popular categories' : 
                `${products.length} products found`
              }
            </p>
          </div>

          {/* Product Content */}
          {bestRatedLoading ? (
            <ProductGridSkeleton count={12} />
          ) : (
            <>
              {/* Category-based view for Best Rated & Best Sellers */}
              {isDefaultView && bestRatedData.length > 0 ? (
                <div className="space-y-8">
                  {bestRatedData.map((categoryGroup: any, groupIndex: number) => (
                    <div key={groupIndex} className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                          <Trophy className="h-5 w-5 text-yellow-500" />
                          {categoryGroup.category}
                        </h2>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            // Find category ID and switch to it
                            const category = (categories as any[]).find((cat: any) => 
                              cat.name.toLowerCase().includes(categoryGroup.category.toLowerCase())
                            );
                            if (category) {
                              setSelectedCategory(category.id.toString());
                              setSelectedSubcategory('');
                            }
                          }}
                          className="text-xs"
                        >
                          View All
                          <ChevronRight className="h-3 w-3 ml-1" />
                        </Button>
                      </div>
                      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                        {categoryGroup.products.map((product: any, index: number) => (
                          <LazyProductCard 
                            key={product.id} 
                            product={product} 
                            index={index}
                            viewMode="grid"
                            onQuickView={() => {}}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* Regular product grid for category/subcategory views */
                <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                  {products.map((product: any, index: number) => (
                    <LazyProductCard 
                      key={product.id} 
                      product={product} 
                      index={index}
                      viewMode="grid"
                      onQuickView={() => {}}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </MainEcommerceLayout>
  );
}