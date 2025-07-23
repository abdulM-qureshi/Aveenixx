import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/hooks/use-toast';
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
  ShoppingCart,
  Loader2
} from 'lucide-react';

// Product interface matching the backend
interface Product {
  id: string;
  name: string;
  price: string;
  category: string;
  brand: string;
  imageUrl: string;
  approvalStatus: 'pending' | 'approved' | 'rejected' | 'published';
  sourcePlatform: string;
  productType?: string;
  externalId?: string;
  affiliateUrl?: string;
  approvedBy?: number;
  approvedAt?: string;
  rejectionReason?: string;
  rejectionDate?: string;
  createdAt: string;
}

export default function ProductManagementDemo() {
  const [selectedProductType, setSelectedProductType] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch products for all statuses
  const { data: pendingProducts = [], isLoading: loadingPending } = useQuery({
    queryKey: ['/api/product-management/products', 'pending'],
    queryFn: () => fetch('/api/product-management/products?status=pending').then(res => res.json()),
  });

  const { data: approvedProducts = [], isLoading: loadingApproved } = useQuery({
    queryKey: ['/api/product-management/products', 'approved'],
    queryFn: () => fetch('/api/product-management/products?status=approved').then(res => res.json()),
  });

  const { data: publishedProducts = [], isLoading: loadingPublished } = useQuery({
    queryKey: ['/api/product-management/products', 'published'],
    queryFn: () => fetch('/api/product-management/products?status=published').then(res => res.json()),
  });

  const { data: rejectedProducts = [], isLoading: loadingRejected } = useQuery({
    queryKey: ['/api/product-management/products', 'rejected'],
    queryFn: () => fetch('/api/product-management/products?status=rejected').then(res => res.json()),
  });

  // Combine all products
  const allProducts = [
    ...pendingProducts,
    ...approvedProducts, 
    ...publishedProducts,
    ...rejectedProducts
  ];

  // Filter products based on selected filters
  const filteredProducts = allProducts.filter(product => {
    const productType = getProductType(product);
    const typeMatch = selectedProductType === 'all' || productType === selectedProductType;
    const statusMatch = selectedStatus === 'all' || product.approvalStatus === selectedStatus;
    
    return typeMatch && statusMatch;
  });

  // Stats calculation from real data
  const stats = {
    total: allProducts.length,
    pending: pendingProducts.length,
    approved: approvedProducts.length,
    published: publishedProducts.length,
    rejected: rejectedProducts.length,
    affiliate: allProducts.filter(p => p.sourcePlatform && !p.sourcePlatform.includes('AVEENIX')).length,
    dropship: allProducts.filter(p => p.productType === 'dropship').length,
    custom: allProducts.filter(p => p.sourcePlatform === 'AVEENIX').length,
    multivendor: allProducts.filter(p => p.productType === 'multivendor').length,
  };

  // Loading state
  const isLoading = loadingPending || loadingApproved || loadingPublished || loadingRejected;

  // Mutation for approving products
  const approveMutation = useMutation({
    mutationFn: (productIds: string[]) => 
      fetch('/api/product-management/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productIds })
      }).then(res => res.json()),
    onSuccess: () => {
      toast({ title: 'Products approved successfully' });
      queryClient.invalidateQueries({ queryKey: ['/api/product-management/products'] });
    },
    onError: () => {
      toast({ title: 'Error approving products', variant: 'destructive' });
    }
  });

  // Mutation for rejecting products  
  const rejectMutation = useMutation({
    mutationFn: ({ productIds, reason }: { productIds: string[], reason: string }) =>
      fetch('/api/product-management/reject', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productIds, reason })
      }).then(res => res.json()),
    onSuccess: () => {
      toast({ title: 'Products rejected successfully' });
      queryClient.invalidateQueries({ queryKey: ['/api/product-management/products'] });
    },
    onError: () => {
      toast({ title: 'Error rejecting products', variant: 'destructive' });
    }
  });

  // Mutation for publishing products
  const publishMutation = useMutation({
    mutationFn: (productIds: string[]) =>
      fetch('/api/product-management/publish', {
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productIds })
      }).then(res => res.json()),
    onSuccess: () => {
      toast({ title: 'Products published successfully' });
      queryClient.invalidateQueries({ queryKey: ['/api/product-management/products'] });
    },
    onError: () => {
      toast({ title: 'Error publishing products', variant: 'destructive' });
    }
  });

  // Helper function to determine product type from backend data
  const getProductType = (product: Product): string => {
    if (product.productType) return product.productType;
    if (product.sourcePlatform === 'AVEENIX') return 'custom';
    if (product.affiliateUrl) return 'affiliate';
    return 'unknown';
  };

  const getProductTypeIcon = (product: Product) => {
    const type = getProductType(product);
    switch (type) {
      case 'affiliate': return <ExternalLink className="w-4 h-4" />;
      case 'dropship': return <Truck className="w-4 h-4" />;
      case 'custom': return <Package className="w-4 h-4" />;
      case 'multivendor': return <Users className="w-4 h-4" />;
      default: return <Package className="w-4 h-4" />;
    }
  };

  const getProductTypeBadge = (product: Product) => {
    const type = getProductType(product);
    const colors = {
      affiliate: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      dropship: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      custom: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      multivendor: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      unknown: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    };
    
    return (
      <Badge className={colors[type as keyof typeof colors]}>
        {getProductTypeIcon(product)}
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
        {isLoading ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
              <p>Loading products from backend...</p>
            </CardContent>
          </Card>
        ) : filteredProducts.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Package className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <h3 className="text-lg font-medium mb-2">No products found</h3>
              <p className="text-gray-600 dark:text-gray-400">
                {selectedProductType === 'all' && selectedStatus === 'all'
                  ? "No products available in the system."
                  : "No products match your current filters."
                }
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {filteredProducts.map((product) => (
              <Card key={product.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <img
                      src={product.imageUrl || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300'}
                      alt={product.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
                          <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-2">
                            <span>{product.brand || 'Unknown Brand'}</span>
                            <span>•</span>
                            <span>{product.category}</span>
                            <span>•</span>
                            <span className="font-semibold text-lg text-green-600">{product.price}</span>
                          </div>
                        </div>
                        
                        <div className="flex flex-col gap-2 items-end">
                          {getStatusBadge(product.approvalStatus)}
                          {getProductTypeBadge(product)}
                        </div>
                      </div>

                      <div className="flex items-center gap-6 text-sm">
                        <div className="flex items-center gap-1">
                          <Badge variant="outline">{product.sourcePlatform}</Badge>
                        </div>
                        
                        {product.externalId && (
                          <div className="text-gray-500">
                            ID: {product.externalId}
                          </div>
                        )}
                        
                        <div className="text-gray-500">
                          Added: {new Date(product.createdAt).toLocaleDateString()}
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
                          <Button 
                            size="sm" 
                            className="bg-green-600 hover:bg-green-700"
                            onClick={() => approveMutation.mutate([product.id])}
                            disabled={approveMutation.isPending}
                          >
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Approve
                          </Button>
                          <Button 
                            size="sm" 
                            variant="destructive"
                            onClick={() => rejectMutation.mutate({ productIds: [product.id], reason: 'Quality standards not met' })}
                            disabled={rejectMutation.isPending}
                          >
                            <XCircle className="w-4 h-4 mr-1" />
                            Reject
                          </Button>
                        </>
                      )}
                      
                      {product.approvalStatus === 'approved' && (
                        <Button 
                          size="sm" 
                          className="bg-blue-600 hover:bg-blue-700"
                          onClick={() => publishMutation.mutate([product.id])}
                          disabled={publishMutation.isPending}
                        >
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
        )}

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