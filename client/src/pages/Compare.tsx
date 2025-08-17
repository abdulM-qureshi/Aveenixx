import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  Search, 
  Plus, 
  X, 
  Star, 
  ShoppingCart, 
  Heart, 
  BarChart3,
  Save,
  Share2,
  Download,
  Filter
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  category: string;
  features: {
    [key: string]: string | number | boolean;
  };
  specifications: {
    [key: string]: string | number;
  };
  availability: 'in-stock' | 'low-stock' | 'out-of-stock';
  shippingInfo: string;
}

export default function Compare() {
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showSearch, setShowSearch] = useState(true);
  const [compareList, setCompareList] = useState<string[]>([]);

  // Fetch all products from API for search
  const { data: allProducts = [], isLoading } = useQuery({
    queryKey: ['/api/products'],
    select: (data: any[]) => data.map(product => {
      return {
        id: product.id,
        name: product.name,
        brand: product.brand || 'Unknown Brand',
        price: Number(product.price) || 0,
        originalPrice: Number(product.originalPrice) || undefined,
        rating: Number(product.rating) || 0,
        reviewCount: Number(product.reviewCount) || 0,
        image: product.imageUrl || product.imageUrl2 || product.imageUrl3 || product.imageUrl4,
        category: product.category || 'Uncategorized',
        features: product.features || {},
        specifications: product.specifications || {},
        availability: (product.isInStock ? 'in-stock' : 'out-of-stock') as 'in-stock' | 'low-stock' | 'out-of-stock',
        shippingInfo: product.shippingInfo || 'Standard shipping available'
      };
    })
  });

  // Load compare list from localStorage on mount
  useEffect(() => {
    const savedList = localStorage.getItem('compareList');
    if (savedList) {
      const compareIds = JSON.parse(savedList);
      setCompareList(compareIds);
      
      // Find products that match the saved IDs
      if (allProducts.length > 0) {
        const productsToCompare = allProducts.filter(product => 
          compareIds.includes(product.id)
        );
        setSelectedProducts(productsToCompare);
      }
    }
  }, [allProducts]);

  const filteredProducts = allProducts.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    !selectedProducts.some(selected => selected.id === product.id)
  );

  const addProduct = (product: Product) => {
    const newSelectedProducts = [...selectedProducts, product];
    setSelectedProducts(newSelectedProducts);
    
    const newCompareList = [...compareList, product.id];
    setCompareList(newCompareList);
    localStorage.setItem('compareList', JSON.stringify(newCompareList));
    
    // Dispatch custom event to update navbar count
    window.dispatchEvent(new CustomEvent('compareUpdated'));
  };

  const removeProduct = (productId: string) => {
    const newSelectedProducts = selectedProducts.filter(p => p.id !== productId);
    setSelectedProducts(newSelectedProducts);
    
    const newCompareList = compareList.filter(id => id !== productId);
    setCompareList(newCompareList);
    localStorage.setItem('compareList', JSON.stringify(newCompareList));
    
    // Dispatch custom event to update navbar count
    window.dispatchEvent(new CustomEvent('compareUpdated'));
  };

  const clearAll = () => {
    setSelectedProducts([]);
    setCompareList([]);
    localStorage.removeItem('compareList');
    
    // Dispatch custom event to update navbar count
    window.dispatchEvent(new CustomEvent('compareUpdated'));
  };

  const getAllSpecifications = () => {
    const allSpecs = new Set<string>();
    selectedProducts.forEach(product => {
      Object.keys(product.specifications).forEach(spec => allSpecs.add(spec));
      Object.keys(product.features).forEach(feature => allSpecs.add(feature));
    });
    return Array.from(allSpecs);
  };

  return (
    <MainEcommerceLayout>
      <div className="space-y-4">
        {/* Standard Hero Banner */}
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
                  <Filter className="w-8 h-8" style={{ color: 'var(--primary-color)' }} />
                </div>
              </div>
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-3">
                Compare Products
              </h1>
              <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
                Compare products' features, pricing, and specifications side-by-side. Add as many products as you need to make informed decisions.
              </p>
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-24 h-24 rounded-full -translate-x-12 -translate-y-12 animate-pulse" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 5%, transparent)' }}></div>
          <div className="absolute bottom-0 right-0 w-32 h-32 rounded-full translate-x-16 translate-y-16 animate-pulse delay-1000" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 5%, transparent)' }}></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 rounded-full animate-bounce delay-500" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)' }}></div>
          <div className="absolute top-1/3 right-1/3 w-8 h-8 rounded-full animate-ping delay-700" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)' }}></div>
        </div>

        {/* Compact Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg border">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
              <BarChart3 className="h-4 w-4" />
              <span className="text-sm font-medium">
                {selectedProducts.length} products selected
              </span>
            </div>
            {selectedProducts.length > 0 && (
              <Button 
                variant="outline" 
                size="sm" 
                onClick={clearAll}
                className="text-red-600 hover:text-red-700 dark:text-red-400 h-7"
              >
                <X className="h-3 w-3 mr-1" />
                Clear
              </Button>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="h-7" disabled={selectedProducts.length === 0}>
              <Save className="h-3 w-3 mr-1" />
              Save
            </Button>
            <Button variant="outline" size="sm" className="h-7" disabled={selectedProducts.length === 0}>
              <Share2 className="h-3 w-3 mr-1" />
              Share
            </Button>
            <Button variant="outline" size="sm" className="h-7" disabled={selectedProducts.length === 0}>
              <Download className="h-3 w-3 mr-1" />
              Export
            </Button>
          </div>
        </div>

        {/* Add Products - Compact Search */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border p-3">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-medium text-sm">Add Products</h3>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setShowSearch(!showSearch)}
              className="h-7"
            >
              <Plus className="h-3 w-3 mr-1" />
              {showSearch ? 'Hide' : 'Show'} Search
            </Button>
          </div>
          
          {showSearch && (
            <div className="space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-3 w-3" />
                <Input
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 h-8 text-sm"
                />
              </div>
              
              {searchTerm && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 max-h-48 overflow-y-auto">
                  {filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-2 p-2 border rounded hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer"
                      onClick={() => addProduct(product)}
                    >
                      <div className="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded overflow-hidden">
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-8 h-8 object-cover"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none';
                              const parent = target.parentElement;
                              if (parent) {
                                parent.innerHTML = '<div class="w-8 h-8 bg-gray-200 dark:bg-gray-600 rounded flex items-center justify-center text-xs">📦</div>';
                              }
                            }}
                          />
                        ) : (
                          <div className="w-8 h-8 bg-gray-200 dark:bg-gray-600 rounded flex items-center justify-center text-xs">📦</div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium truncate text-xs">{product.name}</h4>
                        <p className="text-blue-600 dark:text-blue-400 font-semibold text-xs">
                          ${product.price.toFixed(2)}
                        </p>
                      </div>
                      <Plus className="h-3 w-3 text-gray-400" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Horizontal Comparison Cards */}
        {selectedProducts.length > 0 && (
          <div className="space-y-3">
            {/* Product Images Row */}
            <div className="grid gap-3" style={{ gridTemplateColumns: `200px repeat(${selectedProducts.length}, 1fr)` }}>
              <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3 flex items-center">
                <span className="font-medium text-sm">Products</span>
              </div>
              {selectedProducts.map((product) => (
                <div key={product.id} className="bg-white dark:bg-gray-800 rounded-lg border p-3 relative">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeProduct(product.id)}
                    className="absolute top-1 right-1 h-6 w-6 p-0 text-gray-400 hover:text-red-600"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                  <div className="text-center space-y-2">
                    <div className="w-16 h-16 mx-auto bg-gray-100 dark:bg-gray-700 rounded overflow-hidden">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-16 h-16 object-cover"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                            const parent = target.parentElement;
                            if (parent) {
                              parent.innerHTML = '<div class="w-16 h-16 bg-gray-200 dark:bg-gray-600 rounded flex items-center justify-center text-sm">📦</div>';
                            }
                          }}
                        />
                      ) : (
                        <div className="w-16 h-16 bg-gray-200 dark:bg-gray-600 rounded flex items-center justify-center text-sm">📦</div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-medium text-xs text-gray-900 dark:text-white line-clamp-2 mb-1">
                        {product.name}
                      </h3>
                      <p className="text-xs text-gray-500">{product.brand}</p>
                      <Badge variant="secondary" className="text-xs mt-1">
                        {product.category}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Comparison Rows */}
            <div className="space-y-2">
              {/* Price */}
              <div className="grid gap-3" style={{ gridTemplateColumns: `200px repeat(${selectedProducts.length}, 1fr)` }}>
                <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3 flex items-center">
                  <span className="font-medium text-sm">Price</span>
                </div>
                {selectedProducts.map((product) => (
                  <div key={product.id} className="bg-white dark:bg-gray-800 rounded-lg border p-3 text-center">
                    <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
                      ${product.price.toFixed(2)}
                    </p>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <p className="text-xs text-gray-500 line-through">
                        ${product.originalPrice.toFixed(2)}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Rating */}
              <div className="grid gap-3" style={{ gridTemplateColumns: `200px repeat(${selectedProducts.length}, 1fr)` }}>
                <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3 flex items-center">
                  <span className="font-medium text-sm">Rating</span>
                </div>
                {selectedProducts.map((product) => (
                  <div key={product.id} className="bg-white dark:bg-gray-800 rounded-lg border p-3 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{product.rating}</span>
                    </div>
                    <p className="text-xs text-gray-500">({product.reviewCount})</p>
                  </div>
                ))}
              </div>

              {/* Availability */}
              <div className="grid gap-3" style={{ gridTemplateColumns: `200px repeat(${selectedProducts.length}, 1fr)` }}>
                <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3 flex items-center">
                  <span className="font-medium text-sm">Availability</span>
                </div>
                {selectedProducts.map((product) => (
                  <div key={product.id} className="bg-white dark:bg-gray-800 rounded-lg border p-3 text-center">
                    <Badge 
                      variant={product.availability === 'in-stock' ? 'default' : 
                             product.availability === 'low-stock' ? 'secondary' : 'destructive'}
                      className={`text-xs ${
                        product.availability === 'in-stock' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' :
                        product.availability === 'low-stock' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300' :
                        'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                      }`}
                    >
                      {product.availability === 'in-stock' ? 'In Stock' :
                       product.availability === 'low-stock' ? 'Low Stock' : 'Out of Stock'}
                    </Badge>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="grid gap-3" style={{ gridTemplateColumns: `200px repeat(${selectedProducts.length}, 1fr)` }}>
                <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3 flex items-center">
                  <span className="font-medium text-sm">Actions</span>
                </div>
                {selectedProducts.map((product) => (
                  <div key={product.id} className="bg-white dark:bg-gray-800 rounded-lg border p-3">
                    <div className="space-y-1">
                      <Button 
                        size="sm" 
                        className="w-full h-7 text-xs bg-blue-600 hover:bg-blue-700 text-white"
                        disabled={product.availability === 'out-of-stock'}
                      >
                        <ShoppingCart className="h-3 w-3 mr-1" />
                        Add to Cart
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full h-7 text-xs"
                      >
                        <Heart className="h-3 w-3 mr-1" />
                        Wishlist
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Dynamic Specifications */}
              {getAllSpecifications().slice(0, 5).map((spec) => (
                <div key={spec} className="grid gap-3" style={{ gridTemplateColumns: `200px repeat(${selectedProducts.length}, 1fr)` }}>
                  <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3 flex items-center">
                    <span className="font-medium text-sm capitalize">
                      {spec.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </span>
                  </div>
                  {selectedProducts.map((product) => (
                    <div key={product.id} className="bg-white dark:bg-gray-800 rounded-lg border p-3 text-center">
                      <span className="text-sm">
                        {product.specifications[spec] || product.features[spec] || '-'}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {selectedProducts.length === 0 && (
          <div className="text-center py-8 bg-white dark:bg-gray-800 rounded-lg border">
            <BarChart3 className="h-12 w-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Start Comparing Products
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 max-w-md mx-auto">
              Add up to 4 products to compare features and specifications.
            </p>
            <Button onClick={() => setShowSearch(true)} size="sm">
              <Plus className="h-3 w-3 mr-1" />
              Add Products
            </Button>
          </div>
        )}
      </div>
    </MainEcommerceLayout>
  );
}