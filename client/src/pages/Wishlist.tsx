import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Heart, ShoppingCart, Eye, Share2, Trash2, Filter, Search, Plus, Bell, Star, TrendingDown, Calendar, Gift, Users, Folder, Target, DollarSign, Clock, Zap, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';
import { Link } from 'wouter';

interface WishlistItem {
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
  dateAdded: string;
  priority?: 'high' | 'medium' | 'low';
  priceHistory?: number[];
  isGift?: boolean;
  targetPrice?: number;
}

interface Wishlist {
  id: string;
  name: string;
  items: WishlistItem[];
  isPublic: boolean;
  budget?: number;
  description?: string;
}

export default function Wishlist() {
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);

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
        Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : undefined,
      dateAdded: new Date().toISOString().split('T')[0],
      priority: 'medium' as const
    }))
  });

  // Load wishlist from localStorage on mount
  useEffect(() => {
    const savedWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    setWishlistIds(savedWishlist);
    
    // If we have wishlist items in localStorage, load them into wishlistItems
    if (savedWishlist.length > 0 && allProducts.length > 0) {
      const wishProducts = allProducts.filter(product => 
        savedWishlist.includes(product.id)
      );
      setWishlistItems(wishProducts);
    }
  }, [allProducts]);

  const removeFromWishlist = (productId: string) => {
    const newWishlist = wishlistIds.filter(id => id !== productId);
    setWishlistIds(newWishlist);
    setWishlistItems(wishlistItems.filter(item => item.id !== productId));
    localStorage.setItem('wishlist', JSON.stringify(newWishlist));
    
    // Dispatch custom event to update navbar count
    window.dispatchEvent(new CustomEvent('wishlistUpdated'));
  };

  return (
    <MainEcommerceLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">My Wishlist</h1>
          <p className="text-gray-600 dark:text-gray-400">Save items for later and track price changes</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <div className="text-2xl font-bold" style={{ color: 'var(--primary-color)' }}>{wishlistItems.length}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Items</div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">${wishlistItems.reduce((sum, item) => sum + item.price, 0).toFixed(2)}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Value</div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">{wishlistItems.filter(item => !item.inStock).length}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Out of Stock</div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{wishlistItems.filter(item => item.discount).length}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">On Sale</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4" style={{ borderColor: 'var(--primary-color)' }}></div>
            <p className="text-gray-600 dark:text-gray-400">Loading your wishlist...</p>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && wishlistItems.length === 0 && (
          <div className="text-center py-12">
            <Heart className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Your wishlist is empty</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Add products to your wishlist by clicking the heart icon on product cards
            </p>
            <Link href="/">
              <Button style={{ backgroundColor: 'var(--primary-color)', borderColor: 'var(--primary-color)' }}>
                Start Shopping
              </Button>
            </Link>
          </div>
        )}

        {/* Wishlist Items */}
        {!isLoading && wishlistItems.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlistItems.map((item) => (
              <Card key={item.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="relative">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-48 object-cover rounded-lg mb-4"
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
                  
                  <div className="space-y-3">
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
                      <p>Added to wishlist</p>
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
                        {item.inStock ? 'Add to Cart' : 'Out of Stock'}
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="text-red-600 hover:text-red-700"
                        onClick={() => removeFromWishlist(item.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </MainEcommerceLayout>
  );
}