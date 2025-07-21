import React from 'react';
import { Link } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { ChevronRight, Star, ShoppingBag } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  slug: string;
  count: number;
  icon?: string;
}

interface Product {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  rating: number;
  reviewCount: number;
}

export function CategorySidebar() {
  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ['/api/categories'],
  });

  const { data: featuredProducts = [] } = useQuery<Product[]>({
    queryKey: ['/api/products'],
    select: (data) => data?.slice(0, 3) || []
  });

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
      {/* Categories Section */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
          Categories
        </h3>
        <div className="space-y-2">
          {categories.slice(0, 8).map((category) => (
            <Link
              key={category.id}
              href={`/category/${category.slug}`}
              className="flex items-center justify-between p-2 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
            >
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white">
                  {category.name}
                </span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-xs text-gray-500">({category.count})</span>
                <ChevronRight className="w-3 h-3 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300" />
              </div>
            </Link>
          ))}
        </div>
        
        <Link
          href="/categories"
          className="block text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 mt-3 font-medium"
        >
          View All Categories →
        </Link>
      </div>

      {/* Featured Products Section */}
      <div className="p-4">
        <div className="flex items-center space-x-2 mb-3">
          <Star className="w-4 h-4 text-yellow-500" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Featured Products
          </h3>
        </div>
        <div className="space-y-3">
          {featuredProducts.map((product) => (
            <Link
              key={product.id}
              href={`/product/${product.id}`}
              className="flex items-center space-x-3 p-2 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
            >
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-12 h-12 object-cover rounded-md bg-gray-100 dark:bg-gray-700"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 truncate">
                  {product.name}
                </p>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">
                    ${product.price}
                  </span>
                  <div className="flex items-center space-x-1">
                    <Star className="w-3 h-3 text-yellow-400 fill-current" />
                    <span className="text-xs text-gray-500">
                      {product.rating} ({product.reviewCount})
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        <Link
          href="/shop"
          className="flex items-center justify-center space-x-2 mt-4 p-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-md transition-colors"
        >
          <ShoppingBag className="w-4 h-4" />
          <span className="text-sm font-medium">Shop All Products</span>
        </Link>
      </div>
    </div>
  );
}