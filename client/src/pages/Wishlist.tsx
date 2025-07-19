import { useState } from 'react';
import { Heart, ShoppingCart, Eye, Share2, Trash2, Filter, Search, Plus, Bell, Star, TrendingDown, Calendar, Gift, Users, Folder, Target, DollarSign, Clock, Zap, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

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
  const [wishlists, setWishlists] = useState<Wishlist[]>([
    {
      id: 'main',
      name: 'My Main Wishlist',
      isPublic: false,
      budget: 1000,
      description: 'Personal items I want to buy',
      items: [
        {
          id: '1',
          name: 'Wireless Bluetooth Headphones',
          price: 89.99,
          originalPrice: 129.99,
          image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
          category: 'Electronics',
          rating: 4.5,
          reviewCount: 234,
          inStock: true,
          discount: 31,
          dateAdded: '2024-01-15',
          priority: 'high',
          priceHistory: [129.99, 119.99, 109.99, 89.99],
          targetPrice: 80.00
        },
        {
          id: '2',
          name: 'Premium Coffee Mug Set',
          price: 34.99,
          image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=300&h=300&fit=crop',
          category: 'Home & Kitchen',
          rating: 4.2,
          reviewCount: 89,
          inStock: true,
          dateAdded: '2024-01-10',
          priority: 'medium',
          isGift: true
        },
        {
          id: '3',
          name: 'Ergonomic Office Chair',
          price: 299.99,
          originalPrice: 399.99,
          image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop',
          category: 'Furniture',
          rating: 4.7,
          reviewCount: 156,
          inStock: false,
          discount: 25,
          dateAdded: '2024-01-08',
          priority: 'low',
          priceHistory: [399.99, 350.00, 299.99],
          targetPrice: 250.00
        }
      ]
    },
    {
      id: 'gifts',
      name: 'Holiday Gifts',
      isPublic: true,
      budget: 500,
      description: 'Gift ideas for family and friends',
      items: []
    }
  ]);

  const [activeWishlistId, setActiveWishlistId] = useState('main');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newWishlistName, setNewWishlistName] = useState('');
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [sortBy, setSortBy] = useState<'date' | 'price' | 'priority'>('date');

  const [selectedCategory, setSelectedCategory] = useState('all');

  const activeWishlist = wishlists.find(w => w.id === activeWishlistId) || wishlists[0];
  const wishlistItems = activeWishlist.items;

  const filteredItems = wishlistItems.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesCategory;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'price':
        return a.price - b.price;
      case 'priority':
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return (priorityOrder[b.priority || 'medium'] || 2) - (priorityOrder[a.priority || 'medium'] || 2);
      case 'date':
      default:
        return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
    }
  });

  const categories = ['all', ...Array.from(new Set(wishlistItems.map(item => item.category)))];
  const totalValue = wishlistItems.reduce((sum, item) => sum + item.price, 0);
  const avgDiscount = wishlistItems.filter(item => item.discount).reduce((sum, item) => sum + (item.discount || 0), 0) / wishlistItems.filter(item => item.discount).length || 0;

  const handleRemoveFromWishlist = (itemId: string) => {
    setWishlists(prev => prev.map(wishlist => 
      wishlist.id === activeWishlistId 
        ? { ...wishlist, items: wishlist.items.filter(item => item.id !== itemId) }
        : wishlist
    ));
  };

  const createNewWishlist = () => {
    if (newWishlistName.trim()) {
      const newWishlist: Wishlist = {
        id: Date.now().toString(),
        name: newWishlistName,
        items: [],
        isPublic: false,
        description: ''
      };
      setWishlists(prev => [...prev, newWishlist]);
      setActiveWishlistId(newWishlist.id);
      setNewWishlistName('');
      setShowCreateModal(false);
    }
  };

  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200 text-xs';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200 text-xs';
      case 'low': return 'bg-green-100 text-green-800 border-green-200 text-xs';
      default: return 'bg-gray-100 text-gray-800 border-gray-200 text-xs';
    }
  };

  const handleAddToCart = (item: WishlistItem) => {
    // Add to cart logic
    console.log('Adding to cart:', item);
  };

  const handleShare = (item: WishlistItem) => {
    // Share logic
    console.log('Sharing:', item);
  };

  return (
    <MainEcommerceLayout subtitle="Wishlist">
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
                My Wishlist
              </h1>
              <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
                Save your favorite items, track price changes, and organize your shopping across multiple wishlists. Never miss a deal again.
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
        
        {/* Wishlist Selector */}
        <div className="mb-3">
          <Card style={{ background: 'linear-gradient(to right, color-mix(in srgb, var(--primary-color) 8%, transparent), color-mix(in srgb, var(--primary-color) 12%, transparent))', borderColor: 'color-mix(in srgb, var(--primary-color) 30%, transparent)' }}>
            <CardContent className="p-3">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="flex items-center gap-2 flex-1">
                  <select
                    value={activeWishlistId}
                    onChange={(e) => setActiveWishlistId(e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm min-w-0"
                    style={{ borderColor: 'color-mix(in srgb, var(--primary-color) 50%, transparent)', '--tw-ring-color': 'var(--primary-color)' } as React.CSSProperties}
                  >
                    {wishlists.map(wishlist => (
                      <option key={wishlist.id} value={wishlist.id}>
                        {wishlist.name} ({wishlist.items.length} items)
                      </option>
                    ))}
                  </select>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowCreateModal(true)}
                    className="px-3 py-2 text-xs whitespace-nowrap"
                    style={{ borderColor: 'color-mix(in srgb, var(--primary-color) 50%, transparent)', color: 'var(--primary-color)' }}
                  >
                    <Plus className="w-3 h-3 mr-1" />
                    New
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowAnalytics(!showAnalytics)}
                    className="px-3 py-2 text-xs"
                    style={{ borderColor: 'color-mix(in srgb, var(--primary-color) 50%, transparent)', color: 'var(--primary-color)' }}
                  >
                    <BarChart3 className="w-3 h-3 mr-1" />
                    Analytics
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Wishlist Header */}
        <div className="mb-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {activeWishlist.name}
              </h1>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {wishlistItems.length} items • Total: ${totalValue.toFixed(2)}
                {activeWishlist.budget && ` • Budget: $${activeWishlist.budget}`}
              </p>
            </div>
            {activeWishlist.isPublic && (
              <Badge className="w-fit" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 15%, transparent)', color: 'var(--primary-color)', borderColor: 'color-mix(in srgb, var(--primary-color) 30%, transparent)' }}>
                <Users className="w-3 h-3 mr-1" />
                Public
              </Badge>
            )}
          </div>
        </div>

        {/* Analytics Panel */}
        {showAnalytics && (
          <Card className="mb-3" style={{ background: 'color-mix(in srgb, var(--primary-color) 8%, transparent)', borderColor: 'color-mix(in srgb, var(--primary-color) 30%, transparent)' }}>
            <CardContent className="p-3">
              <h3 className="text-base sm:text-lg font-semibold mb-2 flex items-center text-gray-900 dark:text-white">
                <BarChart3 className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                Wishlist Analytics
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="text-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                  <DollarSign className="w-5 h-5 mx-auto mb-1" style={{ color: 'var(--primary-color)' }} />
                  <p className="text-xl font-bold">${totalValue.toFixed(0)}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Total Value</p>
                </div>
                <div className="text-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                  <TrendingDown className="w-5 h-5 mx-auto mb-1" style={{ color: 'var(--primary-color)' }} />
                  <p className="text-xl font-bold">{avgDiscount.toFixed(0)}%</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Avg Discount</p>
                </div>
                <div className="text-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                  <Target className="w-5 h-5 mx-auto mb-1" style={{ color: 'var(--primary-color)' }} />
                  <p className="text-xl font-bold">{wishlistItems.filter(i => i.priority === 'high').length}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">High Priority</p>
                </div>
                <div className="text-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                  <Gift className="w-5 h-5 mx-auto mb-1" style={{ color: 'var(--primary-color)' }} />
                  <p className="text-xl font-bold">{wishlistItems.filter(i => i.isGift).length}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Gift Items</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Enhanced Filter Bar */}
        <Card className="mb-3">
          <CardContent className="p-3">
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Filter className="w-4 h-4" style={{ color: 'var(--primary-color)' }} />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-2 py-1 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-xs"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
                    </option>
                  ))}
                </select>
                
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'date' | 'price' | 'priority')}
                  className="px-2 py-1 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-xs"
                >
                  <option value="date">Sort by Date</option>
                  <option value="price">Sort by Price</option>
                  <option value="priority">Sort by Priority</option>
                </select>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {/* Add all to cart */}}
                  disabled={filteredItems.length === 0}
                  className="ml-auto h-8 px-2 text-xs"
                >
                  <ShoppingCart className="w-3 h-3 mr-1" />
                  Add All
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Wishlist Items */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-8">
            <Heart className="w-12 h-12 mx-auto mb-3" style={{ color: 'var(--primary-color)' }} />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              {selectedCategory !== 'all' ? 'No items found' : 'Your wishlist is empty'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
              {selectedCategory !== 'all' 
                ? 'Try adjusting your filter criteria'
                : 'Add items to your wishlist to see them here'
              }
            </p>
            <Button onClick={() => window.location.href = '/shop'} size="sm">
              Browse Products
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {filteredItems.map((item) => (
              <Card key={item.id} className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-3">
                  <div className="relative mb-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-40 object-cover rounded-lg"
                    />
                    <div className="absolute top-2 left-2 flex flex-col gap-1">
                      {item.discount && (
                        <Badge style={{ backgroundColor: 'var(--primary-color)', color: 'white' }}>
                          -{item.discount}%
                        </Badge>
                      )}
                      {item.priority && (
                        <Badge className={getPriorityColor(item.priority)}>
                          {item.priority}
                        </Badge>
                      )}
                      {item.isGift && (
                        <Badge style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 15%, transparent)', color: 'var(--primary-color)', borderColor: 'color-mix(in srgb, var(--primary-color) 30%, transparent)' }}>
                          <Gift className="w-3 h-3 mr-1" />
                          Gift
                        </Badge>
                      )}
                    </div>
                    
                    <div className="absolute top-2 right-2 flex flex-col gap-1">
                      {!item.inStock && (
                        <Badge className="bg-gray-500 text-white">
                          Out of Stock
                        </Badge>
                      )}
                      {item.targetPrice && item.price <= item.targetPrice && (
                        <Badge style={{ backgroundColor: 'var(--primary-color)', color: 'white' }}>
                          <Target className="w-3 h-3 mr-1" />
                          Target Price!
                        </Badge>
                      )}
                    </div>
                    
                    <div className="absolute bottom-2 right-2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="w-8 h-8 p-0"
                        onClick={() => handleShare(item)}
                      >
                        <Share2 className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        className="w-8 h-8 p-0"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        className="w-8 h-8 p-0"
                        onClick={() => handleRemoveFromWishlist(item.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {item.category}
                    </p>
                    
                    <h3 className="font-semibold text-gray-900 dark:text-white line-clamp-2">
                      {item.name}
                    </h3>
                    
                    <div className="flex items-center gap-1">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className="w-4 h-4"
                            style={{ color: i < Math.floor(item.rating) ? 'var(--primary-color)' : '#d1d5db' }}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        ({item.reviewCount})
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-gray-900 dark:text-white">
                        ${item.price.toFixed(2)}
                      </span>
                      {item.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">
                          ${item.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                    
                    {item.targetPrice && (
                      <div className="flex items-center gap-2 text-sm">
                        <Target className="w-4 h-4" style={{ color: 'var(--primary-color)' }} />
                        <span className="text-gray-600 dark:text-gray-400">
                          Target: ${item.targetPrice.toFixed(2)}
                        </span>
                        {item.price <= item.targetPrice && (
                          <Badge className="text-xs" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 15%, transparent)', color: 'var(--primary-color)' }}>
                            Reached!
                          </Badge>
                        )}
                      </div>
                    )}
                    
                    <div className="flex gap-2 pt-2">
                      <Button
                        size="sm"
                        className="flex-1"
                        onClick={() => handleAddToCart(item)}
                        disabled={!item.inStock}
                        style={item.inStock ? { backgroundColor: 'var(--primary-color)', borderColor: 'var(--primary-color)' } : {}}
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        {item.inStock ? 'Add to Cart' : 'Out of Stock'}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {/* Setup price alert */}}
                      >
                        <Bell className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Added {new Date(item.dateAdded).toLocaleDateString()}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Smart Recommendations */}
        {wishlistItems.length > 0 && (
          <Card className="mt-4">
            <CardContent className="p-4">
              <h3 className="text-lg font-semibold mb-3 flex items-center">
                <Zap className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                Smart Recommendations
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                  { name: "Wireless Mouse", price: 29.99, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=150&h=150&fit=crop", reason: "Pairs well with your headphones" },
                  { name: "USB-C Hub", price: 49.99, image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=150&h=150&fit=crop", reason: "Tech accessories you might like" },
                  { name: "Coffee Warmer", price: 24.99, image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=150&h=150&fit=crop", reason: "Goes with your coffee mug set" },
                  { name: "Desk Organizer", price: 34.99, image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=150&h=150&fit=crop", reason: "Complete your office setup" }
                ].map((item, index) => (
                  <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-3 hover:shadow-sm transition-shadow">
                    <img src={item.image} alt={item.name} className="w-full h-24 sm:h-32 object-cover rounded mb-2" />
                    <h4 className="font-medium text-sm mb-1">{item.name}</h4>
                    <p className="text-sm font-bold mb-1" style={{ color: 'var(--primary-color)' }}>${item.price}</p>
                    <p className="text-xs text-gray-500 mb-2">{item.reason}</p>
                    <Button size="sm" className="w-full text-xs" style={{ backgroundColor: 'var(--primary-color)', borderColor: 'var(--primary-color)' }}>
                      <Heart className="w-3 h-3 mr-1" />
                      Add to Wishlist
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Price Drop Alerts */}
        {wishlistItems.some(item => item.priceHistory && item.priceHistory.length > 1) && (
          <Card className="mt-4" style={{ borderColor: 'color-mix(in srgb, var(--primary-color) 30%, transparent)', backgroundColor: 'color-mix(in srgb, var(--primary-color) 8%, transparent)' }}>
            <CardContent className="p-4">
              <h3 className="text-lg font-semibold mb-3 flex items-center text-gray-900 dark:text-white">
                <TrendingDown className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                Price Drop Alerts
              </h3>
              <div className="space-y-2">
                {wishlistItems.filter(item => item.priceHistory && item.priceHistory.length > 1).map((item) => {
                  const priceHistory = item.priceHistory!;
                  const oldPrice = priceHistory[priceHistory.length - 2];
                  const priceDrop = ((oldPrice - item.price) / oldPrice * 100).toFixed(0);
                  return (
                    <div key={item.id} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        <img src={item.image} alt={item.name} className="w-10 h-10 object-cover rounded" />
                        <div>
                          <h4 className="font-medium text-sm">{item.name}</h4>
                          <p className="text-xs text-gray-500">Price dropped by {priceDrop}%</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold" style={{ color: 'var(--primary-color)' }}>${item.price}</p>
                        <p className="text-xs text-gray-500 line-through">${oldPrice.toFixed(2)}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Wishlist Sharing */}
        {activeWishlist.isPublic && (
          <Card className="mt-6" style={{ borderColor: 'color-mix(in srgb, var(--primary-color) 30%, transparent)', backgroundColor: 'color-mix(in srgb, var(--primary-color) 8%, transparent)' }}>
            <CardContent className="p-4">
              <h3 className="text-lg font-semibold mb-3 flex items-center text-gray-900 dark:text-white">
                <Users className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                Public Wishlist
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                This wishlist is public and can be viewed by others. Perfect for gift registries and sharing with friends and family.
              </p>
              <div className="flex flex-wrap gap-2">
                <Button size="sm" variant="outline" style={{ borderColor: 'color-mix(in srgb, var(--primary-color) 50%, transparent)', color: 'var(--primary-color)' }}>
                  <Share2 className="w-4 h-4 mr-2" />
                  Share Link
                </Button>
                <Button size="sm" variant="outline" style={{ borderColor: 'color-mix(in srgb, var(--primary-color) 50%, transparent)', color: 'var(--primary-color)' }}>
                  <Gift className="w-4 h-4 mr-2" />
                  Gift Registry Mode
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
        
        {/* Create New Wishlist Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg max-w-md w-full mx-4">
              <h3 className="text-lg font-semibold mb-4">Create New Wishlist</h3>
              <Input
                type="text"
                placeholder="Wishlist name..."
                value={newWishlistName}
                onChange={(e) => setNewWishlistName(e.target.value)}
                className="mb-4"
              />
              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => setShowCreateModal(false)}
                >
                  Cancel
                </Button>
                <Button onClick={createNewWishlist} style={{ backgroundColor: 'var(--primary-color)', borderColor: 'var(--primary-color)' }}>
                  Create
                </Button>
              </div>
            </div>
          </div>
        )}
        
        </div>
      </div>
    </MainEcommerceLayout>
  );
}