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
  Home as HomeIcon,
  Search,
  Grid3X3,
  List,
  Filter,
  SortAsc,
  Star,
  ShoppingCart,
  Heart,
  Eye,
  Smartphone,
  Laptop,
  Car,
  Shirt,
  Gamepad2,
  Headphones,
  Camera,
  Watch,
  Home,
  Dumbbell
} from 'lucide-react';

// Mock category data with hierarchical structure
const mockCategories = [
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
    id: 'automotive',
    name: 'Automotive',
    icon: Car,
    productCount: 6350,
    subcategories: [
      { id: 'parts', name: 'Car Parts', productCount: 2100, trending: false },
      { id: 'accessories', name: 'Accessories', productCount: 1890, trending: true },
      { id: 'tools', name: 'Tools', productCount: 890, trending: false },
      { id: 'tires', name: 'Tires', productCount: 670, trending: false }
    ]
  },
  {
    id: 'fashion',
    name: 'Fashion',
    icon: Shirt,
    productCount: 12300,
    subcategories: [
      { id: 'mens', name: "Men's Clothing", productCount: 4500, trending: true },
      { id: 'womens', name: "Women's Clothing", productCount: 5200, trending: true },
      { id: 'shoes', name: 'Shoes', productCount: 1800, trending: false },
      { id: 'accessories-fashion', name: 'Accessories', productCount: 800, trending: false }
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
      { id: 'gaming-accessories', name: 'Gaming Accessories', productCount: 1120, trending: false },
      { id: 'pc-gaming', name: 'PC Gaming', productCount: 500, trending: true }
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

// Mock product data
const mockProducts = [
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
    rating: 4.8,
    reviews: 3421,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
    categoryId: 'headphones',
    trending: true,
    inStock: false
  },
  {
    id: 'prod-5',
    name: 'Canon EOS R6',
    price: 2299,
    originalPrice: 2499,
    rating: 4.6,
    reviews: 543,
    image: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=300&h=300&fit=crop',
    categoryId: 'cameras',
    trending: false,
    inStock: true
  },
  {
    id: 'prod-6',
    name: 'Apple Watch Series 9',
    price: 429,
    originalPrice: 499,
    rating: 4.7,
    reviews: 1234,
    image: 'https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=300&h=300&fit=crop',
    categoryId: 'watches',
    trending: true,
    inStock: true
  }
];

function CategoriesEnterprise() {
  const [expandedCategories, setExpandedCategories] = useState<string[]>(['electronics']);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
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
    let products = mockProducts;

    // Filter by selected category/subcategory
    if (selectedSubcategory) {
      products = products.filter(p => p.categoryId === selectedSubcategory);
    } else if (selectedCategory) {
      const category = mockCategories.find(c => c.id === selectedCategory);
      if (category) {
        const subcategoryIds = category.subcategories.map(s => s.id);
        products = products.filter(p => subcategoryIds.includes(p.categoryId));
      }
    }

    // Filter by search term
    if (searchTerm) {
      products = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort products
    switch (sortBy) {
      case 'price-low':
        return products.sort((a, b) => a.price - b.price);
      case 'price-high':
        return products.sort((a, b) => b.price - a.price);
      case 'rating':
        return products.sort((a, b) => b.rating - a.rating);
      case 'newest':
        return products.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return products.sort((a, b) => b.trending ? 1 : -1);
    }
  };

  const CategoryTree = () => (
    <div className="space-y-1">
      <div className="p-3 border-b">
        <h3 className="font-semibold text-lg">All Categories</h3>
        <p className="text-sm text-muted-foreground">Browse our product categories</p>
      </div>
      
      {mockCategories.map(category => (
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

  const ProductCard = ({ product }: { product: typeof mockProducts[0] }) => (
    <Card className="group hover:shadow-lg transition-all duration-300">
      <CardContent className="p-4">
        <div className="relative mb-3">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-48 object-cover rounded-lg"
          />
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-2 right-2 bg-white/90 hover:bg-white"
            onClick={() => toggleFavorite(product.id)}
          >
            <Heart 
              className={`h-4 w-4 ${
                favorites.includes(product.id) 
                  ? 'fill-red-500 text-red-500' 
                  : 'text-gray-600'
              }`} 
            />
          </Button>
          {product.trending && (
            <Badge className="absolute top-2 left-2 bg-primary">
              Trending
            </Badge>
          )}
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center">
              <Badge variant="destructive">Out of Stock</Badge>
            </div>
          )}
        </div>
        
        <div className="space-y-2">
          <h3 className="font-semibold text-sm line-clamp-2">{product.name}</h3>
          
          <div className="flex items-center gap-1">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${
                    i < Math.floor(product.rating) 
                      ? 'fill-yellow-400 text-yellow-400' 
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">
              {product.rating} ({product.reviews})
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg">${product.price}</span>
              {product.originalPrice > product.price && (
                <span className="text-sm text-muted-foreground line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>
            {product.originalPrice > product.price && (
              <Badge variant="destructive" className="text-xs">
                Save ${product.originalPrice - product.price}
              </Badge>
            )}
          </div>
          
          <div className="flex gap-2">
            <Button className="flex-1" size="sm" disabled={!product.inStock}>
              <ShoppingCart className="h-4 w-4 mr-1" />
              Add to Cart
            </Button>
            <Button variant="outline" size="sm">
              <Eye className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <MainEcommerceLayout>
      <div className="min-h-screen bg-background">
        {/* Breadcrumb Navigation */}
        <div className="bg-white dark:bg-gray-800 border-b">
          <div className="max-w-[1500px] mx-auto px-6 py-3">
            <nav className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
              <Link href="/" className="hover:text-primary flex items-center transition-colors">
                <HomeIcon className="w-4 h-4 mr-1" />
                Home
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground font-medium">Categories</span>
              {selectedCategory && (
                <>
                  <ChevronRight className="w-4 h-4" />
                  <span className="text-foreground font-medium">
                    {mockCategories.find(c => c.id === selectedCategory)?.name}
                  </span>
                </>
              )}
              {selectedSubcategory && (
                <>
                  <ChevronRight className="w-4 h-4" />
                  <span className="text-foreground font-medium">
                    {mockCategories
                      .find(c => c.id === selectedCategory)
                      ?.subcategories.find(s => s.id === selectedSubcategory)?.name}
                  </span>
                </>
              )}
            </nav>
          </div>
        </div>

        <div className="max-w-[1500px] mx-auto px-6 py-6">
          <div className="grid grid-cols-12 gap-6">
            {/* Left Sidebar - Category Tree */}
            <div className="col-span-3">
              <Card className="sticky top-6">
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

              {/* Products Grid */}
              {selectedCategory || selectedSubcategory ? (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold">
                        {selectedSubcategory 
                          ? mockCategories
                              .find(c => c.id === selectedCategory)
                              ?.subcategories.find(s => s.id === selectedSubcategory)?.name
                          : mockCategories.find(c => c.id === selectedCategory)?.name
                        }
                      </h2>
                      <p className="text-muted-foreground">
                        {getFilteredProducts().length} products found
                      </p>
                    </div>
                  </div>
                  
                  <div className={`grid gap-4 ${
                    viewMode === 'grid' 
                      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                      : 'grid-cols-1'
                  }`}>
                    {getFilteredProducts().map(product => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                  
                  {getFilteredProducts().length === 0 && (
                    <Card className="text-center py-12">
                      <CardContent>
                        <Search className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                        <h3 className="text-lg font-semibold mb-2">No products found</h3>
                        <p className="text-muted-foreground">
                          Try adjusting your search or browse different categories
                        </p>
                      </CardContent>
                    </Card>
                  )}
                </div>
              ) : (
                <Card className="text-center py-12">
                  <CardContent>
                    <Grid3X3 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Select a Category</h3>
                    <p className="text-muted-foreground">
                      Choose a category from the left sidebar to browse products
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}

export default CategoriesEnterprise;