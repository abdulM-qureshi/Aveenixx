import { useState, useEffect } from 'react';
import { 
  Search, 
  Plus, 
  X, 
  Star, 
  ShoppingCart, 
  Heart, 
  Check, 
  Minus,
  RotateCw,
  Filter
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [showSearch, setShowSearch] = useState(true);

  // Sample products for demonstration
  const allProducts: Product[] = [
    {
      id: '1',
      name: 'Wireless Bluetooth Headphones Pro',
      brand: 'TechSound',
      price: 89.99,
      originalPrice: 199.99,
      rating: 4.8,
      reviewCount: 1247,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
      category: 'Electronics',
      features: {
        'Noise Canceling': true,
        'Wireless': true,
        'Battery Life': '30 hours',
        'Water Resistant': true,
        'Voice Assistant': true,
        'Quick Charge': true
      },
      specifications: {
        'Driver Size': '40mm',
        'Frequency Response': '20Hz - 20kHz',
        'Impedance': '32 ohms',
        'Weight': '250g',
        'Bluetooth Version': '5.0',
        'Charging Time': '2 hours'
      },
      availability: 'in-stock',
      shippingInfo: 'Free shipping, arrives tomorrow'
    },
    {
      id: '2',
      name: 'Premium Wireless Earbuds',
      brand: 'AudioMax',
      price: 129.99,
      originalPrice: 179.99,
      rating: 4.6,
      reviewCount: 892,
      image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=300&h=300&fit=crop',
      category: 'Electronics',
      features: {
        'Noise Canceling': true,
        'Wireless': true,
        'Battery Life': '24 hours',
        'Water Resistant': true,
        'Voice Assistant': true,
        'Quick Charge': false
      },
      specifications: {
        'Driver Size': '11mm',
        'Frequency Response': '20Hz - 40kHz',
        'Impedance': '16 ohms',
        'Weight': '5.4g per earbud',
        'Bluetooth Version': '5.2',
        'Charging Time': '1.5 hours'
      },
      availability: 'in-stock',
      shippingInfo: 'Free shipping, arrives in 2-3 days'
    },
    {
      id: '3',
      name: 'Gaming Mechanical Keyboard',
      brand: 'GamePro',
      price: 159.99,
      rating: 4.7,
      reviewCount: 743,
      image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=300&h=300&fit=crop',
      category: 'Electronics',
      features: {
        'RGB Lighting': true,
        'Mechanical Switches': true,
        'Programmable Keys': true,
        'USB Passthrough': true,
        'Wrist Rest': true,
        'Wireless': false
      },
      specifications: {
        'Switch Type': 'Cherry MX Blue',
        'Key Layout': 'Full Size (104 keys)',
        'Polling Rate': '1000Hz',
        'Response Time': '1ms',
        'Cable Length': '1.8m',
        'Weight': '1.2kg'
      },
      availability: 'low-stock',
      shippingInfo: 'Free shipping, arrives in 3-5 days'
    },
    {
      id: '4',
      name: 'Ergonomic Office Chair',
      brand: 'ComfortSeating',
      price: 299.99,
      originalPrice: 499.99,
      rating: 4.5,
      reviewCount: 1834,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop',
      category: 'Furniture',
      features: {
        'Lumbar Support': true,
        'Adjustable Height': true,
        'Armrest Adjustment': true,
        'Reclining': true,
        'Swivel Base': true,
        'Memory Foam': true
      },
      specifications: {
        'Max Weight Capacity': '300 lbs',
        'Seat Height Range': '18-22 inches',
        'Backrest Height': '26 inches',
        'Seat Dimensions': '20" x 20"',
        'Base Diameter': '27 inches',
        'Warranty': '5 years'
      },
      availability: 'in-stock',
      shippingInfo: 'Free shipping, arrives in 5-7 days'
    }
  ];

  useEffect(() => {
    if (searchTerm) {
      const results = allProducts.filter(product => 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, [searchTerm]);

  const addProductToCompare = (product: Product) => {
    if (selectedProducts.length >= 4) {
      alert('You can compare up to 4 products at a time');
      return;
    }
    if (selectedProducts.find(p => p.id === product.id)) {
      return; // Product already added
    }
    setSelectedProducts([...selectedProducts, product]);
    setSearchTerm('');
    setSearchResults([]);
  };

  const removeProductFromCompare = (productId: string) => {
    setSelectedProducts(selectedProducts.filter(p => p.id !== productId));
  };

  const clearAllProducts = () => {
    setSelectedProducts([]);
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'in-stock': return 'text-green-600';
      case 'low-stock': return 'text-yellow-600';
      case 'out-of-stock': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getAvailabilityText = (availability: string) => {
    switch (availability) {
      case 'in-stock': return 'In Stock';
      case 'low-stock': return 'Low Stock';
      case 'out-of-stock': return 'Out of Stock';
      default: return 'Unknown';
    }
  };

  const renderFeatureValue = (value: string | number | boolean) => {
    if (typeof value === 'boolean') {
      return value ? (
        <Check className="w-5 h-5 text-green-600 mx-auto" />
      ) : (
        <X className="w-5 h-5 text-red-600 mx-auto" />
      );
    }
    return <span className="text-center">{value}</span>;
  };

  // Get all unique features and specifications for comparison
  const allFeatures = Array.from(
    new Set(selectedProducts.flatMap(p => Object.keys(p.features)))
  );
  const allSpecifications = Array.from(
    new Set(selectedProducts.flatMap(p => Object.keys(p.specifications)))
  );

  return (
    <MainEcommerceLayout subtitle="Compare">
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Hero Section */}
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
              <Filter className="w-16 h-16 mx-auto text-blue-600 mb-6" />
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Compare Products
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Select multiple products to compare their features, pricing, and specifications side-by-side.
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Search and Add Products */}
        {(selectedProducts.length < 4 || showSearch) && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center">
                  <Plus className="w-5 h-5 mr-2" />
                  Add Products to Compare ({selectedProducts.length}/4)
                </span>
                {selectedProducts.length > 0 && (
                  <Button variant="outline" size="sm" onClick={clearAllProducts}>
                    <RotateCw className="w-4 h-4 mr-2" />
                    Clear All
                  </Button>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search for products to compare..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              {searchResults.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {searchResults.map((product) => (
                    <div
                      key={product.id}
                      className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start space-x-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-sm line-clamp-2">{product.name}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{product.brand}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="font-bold text-sm">${product.price}</span>
                            <Button
                              size="sm"
                              onClick={() => addProductToCompare(product)}
                              disabled={selectedProducts.find(p => p.id === product.id) !== undefined}
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {searchTerm && searchResults.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No products found for "{searchTerm}"
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Comparison Table */}
        {selectedProducts.length > 0 ? (
          <div className="space-y-8">
            {/* Product Overview */}
            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-gray-700">
                        <th className="text-left p-4 font-semibold w-48">Product</th>
                        {selectedProducts.map((product) => (
                          <th key={product.id} className="text-center p-4 w-64">
                            <div className="relative">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="absolute -top-2 -right-2 z-10"
                                onClick={() => removeProductFromCompare(product.id)}
                              >
                                <X className="w-4 h-4" />
                              </Button>
                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-32 h-32 object-cover rounded-lg mx-auto mb-3"
                              />
                              <h3 className="font-semibold text-sm line-clamp-2 mb-2">
                                {product.name}
                              </h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                                {product.brand}
                              </p>
                              <Badge className="mb-2">{product.category}</Badge>
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {/* Price */}
                      <tr className="border-b border-gray-100 dark:border-gray-800">
                        <td className="p-4 font-semibold bg-gray-50 dark:bg-gray-800">Price</td>
                        {selectedProducts.map((product) => (
                          <td key={product.id} className="p-4 text-center">
                            <div className="space-y-1">
                              <div className="text-2xl font-bold text-green-600">
                                ${product.price}
                              </div>
                              {product.originalPrice && (
                                <div className="text-sm text-gray-500 line-through">
                                  ${product.originalPrice}
                                </div>
                              )}
                            </div>
                          </td>
                        ))}
                      </tr>

                      {/* Rating */}
                      <tr className="border-b border-gray-100 dark:border-gray-800">
                        <td className="p-4 font-semibold bg-gray-50 dark:bg-gray-800">Rating</td>
                        {selectedProducts.map((product) => (
                          <td key={product.id} className="p-4 text-center">
                            <div className="flex items-center justify-center space-x-1 mb-1">
                              <Star className="w-4 h-4 text-yellow-400 fill-current" />
                              <span className="font-semibold">{product.rating}</span>
                            </div>
                            <div className="text-sm text-gray-500">
                              ({product.reviewCount} reviews)
                            </div>
                          </td>
                        ))}
                      </tr>

                      {/* Availability */}
                      <tr className="border-b border-gray-100 dark:border-gray-800">
                        <td className="p-4 font-semibold bg-gray-50 dark:bg-gray-800">Availability</td>
                        {selectedProducts.map((product) => (
                          <td key={product.id} className="p-4 text-center">
                            <div className={`font-semibold mb-1 ${getAvailabilityColor(product.availability)}`}>
                              {getAvailabilityText(product.availability)}
                            </div>
                            <div className="text-sm text-gray-500">
                              {product.shippingInfo}
                            </div>
                          </td>
                        ))}
                      </tr>

                      {/* Actions */}
                      <tr className="border-b border-gray-100 dark:border-gray-800">
                        <td className="p-4 font-semibold bg-gray-50 dark:bg-gray-800">Actions</td>
                        {selectedProducts.map((product) => (
                          <td key={product.id} className="p-4 text-center">
                            <div className="space-y-2">
                              <Button className="w-full" size="sm">
                                <ShoppingCart className="w-4 h-4 mr-2" />
                                Add to Cart
                              </Button>
                              <Button variant="outline" className="w-full" size="sm">
                                <Heart className="w-4 h-4 mr-2" />
                                Wishlist
                              </Button>
                            </div>
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Features Comparison */}
            {allFeatures.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Features Comparison</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <tbody>
                        {allFeatures.map((feature) => (
                          <tr key={feature} className="border-b border-gray-100 dark:border-gray-800">
                            <td className="p-4 font-semibold bg-gray-50 dark:bg-gray-800 w-48">
                              {feature}
                            </td>
                            {selectedProducts.map((product) => (
                              <td key={product.id} className="p-4 text-center w-64">
                                {renderFeatureValue(product.features[feature] || '-')}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Specifications Comparison */}
            {allSpecifications.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Technical Specifications</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <tbody>
                        {allSpecifications.map((spec) => (
                          <tr key={spec} className="border-b border-gray-100 dark:border-gray-800">
                            <td className="p-4 font-semibold bg-gray-50 dark:bg-gray-800 w-48">
                              {spec}
                            </td>
                            {selectedProducts.map((product) => (
                              <td key={product.id} className="p-4 text-center w-64">
                                {product.specifications[spec] || '-'}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        ) : (
          /* Empty State */
          <Card>
            <CardContent className="p-12 text-center">
              <Filter className="w-16 h-16 mx-auto text-gray-400 mb-6" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                No Products Selected
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
                Search and add products above to start comparing their features, specifications, and pricing.
              </p>
              <Button onClick={() => setShowSearch(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Products to Compare
              </Button>
            </CardContent>
          </Card>
        )}
        </div>
      </div>
    </MainEcommerceLayout>
  );
}