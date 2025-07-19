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
  Filter,
  Download,
  Save,
  Share2,
  TrendingUp,
  Bell,
  BarChart3,
  Clock,
  Zap,
  Eye,
  BookmarkPlus,
  AlertCircle,
  Lightbulb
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
  const [savedComparisons, setSavedComparisons] = useState<string[]>([]);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [priceAlerts, setPriceAlerts] = useState<{[key: string]: boolean}>({});
  const [comparisonName, setComparisonName] = useState('');
  const [showSaveModal, setShowSaveModal] = useState(false);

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

  const saveComparison = () => {
    if (comparisonName && selectedProducts.length > 0) {
      setSavedComparisons([...savedComparisons, comparisonName]);
      setShowSaveModal(false);
      setComparisonName('');
    }
  };

  const exportComparison = (format: 'pdf' | 'excel') => {
    // Generate export data
    const exportData = {
      title: 'Product Comparison Report',
      date: new Date().toLocaleDateString(),
      products: selectedProducts,
      features: allFeatures,
      specifications: allSpecifications
    };
    console.log(`Exporting ${format}:`, exportData);
    alert(`Comparison exported as ${format.toUpperCase()}`);
  };

  const shareComparison = () => {
    const url = `${window.location.origin}/compare?products=${selectedProducts.map(p => p.id).join(',')}`;
    navigator.clipboard.writeText(url);
    alert('Comparison link copied to clipboard!');
  };

  const togglePriceAlert = (productId: string) => {
    setPriceAlerts(prev => ({
      ...prev,
      [productId]: !prev[productId]
    }));
  };

  const getAIInsights = () => {
    const insights = [
      "The Wireless Bluetooth Headphones Pro offers the best value with 30-hour battery life",
      "Premium Wireless Earbuds have the highest audio quality with 40kHz frequency response",
      "Consider the Gaming Keyboard if RGB lighting is important to you",
      "Office Chair provides excellent ergonomic support for long work sessions"
    ];
    return insights.slice(0, selectedProducts.length);
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'in-stock': return '';
      case 'low-stock': return '';
      case 'out-of-stock': return '';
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
        <Check className="w-5 h-5 mx-auto" style={{ color: 'var(--primary-color)' }} />
      ) : (
        <X className="w-5 h-5 mx-auto" style={{ color: 'var(--primary-color)' }} />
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
                  <Filter className="w-8 h-8" style={{ color: 'var(--primary-color)' }} />
                </div>
              </div>
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-3">
                Compare Products
              </h1>
              <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
                Select multiple products to compare their features, pricing, and specifications side-by-side. Make informed decisions with detailed comparisons.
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
        
        {/* Enhanced Action Bar */}
        {selectedProducts.length > 0 && (
          <Card className="mb-3" style={{ background: 'linear-gradient(to right, color-mix(in srgb, var(--primary-color) 8%, transparent), color-mix(in srgb, var(--primary-color) 12%, transparent))', borderColor: 'color-mix(in srgb, var(--primary-color) 30%, transparent)' }}>
            <CardContent className="p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-4 h-4" style={{ color: 'var(--primary-color)' }} />
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">Comparing {selectedProducts.length} Products</span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowAnalytics(!showAnalytics)}
                    className="h-8 px-2 text-xs"
                  >
                    <TrendingUp className="w-3 h-3 mr-1" />
                    AI Insights
                  </Button>
                </div>
                
                <div className="flex items-center gap-1">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowSaveModal(true)}
                    className="h-8 px-2 text-xs"
                  >
                    <Save className="w-3 h-3 mr-1" />
                    Save
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={shareComparison}
                    className="h-8 px-2 text-xs"
                  >
                    <Share2 className="w-3 h-3 mr-1" />
                    Share
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => exportComparison('pdf')}
                    className="h-8 px-2 text-xs hidden sm:flex"
                  >
                    <Download className="w-3 h-3 mr-1" />
                    PDF
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => exportComparison('excel')}
                    className="h-8 px-2 text-xs hidden sm:flex"
                  >
                    <Download className="w-3 h-3 mr-1" />
                    Excel
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* AI Insights Panel */}
        {showAnalytics && selectedProducts.length > 0 && (
          <Card className="mb-3" style={{ background: 'color-mix(in srgb, var(--primary-color) 8%, transparent)', borderColor: 'color-mix(in srgb, var(--primary-color) 30%, transparent)' }}>
            <CardContent className="p-3">
              <h3 className="text-base sm:text-lg font-semibold mb-2 flex items-center text-gray-900 dark:text-white">
                <Lightbulb className="w-4 h-4 mr-2" style={{ color: 'var(--primary-color)' }} />
                AI-Powered Insights
              </h3>
              <div className="grid gap-2">
                {getAIInsights().map((insight, index) => (
                  <div key={index} className="flex items-start gap-2 p-2 bg-white dark:bg-gray-800 rounded-lg">
                    <Zap className="w-3 h-3 mt-0.5 flex-shrink-0" style={{ color: 'var(--primary-color)' }} />
                    <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">{insight}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Search and Add Products */}
        {(selectedProducts.length < 4 || showSearch) && (
          <Card className="mb-3">
            <CardContent className="p-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <h3 className="text-base sm:text-lg font-semibold flex items-center">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Products to Compare ({selectedProducts.length}/4)
                </h3>
                {selectedProducts.length > 0 && (
                  <Button variant="outline" size="sm" onClick={clearAllProducts} className="h-8 px-2 text-xs">
                    <RotateCw className="w-3 h-3 mr-1" />
                    Clear All
                  </Button>
                )}
              </div>


              {searchResults.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {searchResults.map((product) => (
                    <div
                      key={product.id}
                      className="border border-gray-200 dark:border-gray-700 rounded-lg p-3 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start space-x-2">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-xs line-clamp-2">{product.name}</h3>
                          <p className="text-xs text-gray-600 dark:text-gray-400">{product.brand}</p>
                          <div className="flex items-center justify-between mt-1">
                            <span className="font-bold text-xs">${product.price}</span>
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
          <div className="space-y-6">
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
                              <div className="text-2xl font-bold" style={{ color: 'var(--primary-color)' }}>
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
                              <Star className="w-4 h-4 fill-current" style={{ color: 'var(--primary-color)' }} />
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
                            <div className={`font-semibold mb-1 ${getAvailabilityColor(product.availability)}`} style={{ color: product.availability === 'in-stock' || product.availability === 'low-stock' || product.availability === 'out-of-stock' ? 'var(--primary-color)' : undefined }}>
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
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => togglePriceAlert(product.id)}
                                style={priceAlerts[product.id] ? { backgroundColor: 'color-mix(in srgb, var(--primary-color) 15%, transparent)', borderColor: 'var(--primary-color)' } : {}}
                              >
                                <Bell className="w-4 h-4 mr-1" />
                                {priceAlerts[product.id] ? 'Alert On' : 'Price Alert'}
                              </Button>
                              <Button className="w-full" size="sm" style={{ backgroundColor: 'var(--primary-color)', borderColor: 'var(--primary-color)' }}>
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
              <Filter className="w-16 h-16 mx-auto mb-6" style={{ color: 'var(--primary-color)' }} />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                No Products Selected
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
                Search and add products above to start comparing their features, specifications, and pricing.
              </p>
              <Button onClick={() => setShowSearch(true)} style={{ backgroundColor: 'var(--primary-color)', borderColor: 'var(--primary-color)' }}>
                <Plus className="w-4 h-4 mr-2" />
                Add Products to Compare
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Comparison History & Popular Comparisons */}
        {selectedProducts.length === 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
            {/* Saved Comparisons */}
            <Card>
              <CardContent className="p-4">
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  <BookmarkPlus className="w-5 h-5 mr-2" />
                  Your Saved Comparisons
                </h3>
                {savedComparisons.length > 0 ? (
                  <div className="space-y-2">
                    {savedComparisons.slice(0, 5).map((comparison, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span className="text-sm font-medium">{comparison}</span>
                        <div className="flex items-center gap-1">
                          <Button size="sm" variant="outline">Load</Button>
                          <Button size="sm" variant="outline">
                            <Share2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">No saved comparisons yet</p>
                )}
              </CardContent>
            </Card>

            {/* Popular Comparisons */}
            <Card>
              <CardContent className="p-4">
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  Popular Comparisons
                </h3>
                <div className="space-y-2">
                  {[
                    { name: "iPhone 15 vs Samsung Galaxy S24", views: "12.3k", category: "Smartphones" },
                    { name: "MacBook Pro vs Dell XPS 13", views: "8.7k", category: "Laptops" },
                    { name: "Sony WH-1000XM4 vs Bose QC35 II", views: "6.2k", category: "Headphones" },
                    { name: "Herman Miller vs Steelcase Chairs", views: "4.8k", category: "Furniture" },
                    { name: "Tesla Model 3 vs BMW i4", views: "3.9k", category: "Electric Cars" }
                  ].map((comparison, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors">
                      <div className="min-w-0 flex-1">
                        <span className="text-sm font-medium block truncate">{comparison.name}</span>
                        <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                          <span>{comparison.category}</span>
                          <span>•</span>
                          <div className="flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            {comparison.views} views
                          </div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline" className="ml-2 flex-shrink-0">
                        <Eye className="w-3 h-3 mr-1" />
                        View
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Comparison Analytics */}
        {selectedProducts.length >= 2 && (
          <Card className="mt-4" style={{ background: 'linear-gradient(to right, color-mix(in srgb, var(--primary-color) 8%, transparent), color-mix(in srgb, var(--primary-color) 12%, transparent))' }}>
            <CardContent className="p-4">
              <h3 className="text-lg font-semibold mb-3 flex items-center">
                <BarChart3 className="w-5 h-5 mr-2" />
                Comparison Analytics
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="text-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                  <DollarSign className="w-5 h-5 mx-auto mb-1" style={{ color: 'var(--primary-color)' }} />
                  <p className="text-lg font-bold">${Math.min(...selectedProducts.map(p => p.price)).toFixed(0)}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Lowest Price</p>
                </div>
                <div className="text-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                  <Star className="w-5 h-5 mx-auto mb-1" style={{ color: 'var(--primary-color)' }} />
                  <p className="text-lg font-bold">{Math.max(...selectedProducts.map(p => p.rating)).toFixed(1)}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Highest Rated</p>
                </div>
                <div className="text-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                  <TrendingDown className="w-5 h-5 mx-auto mb-1" style={{ color: 'var(--primary-color)' }} />
                  <p className="text-lg font-bold">{Math.round((Math.max(...selectedProducts.map(p => p.price)) - Math.min(...selectedProducts.map(p => p.price))) / Math.min(...selectedProducts.map(p => p.price)) * 100)}%</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Price Difference</p>
                </div>
                <div className="text-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                  <AlertCircle className="w-5 h-5 mx-auto mb-1" style={{ color: 'var(--primary-color)' }} />
                  <p className="text-lg font-bold">{selectedProducts.filter(p => p.availability === 'in-stock').length}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">In Stock</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
        
        {/* Save Comparison Modal */}
        {showSaveModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg max-w-md w-full mx-4">
              <h3 className="text-lg font-semibold mb-4">Save Comparison</h3>
              <Input
                type="text"
                placeholder="Enter comparison name..."
                value={comparisonName}
                onChange={(e) => setComparisonName(e.target.value)}
                className="mb-4"
              />
              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => setShowSaveModal(false)}
                >
                  Cancel
                </Button>
                <Button onClick={saveComparison}>
                  Save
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