import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Package, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Eye,
  Filter,
  ExternalLink,
  Truck,
  Store,
  Users,
  TrendingUp,
  AlertCircle,
  ShoppingCart
} from 'lucide-react';

// Mock data for different product types
const mockProducts = [
  {
    id: 'aff-001',
    name: 'Apple AirPods Pro (2nd Gen)',
    price: '$249.99',
    category: 'Electronics',
    brand: 'Apple',
    imageUrl: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=300',
    approvalStatus: 'pending',
    productType: 'affiliate',
    sourcePlatform: 'Amazon',
    commission: '8%',
    affiliateUrl: 'https://amazon.com/airpods-pro',
    createdAt: '2025-01-22'
  },
  {
    id: 'drop-001',
    name: 'Wireless Bluetooth Headphones',
    price: '$29.99',
    category: 'Electronics',
    brand: 'TechPro',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300',
    approvalStatus: 'approved',
    productType: 'dropship',
    sourcePlatform: 'AliExpress',
    supplierPrice: '$12.50',
    margin: '58%',
    createdAt: '2025-01-21'
  },
  {
    id: 'custom-001',
    name: 'AVEENIX Premium Coffee Mug',
    price: '$24.99',
    category: 'Home & Garden',
    brand: 'AVEENIX',
    imageUrl: 'https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=300',
    approvalStatus: 'published',
    productType: 'custom',
    sourcePlatform: 'AVEENIX',
    stock: 150,
    sold: 45,
    createdAt: '2025-01-20'
  },
  {
    id: 'vendor-001',
    name: 'Handcrafted Leather Wallet',
    price: '$89.99',
    category: 'Fashion',
    brand: 'CraftMaster',
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300',
    approvalStatus: 'rejected',
    productType: 'multivendor',
    sourcePlatform: 'AVEENIX',
    vendorName: 'John Smith Crafts',
    vendorCommission: '25%',
    rejectionReason: 'Images do not meet quality standards',
    createdAt: '2025-01-19'
  },
  {
    id: 'aff-002',
    name: 'Samsung Galaxy Watch 6',
    price: '$329.99',
    category: 'Electronics',
    brand: 'Samsung',
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300',
    approvalStatus: 'approved',
    productType: 'affiliate',
    sourcePlatform: 'eBay',
    commission: '6%',
    affiliateUrl: 'https://ebay.com/galaxy-watch',
    createdAt: '2025-01-22'
  },
  {
    id: 'drop-002',
    name: 'Fitness Resistance Bands Set',
    price: '$19.99',
    category: 'Sports',
    brand: 'FitGear',
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300',
    approvalStatus: 'pending',
    productType: 'dropship',
    sourcePlatform: 'AliExpress',
    supplierPrice: '$8.25',
    margin: '59%',
    createdAt: '2025-01-21'
  }
];

interface Product {
  id: string;
  name: string;
  price: string;
  category: string;
  brand: string;
  imageUrl: string;
  approvalStatus: 'pending' | 'approved' | 'published' | 'rejected';
  productType: 'affiliate' | 'dropship' | 'custom' | 'multivendor';
  sourcePlatform: string;
  createdAt: string;
  [key: string]: any;
}

export default function ProductManagementDemo() {
  const [selectedProductType, setSelectedProductType] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  // Filter products
  const filteredProducts = mockProducts.filter(product => {
    const typeMatch = selectedProductType === 'all' || product.productType === selectedProductType;
    const statusMatch = selectedStatus === 'all' || product.approvalStatus === selectedStatus;
    return typeMatch && statusMatch;
  });

  // Stats calculation
  const stats = {
    total: mockProducts.length,
    pending: mockProducts.filter(p => p.approvalStatus === 'pending').length,
    approved: mockProducts.filter(p => p.approvalStatus === 'approved').length,
    published: mockProducts.filter(p => p.approvalStatus === 'published').length,
    rejected: mockProducts.filter(p => p.approvalStatus === 'rejected').length,
    affiliate: mockProducts.filter(p => p.productType === 'affiliate').length,
    dropship: mockProducts.filter(p => p.productType === 'dropship').length,
    custom: mockProducts.filter(p => p.productType === 'custom').length,
    multivendor: mockProducts.filter(p => p.productType === 'multivendor').length,
  };

  const getProductTypeIcon = (type: string) => {
    switch (type) {
      case 'affiliate': return <ExternalLink className="w-4 h-4" />;
      case 'dropship': return <Truck className="w-4 h-4" />;
      case 'custom': return <Package className="w-4 h-4" />;
      case 'multivendor': return <Users className="w-4 h-4" />;
      default: return <Package className="w-4 h-4" />;
    }
  };

  const getProductTypeBadge = (type: string) => {
    const colors = {
      affiliate: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      dropship: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      custom: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      multivendor: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
    };
    
    return (
      <Badge className={colors[type as keyof typeof colors]}>
        {getProductTypeIcon(type)}
        <span className="ml-1 capitalize">{type}</span>
      </Badge>
    );
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Approved</Badge>;
      case 'rejected':
        return <Badge variant="destructive">Rejected</Badge>;
      case 'published':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Published</Badge>;
      default:
        return <Badge variant="secondary">Pending</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Unified Product Management</h1>
            <p className="text-xl opacity-90 mb-8">
              Manage all product types in one centralized dashboard with advanced filtering
            </p>
            
            {/* Stats Overview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="flex items-center justify-center mb-2">
                  <Package className="w-8 h-8" />
                </div>
                <div className="text-2xl font-bold">{stats.total}</div>
                <div className="text-sm opacity-90">Total Products</div>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="flex items-center justify-center mb-2">
                  <Clock className="w-8 h-8 text-orange-300" />
                </div>
                <div className="text-2xl font-bold">{stats.pending}</div>
                <div className="text-sm opacity-90">Pending Review</div>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="flex items-center justify-center mb-2">
                  <CheckCircle className="w-8 h-8 text-green-300" />
                </div>
                <div className="text-2xl font-bold">{stats.approved}</div>
                <div className="text-sm opacity-90">Approved</div>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="flex items-center justify-center mb-2">
                  <Eye className="w-8 h-8 text-blue-300" />
                </div>
                <div className="text-2xl font-bold">{stats.published}</div>
                <div className="text-sm opacity-90">Published</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Product Type Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-4 text-center">
              <ExternalLink className="w-8 h-8 mx-auto mb-2 text-blue-500" />
              <div className="text-2xl font-bold text-blue-600">{stats.affiliate}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Affiliate Products</div>
            </CardContent>
          </Card>
          
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-4 text-center">
              <Truck className="w-8 h-8 mx-auto mb-2 text-purple-500" />
              <div className="text-2xl font-bold text-purple-600">{stats.dropship}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Dropship Products</div>
            </CardContent>
          </Card>
          
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-4 text-center">
              <Package className="w-8 h-8 mx-auto mb-2 text-green-500" />
              <div className="text-2xl font-bold text-green-600">{stats.custom}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Custom Products</div>
            </CardContent>
          </Card>
          
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-4 text-center">
              <Users className="w-8 h-8 mx-auto mb-2 text-orange-500" />
              <div className="text-2xl font-bold text-orange-600">{stats.multivendor}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Multivendor Products</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Advanced Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              {/* Product Type Filter */}
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={selectedProductType === 'all' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedProductType('all')}
                >
                  All Types
                </Button>
                <Button
                  variant={selectedProductType === 'affiliate' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedProductType('affiliate')}
                  className="text-blue-600 hover:text-blue-700"
                >
                  <ExternalLink className="w-4 h-4 mr-1" />
                  Affiliate
                </Button>
                <Button
                  variant={selectedProductType === 'dropship' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedProductType('dropship')}
                  className="text-purple-600 hover:text-purple-700"
                >
                  <Truck className="w-4 h-4 mr-1" />
                  Dropship
                </Button>
                <Button
                  variant={selectedProductType === 'custom' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedProductType('custom')}
                  className="text-green-600 hover:text-green-700"
                >
                  <Package className="w-4 h-4 mr-1" />
                  Custom
                </Button>
                <Button
                  variant={selectedProductType === 'multivendor' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedProductType('multivendor')}
                  className="text-orange-600 hover:text-orange-700"
                >
                  <Users className="w-4 h-4 mr-1" />
                  Multivendor
                </Button>
              </div>

              {/* Status Filter */}
              <div className="flex flex-wrap gap-2 ml-auto">
                <Button
                  variant={selectedStatus === 'all' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedStatus('all')}
                >
                  All Status
                </Button>
                <Button
                  variant={selectedStatus === 'pending' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedStatus('pending')}
                >
                  <Clock className="w-4 h-4 mr-1" />
                  Pending
                </Button>
                <Button
                  variant={selectedStatus === 'approved' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedStatus('approved')}
                >
                  <CheckCircle className="w-4 h-4 mr-1" />
                  Approved
                </Button>
                <Button
                  variant={selectedStatus === 'published' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedStatus('published')}
                >
                  <Eye className="w-4 h-4 mr-1" />
                  Published
                </Button>
                <Button
                  variant={selectedStatus === 'rejected' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedStatus('rejected')}
                >
                  <XCircle className="w-4 h-4 mr-1" />
                  Rejected
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Products Grid */}
        <div className="grid gap-4">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-2">
                          <span>{product.brand}</span>
                          <span>•</span>
                          <span>{product.category}</span>
                          <span>•</span>
                          <span className="font-semibold text-lg text-green-600">{product.price}</span>
                        </div>
                      </div>
                      
                      <div className="flex flex-col gap-2 items-end">
                        {getStatusBadge(product.approvalStatus)}
                        {getProductTypeBadge(product.productType)}
                      </div>
                    </div>

                    <div className="flex items-center gap-6 text-sm">
                      <div className="flex items-center gap-1">
                        <Badge variant="outline">{product.sourcePlatform}</Badge>
                      </div>
                      
                      {/* Product-specific info */}
                      {product.productType === 'affiliate' && (
                        <div className="text-blue-600">
                          Commission: {product.commission}
                        </div>
                      )}
                      
                      {product.productType === 'dropship' && (
                        <div className="text-purple-600">
                          Margin: {product.margin}
                        </div>
                      )}
                      
                      {product.productType === 'custom' && product.stock && (
                        <div className="text-green-600">
                          Stock: {product.stock} | Sold: {product.sold}
                        </div>
                      )}
                      
                      {product.productType === 'multivendor' && (
                        <div className="text-orange-600">
                          Vendor: {product.vendorName}
                        </div>
                      )}
                      
                      <div className="text-gray-500">
                        Added: {product.createdAt}
                      </div>
                    </div>

                    {/* Rejection reason */}
                    {product.rejectionReason && (
                      <div className="mt-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md p-3">
                        <div className="flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                          <div className="text-sm">
                            <p className="font-medium text-red-800 dark:text-red-200">Rejection Reason:</p>
                            <p className="text-red-700 dark:text-red-300">{product.rejectionReason}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Action buttons */}
                  <div className="flex flex-col gap-2">
                    {product.approvalStatus === 'pending' && (
                      <>
                        <Button size="sm" className="bg-green-600 hover:bg-green-700">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Approve
                        </Button>
                        <Button size="sm" variant="destructive">
                          <XCircle className="w-4 h-4 mr-1" />
                          Reject
                        </Button>
                      </>
                    )}
                    
                    {product.approvalStatus === 'approved' && (
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                        <Eye className="w-4 h-4 mr-1" />
                        Publish
                      </Button>
                    )}
                    
                    <Button size="sm" variant="outline">
                      <Package className="w-4 h-4 mr-1" />
                      View Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Results Summary */}
        <div className="mt-6 text-center text-gray-600 dark:text-gray-400">
          Showing {filteredProducts.length} of {mockProducts.length} products
          {selectedProductType !== 'all' && (
            <span> • Filtered by: {selectedProductType}</span>
          )}
          {selectedStatus !== 'all' && (
            <span> • Status: {selectedStatus}</span>
          )}
        </div>
      </div>
    </div>
  );
}