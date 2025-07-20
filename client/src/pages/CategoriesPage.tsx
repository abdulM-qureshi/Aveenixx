import React, { useState, useEffect } from 'react';
import { Link } from 'wouter';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  ChevronRight, 
  ChevronDown,
  Search,
  Grid3X3,
  List,
  Star,
  ShoppingCart,
  Heart,
  Smartphone,
  Laptop,
  Car,
  Shirt,
  Gamepad2,
  Home,
  Dumbbell
} from 'lucide-react';

// Simple category data for shopping
const categories = [
  {
    id: 'electronics',
    name: 'Electronics',
    icon: Smartphone,
    productCount: 15420,
    subcategories: [
      { id: 'smartphones', name: 'Smartphones', productCount: 3240, trending: true },
      { id: 'laptops', name: 'Laptops', productCount: 1380, trending: false },
      { id: 'headphones', name: 'Headphones', productCount: 890, trending: true },
      { id: 'cameras', name: 'Cameras', productCount: 520, trending: false },
      { id: 'watches', name: 'Smart Watches', productCount: 670, trending: true }
    ]
  },
  {
    id: 'fashion',
    name: 'Fashion & Apparel',
    icon: Shirt,
    productCount: 12300,
    subcategories: [
      { id: 'mens', name: "Men's Clothing", productCount: 4500, trending: true },
      { id: 'womens', name: "Women's Clothing", productCount: 5200, trending: true },
      { id: 'shoes', name: 'Shoes', productCount: 1800, trending: false },
      { id: 'accessories', name: 'Accessories', productCount: 800, trending: false }
    ]
  },
  {
    id: 'home-garden',
    name: 'Home & Garden',
    icon: Home,
    productCount: 8900,
    subcategories: [
      { id: 'furniture', name: 'Furniture', productCount: 2340, trending: false },
      { id: 'decor', name: 'Home Decor', productCount: 1890, trending: true },
      { id: 'kitchen', name: 'Kitchen', productCount: 1560, trending: false },
      { id: 'garden', name: 'Garden', productCount: 980, trending: false }
    ]
  },
  {
    id: 'gaming',
    name: 'Gaming',
    icon: Gamepad2,
    productCount: 4850,
    subcategories: [
      { id: 'consoles', name: 'Gaming Consoles', productCount: 340, trending: true },
      { id: 'games', name: 'Video Games', productCount: 2890, trending: true },
      { id: 'accessories', name: 'Gaming Accessories', productCount: 1120, trending: false },
      { id: 'pc-gaming', name: 'PC Gaming', productCount: 500, trending: true }
    ]
  },
  {
    id: 'automotive',
    name: 'Automotive',
    icon: Car,
    productCount: 6350,
    subcategories: [
      { id: 'parts', name: 'Car Parts', productCount: 2100, trending: false },
      { id: 'accessories', name: 'Car Accessories', productCount: 1890, trending: true },
      { id: 'tools', name: 'Tools', productCount: 890, trending: false },
      { id: 'tires', name: 'Tires', productCount: 670, trending: false }
    ]
  },
  {
    id: 'sports',
    name: 'Sports & Fitness',
    icon: Dumbbell,
    productCount: 3200,
    subcategories: [
      { id: 'fitness', name: 'Fitness Equipment', productCount: 890, trending: true },
      { id: 'outdoor', name: 'Outdoor Sports', productCount: 1200, trending: false },
      { id: 'apparel', name: 'Sports Apparel', productCount: 780, trending: false },
      { id: 'supplements', name: 'Supplements', productCount: 330, trending: true }
    ]
  }
];

// Product data
const products = [
  {
    id: 'prod-1',
    name: 'iPhone 15 Pro Max',
    price: 1199,
    originalPrice: 1299,
    rating: 4.8,
    reviews: 2341,
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=300&fit=crop',
    categoryId: 'smartphones',
    trending: true,
    inStock: true
  },
  {
    id: 'prod-2',
    name: 'Samsung Galaxy S24 Ultra',
    price: 1099,
    originalPrice: 1199,
    rating: 4.7,
    reviews: 1892,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=300&fit=crop',
    categoryId: 'smartphones',
    trending: true,
    inStock: true
  },
  {
    id: 'prod-3',
    name: 'MacBook Pro 16"',
    price: 2499,
    originalPrice: 2699,
    rating: 4.9,
    reviews: 987,
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=300&h=300&fit=crop',
    categoryId: 'laptops',
    trending: false,
    inStock: true
  },
  {
    id: 'prod-4',
    name: 'Sony WH-1000XM5',
    price: 399,
    originalPrice: 449,
    rating: 4.6,
    reviews: 1456,
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300&h=300&fit=crop',
    categoryId: 'headphones',
    trending: true,
    inStock: true
  },
  {
    id: 'prod-5',
    name: "Men's Casual Shirt",
    price: 39,
    originalPrice: 49,
    rating: 4.3,
    reviews: 234,
    image: 'https://images.unsplash.com/photo-1564246975315-8c2e05b0e167?w=300&h=300&fit=crop',
    categoryId: 'mens',
    trending: true,
    inStock: true
  },
  {
    id: 'prod-6',
    name: "Women's Summer Dress",
    price: 79,
    originalPrice: 99,
    rating: 4.5,
    reviews: 456,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&h=300&fit=crop',
    categoryId: 'womens',
    trending: true,
    inStock: true
  }
];

function CategoriesPage() {
  const [expandedCategories, setExpandedCategories] = useState<string[]>(['electronics']);
  const [selectedCategory, setSelectedCategory] = useState<string>('electronics');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [favorites, setFavorites] = useState<string[]>([]);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => 
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const selectCategory = (categoryId: string, subcategoryId?: string) => {
    setSelectedCategory(categoryId);
    setSelectedSubcategory(subcategoryId || '');
  };

  const toggleFavorite = (productId: string) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const getFilteredProducts = () => {
    let filtered = products;

    if (selectedSubcategory) {
      filtered = filtered.filter(product => product.categoryId === selectedSubcategory);
    } else if (selectedCategory) {
      const category = categories.find(cat => cat.id === selectedCategory);
      if (category) {
        const subcategoryIds = category.subcategories.map(sub => sub.id);
        filtered = filtered.filter(product => subcategoryIds.includes(product.categoryId));
      }
    }

    if (searchTerm) {
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort products
    switch (sortBy) {
      case 'price-low':
        return filtered.sort((a, b) => a.price - b.price);
      case 'price-high':
        return filtered.sort((a, b) => b.price - a.price);
      case 'rating':
        return filtered.sort((a, b) => b.rating - a.rating);
      case 'newest':
        return filtered.sort((a, b) => b.trending ? 1 : -1);
      default:
        return filtered;
    }
  };

  const CategoryTree = () => (
    <div className="space-y-1">
      <div className="p-3 border-b">
        <h3 className="font-semibold text-lg">All Categories</h3>
        <p className="text-sm text-muted-foreground">Browse our product categories</p>
      </div>
      
      {categories.map(category => (
        <div key={category.id} className="space-y-1">
          <div 
            className={`flex items-center p-2 mx-2 rounded-lg cursor-pointer transition-colors hover:bg-muted ${
              selectedCategory === category.id ? 'bg-primary/10 text-primary' : ''
            }`}
            onClick={() => {
              toggleCategory(category.id);
              selectCategory(category.id);
            }}
          >
            {expandedCategories.includes(category.id) ? (
              <ChevronDown className="h-4 w-4 mr-2" />
            ) : (
              <ChevronRight className="h-4 w-4 mr-2" />
            )}
            <category.icon className="h-4 w-4 mr-2" />
            <span className="flex-1 text-sm font-medium">{category.name}</span>
            <Badge variant="secondary" className="text-xs">
              {category.productCount.toLocaleString()}
            </Badge>
          </div>
          
          {expandedCategories.includes(category.id) && (
            <div className="ml-8 space-y-1">
              {category.subcategories.map(subcategory => (
                <div
                  key={subcategory.id}
                  className={`flex items-center p-2 rounded cursor-pointer transition-colors hover:bg-muted ${
                    selectedSubcategory === subcategory.id ? 'bg-primary/10 text-primary' : ''
                  }`}
                  onClick={() => selectCategory(category.id, subcategory.id)}
                >
                  <span className="flex-1 text-sm">{subcategory.name}</span>
                  <div className="flex items-center gap-2">
                    {subcategory.trending && (
                      <Badge variant="destructive" className="text-xs">Trending</Badge>
                    )}
                    <Badge variant="outline" className="text-xs">
                      {subcategory.productCount.toLocaleString()}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );

  const ProductCard = ({ product }: { product: any }) => (
    <Card className="group hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="relative mb-3">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-48 object-cover rounded-lg"
          />
          <Button
            size="sm"
            variant="outline"
            className="absolute top-2 right-2 w-8 h-8 p-0"
            onClick={() => toggleFavorite(product.id)}
          >
            <Heart className={`h-4 w-4 ${favorites.includes(product.id) ? 'fill-red-500 text-red-500' : ''}`} />
          </Button>
          {product.trending && (
            <Badge className="absolute top-2 left-2 bg-red-500">
              Trending
            </Badge>
          )}
        </div>
        
        <h3 className="font-medium text-sm mb-2 line-clamp-2">{product.name}</h3>
        
        <div className="flex items-center gap-1 mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${
                  i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">({product.reviews})</span>
        </div>
        
        <div className="flex items-center gap-2 mb-3">
          <span className="font-bold text-lg">${product.price}</span>
          {product.originalPrice > product.price && (
            <span className="text-sm text-muted-foreground line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>
        
        <div className="flex items-center justify-between">
          <Badge variant={product.inStock ? "secondary" : "destructive"} className="text-xs">
            {product.inStock ? 'In Stock' : 'Out of Stock'}
          </Badge>
          <Button size="sm" disabled={!product.inStock}>
            <ShoppingCart className="h-4 w-4 mr-1" />
            Add to Cart
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <MainEcommerceLayout>
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-12 gap-6">
          {/* Left Sidebar - Categories */}
          <div className="col-span-3">
            <Card className="h-fit">
              <CategoryTree />
            </Card>
          </div>

          {/* Right Main Content - Products */}
          <div className="col-span-9">
            {/* Filters and Controls */}
            <Card className="mb-6">
              <CardContent className="p-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="relative flex-1 max-w-md">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search products..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-9"
                      />
                    </div>
                    
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-3 py-2 border rounded-lg bg-background"
                    >
                      <option value="featured">Featured</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="rating">Highest Rated</option>
                      <option value="newest">Newest</option>
                    </select>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button
                      variant={viewMode === 'grid' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setViewMode('grid')}
                    >
                      <Grid3X3 className="h-4 w-4" />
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
              </CardContent>
            </Card>

            {/* Product Results */}
            <div className="mb-4">
              <h2 className="text-xl font-semibold">
                {selectedSubcategory 
                  ? categories.find(cat => cat.id === selectedCategory)?.subcategories.find(sub => sub.id === selectedSubcategory)?.name
                  : selectedCategory 
                    ? categories.find(cat => cat.id === selectedCategory)?.name
                    : 'All Products'
                }
              </h2>
              <p className="text-muted-foreground">
                {getFilteredProducts().length} products found
              </p>
            </div>

            {/* Product Grid */}
            <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'} gap-6`}>
              {getFilteredProducts().map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {getFilteredProducts().length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No products found matching your criteria.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}

export default CategoriesPage;