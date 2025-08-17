import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Star, 
  ShoppingCart, 
  Grid3X3, 
  X,
  Heart,
  ArrowLeft
} from 'lucide-react';
import { Link } from 'wouter';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

interface FavouriteItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  discount?: number;
}

export default function Favourites() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [favouritesList, setFavouritesList] = useState<string[]>([]);
  const [favouriteItems, setFavouriteItems] = useState<FavouriteItem[]>([]);

  // Fetch all products from API
  const { data: allProducts = [], isLoading } = useQuery({
    queryKey: ['/api/products'],
    select: (data: any[]) => data.map(product => ({
      id: product.id,
      name: product.name,
      price: Number(product.price) || 0,
      originalPrice: Number(product.originalPrice) || undefined,
      image: product.imageUrl || 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=300&fit=crop',
      category: product.category || 'Uncategorized',
      rating: Number(product.rating) || 0,
      reviewCount: Number(product.reviewCount) || 0,
      inStock: product.inStock !== false,
      discount: product.originalPrice && product.price ? 
        Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : undefined
    }))
  });

  // Load favourites from localStorage on mount (using 'priceNotifications' key for consistency)
  useEffect(() => {
    const savedFavourites = JSON.parse(localStorage.getItem('priceNotifications') || '[]');
    setFavouritesList(savedFavourites);
    
    // If we have favourites in localStorage, load them into favouriteItems
    if (savedFavourites.length > 0 && allProducts.length > 0) {
      const favProducts = allProducts.filter(product => 
        savedFavourites.includes(product.id)
      );
      setFavouriteItems(favProducts);
    }
  }, [allProducts]);

  const removeFavourite = (productId: string) => {
    const newFavourites = favouritesList.filter(id => id !== productId);
    setFavouritesList(newFavourites);
    setFavouriteItems(favouriteItems.filter(item => item.id !== productId));
    localStorage.setItem('priceNotifications', JSON.stringify(newFavourites));
    
    // Dispatch custom event to update navbar count
    window.dispatchEvent(new CustomEvent('favouritesUpdated'));
  };

  const staticFavouriteItems = [
    {
      id: 1,
      name: 'Premium Coffee Beans - Dark Roast',
      price: '$24.99',
      originalPrice: '$29.99',
      discount: '17% OFF',
      image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=300&h=300&fit=crop',
      rating: 4.8,
      reviews: 892,
      inStock: true,
      purchaseCount: 8,
      lastPurchased: '2 weeks ago',
      category: 'Food & Beverages'
    },
    {
      id: 2,
      name: 'Wireless Charging Station',
      price: '$49.99',
      originalPrice: '$69.99',
      discount: '29% OFF',
      image: 'https://images.unsplash.com/photo-1609592308106-6c21ed6c0ebd?w=300&h=300&fit=crop',
      rating: 4.6,
      reviews: 456,
      inStock: true,
      purchaseCount: 3,
      lastPurchased: '3 months ago',
      category: 'Electronics'
    },
    {
      id: 3,
      name: 'Organic Skincare Set',
      price: '$89.99',
      originalPrice: '$119.99',
      discount: '25% OFF',
      image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300&h=300&fit=crop',
      rating: 4.9,
      reviews: 234,
      inStock: true,
      purchaseCount: 5,
      lastPurchased: '1 month ago',
      category: 'Beauty & Health'
    },
    {
      id: 4,
      name: 'Bluetooth Noise-Cancelling Headphones',
      price: '$159.99',
      originalPrice: '$199.99',
      discount: '20% OFF',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
      rating: 4.7,
      reviews: 1243,
      inStock: true,
      purchaseCount: 2,
      lastPurchased: '6 months ago',
      category: 'Electronics'
    },
    {
      id: 5,
      name: 'Yoga Mat Premium',
      price: '$35.99',
      originalPrice: '$49.99',
      discount: '28% OFF',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=300&fit=crop',
      rating: 4.5,
      reviews: 567,
      inStock: false,
      purchaseCount: 1,
      lastPurchased: '8 months ago',
      category: 'Sports & Fitness'
    },
    {
      id: 6,
      name: 'Smart Home Security Camera',
      price: '$129.99',
      originalPrice: '$179.99',
      discount: '28% OFF',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop',
      rating: 4.4,
      reviews: 789,
      inStock: true,
      purchaseCount: 1,
      lastPurchased: '4 months ago',
      category: 'Smart Home'
    }
  ];

  return (
    <MainEcommerceLayout subtitle="Favourites">
      <div className="bg-gray-50 dark:bg-gray-900">
        {/* Hero Section */}
        <div className="relative bg-gray-50 dark:bg-gray-800 overflow-hidden">
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(135deg, color-mix(in srgb, var(--primary-color) 15%, transparent) 0%, color-mix(in srgb, var(--primary-color) 8%, transparent) 50%, color-mix(in srgb, var(--primary-color) 12%, transparent) 100%)'
          }}></div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="text-center">
              <div className="flex items-center justify-center mb-3">
                <div className="p-3 rounded-full backdrop-blur-sm border" style={{
                  backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, white)',
                  borderColor: 'color-mix(in srgb, var(--primary-color) 20%, #d1d5db)'
                }}>
                  <Heart className="w-8 h-8" style={{ color: 'var(--primary-color)' }} />
                </div>
              </div>
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-3">
                My Favourites
              </h1>
              <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
                Items you frequently purchase or access. Quick reorder your most loved products and track your shopping habits.
              </p>
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-24 h-24 rounded-full -translate-x-12 -translate-y-12 animate-pulse" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 5%, transparent)' }}></div>
          <div className="absolute bottom-0 right-0 w-32 h-32 rounded-full translate-x-16 translate-y-16 animate-pulse delay-1000" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 5%, transparent)' }}></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 rounded-full animate-bounce delay-500" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)' }}></div>
          <div className="absolute top-1/3 right-1/3 w-8 h-8 rounded-full animate-ping delay-700" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)' }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Link href="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Favourites</h1>
              <p className="text-gray-600 dark:text-gray-400">Items you frequently purchase or access</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <select className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm">
              <option>All Items</option>
              <option>Recently Added</option>
              <option>Most Purchased</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
            
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
            >
              <Grid3X3 className="w-4 h-4 mr-2" />
              {viewMode === 'grid' ? 'List View' : 'Grid View'}
            </Button>
          </div>
        </div>

        {/* Summary Stats */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900 dark:text-white">18</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Favourites</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold" style={{ color: 'var(--primary-color)' }}>$2,847</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Value</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">12</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Times Repurchased</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">6</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Added This Month</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bulk Actions */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Button 
              variant="outline"
              style={{ borderColor: 'var(--primary-color)', color: 'var(--primary-color)' }}
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Add All to Cart
            </Button>
            <Button variant="outline" className="text-red-600 hover:text-red-700">
              <X className="w-4 h-4 mr-2" />
              Clear Favourites
            </Button>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {favouriteItems.length} items
            </span>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4" style={{ borderColor: 'var(--primary-color)' }}></div>
            <p className="text-gray-600 dark:text-gray-400">Loading your favourites...</p>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && favouriteItems.length === 0 && (
          <div className="text-center py-12">
            <Heart className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No favourites yet</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Add products to your favourites by clicking the heart icon on product cards
            </p>
            <Link href="/">
              <Button style={{ backgroundColor: 'var(--primary-color)', borderColor: 'var(--primary-color)' }}>
                Start Shopping
              </Button>
            </Link>
          </div>
        )}

        {/* Favourites Grid */}
        {!isLoading && favouriteItems.length > 0 && (
          <div className={`grid ${
            viewMode === 'grid' 
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
              : 'grid-cols-1'
          } gap-6`}>
            {favouriteItems.map((item) => (
            <Card key={item.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-4">
                <div className={`${viewMode === 'list' ? 'flex space-x-4' : ''}`}>
                  <div className={`relative ${viewMode === 'list' ? 'w-32 h-32 flex-shrink-0' : ''}`}>
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className={`object-cover rounded-lg mb-4 ${
                        viewMode === 'list' ? 'w-full h-full' : 'w-full h-48'
                      }`}
                    />
                    {item.discount && (
                      <Badge 
                        className="absolute top-2 left-2 text-white"
                        style={{ backgroundColor: 'var(--primary-color)' }}
                      >
                        {item.discount}% OFF
                      </Badge>
                    )}
                    {!item.inStock && (
                      <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center">
                        <span className="text-white font-medium text-sm">Out of Stock</span>
                      </div>
                    )}
                  </div>
                  
                  <div className={`space-y-3 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white leading-tight">
                        {item.name}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        {item.category}
                      </p>
                    </div>
                    
                    <div className="flex items-center space-x-1">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(item.rating) 
                                ? 'fill-yellow-400 text-yellow-400' 
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {item.rating} ({item.reviewCount})
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-gray-900 dark:text-white">${item.price}</span>
                        {item.originalPrice && (
                          <span className="text-sm text-gray-500 line-through">${item.originalPrice}</span>
                        )}
                      </div>
                    </div>
                    
                    <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                      <p>Recently added to favourites</p>
                      <p>Category: {item.category}</p>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button 
                        size="sm" 
                        className="flex-1"
                        disabled={!item.inStock}
                        style={{ 
                          backgroundColor: item.inStock ? 'var(--primary-color)' : undefined,
                          borderColor: item.inStock ? 'var(--primary-color)' : undefined
                        }}
                      >
                        <ShoppingCart className="w-4 h-4 mr-1" />
                        {item.inStock ? 'Quick Buy' : 'Out of Stock'}
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="text-red-600 hover:text-red-700"
                        onClick={() => removeFavourite(item.id)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          </div>
        )}
        </div>
      </div>
    </MainEcommerceLayout>
  );
}