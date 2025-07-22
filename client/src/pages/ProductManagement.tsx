import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { 
  Package, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Eye,
  Filter,
  Search,
  Download,
  Upload,
  AlertCircle,
  Loader2
} from 'lucide-react';

import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';

interface Product {
  id: string;
  name: string;
  price: string;
  category: string;
  brand: string;
  imageUrl: string;
  approvalStatus: 'pending' | 'approved' | 'rejected' | 'published';
  sourcePlatform: string;
  productType: string;
  externalId: string;
  affiliateUrl: string;
  approvedBy?: number;
  approvedAt?: string;
  rejectionReason?: string;
  rejectionDate?: string;
  createdAt: string;
}

export default function ProductManagement() {
  const [activeTab, setActiveTab] = useState('pending');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [rejectionDialog, setRejectionDialog] = useState<{ open: boolean; productId?: string }>({ open: false });
  const [rejectionReason, setRejectionReason] = useState('');
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch products by approval status
  const { data: products = [], isLoading } = useQuery({
    queryKey: ['/api/product-management/products', activeTab],
    queryFn: () => fetch(`/api/product-management/products?status=${activeTab}`).then(res => res.json()),
  });

  // Approval/Rejection mutations
  const approveMutation = useMutation({
    mutationFn: async (productIds: string[]) => {
      const response = await fetch('/api/product-management/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productIds }),
      });
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Products Approved",
        description: `Successfully approved ${data.count} products.`,
      });
      queryClient.invalidateQueries({ queryKey: ['/api/product-management/products'] });
      queryClient.invalidateQueries({ queryKey: ['/api/products'] });
      setSelectedProducts([]);
    },
  });

  const rejectMutation = useMutation({
    mutationFn: async ({ productIds, reason }: { productIds: string[]; reason: string }) => {
      const response = await fetch('/api/product-management/reject', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productIds, reason }),
      });
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Products Rejected",
        description: `Rejected ${data.count} products.`,
      });
      queryClient.invalidateQueries({ queryKey: ['/api/product-management/products'] });
      setSelectedProducts([]);
      setRejectionDialog({ open: false });
      setRejectionReason('');
    },
  });

  const publishMutation = useMutation({
    mutationFn: async (productIds: string[]) => {
      const response = await fetch('/api/product-management/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productIds }),
      });
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Products Published",
        description: `Successfully published ${data.count} products.`,
      });
      queryClient.invalidateQueries({ queryKey: ['/api/product-management/products'] });
      queryClient.invalidateQueries({ queryKey: ['/api/products'] });
      setSelectedProducts([]);
    },
  });

  const handleSelectAll = () => {
    if (selectedProducts.length === filteredProducts.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(filteredProducts.map((p: Product) => p.id));
    }
  };

  const handleSelectProduct = (productId: string) => {
    setSelectedProducts(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const filteredProducts = products.filter((product: Product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.brand?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'rejected':
        return <XCircle className="w-4 h-4 text-red-500" />;
      case 'published':
        return <Eye className="w-4 h-4 text-blue-500" />;
      default:
        return <Clock className="w-4 h-4 text-orange-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge variant="default" className="bg-green-100 text-green-800">Approved</Badge>;
      case 'rejected':
        return <Badge variant="destructive">Rejected</Badge>;
      case 'published':
        return <Badge variant="default" className="bg-blue-100 text-blue-800">Published</Badge>;
      default:
        return <Badge variant="secondary">Pending</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Product Management</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Manage imported products and approval workflow
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          {selectedProducts.length > 0 && (
            <>
              <Button 
                onClick={() => approveMutation.mutate(selectedProducts)}
                disabled={approveMutation.isPending}
                className="bg-green-600 hover:bg-green-700"
              >
                {approveMutation.isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                ) : (
                  <CheckCircle className="w-4 h-4 mr-2" />
                )}
                Approve ({selectedProducts.length})
              </Button>
              
              <Button 
                onClick={() => setRejectionDialog({ open: true })}
                disabled={rejectMutation.isPending}
                variant="destructive"
              >
                <XCircle className="w-4 h-4 mr-2" />
                Reject ({selectedProducts.length})
              </Button>
              
              {activeTab === 'approved' && (
                <Button 
                  onClick={() => publishMutation.mutate(selectedProducts)}
                  disabled={publishMutation.isPending}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  {publishMutation.isPending ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  ) : (
                    <Eye className="w-4 h-4 mr-2" />
                  )}
                  Publish ({selectedProducts.length})
                </Button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search products by name, brand, or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Product Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="pending" className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Pending
          </TabsTrigger>
          <TabsTrigger value="approved" className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            Approved
          </TabsTrigger>
          <TabsTrigger value="published" className="flex items-center gap-2">
            <Eye className="w-4 h-4" />
            Published
          </TabsTrigger>
          <TabsTrigger value="rejected" className="flex items-center gap-2">
            <XCircle className="w-4 h-4" />
            Rejected
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4">
          {/* Bulk Actions */}
          {filteredProducts.length > 0 && (
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Checkbox
                      checked={selectedProducts.length === filteredProducts.length}
                      onCheckedChange={handleSelectAll}
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {selectedProducts.length > 0 
                        ? `${selectedProducts.length} of ${filteredProducts.length} selected`
                        : `${filteredProducts.length} products`
                      }
                    </span>
                  </div>
                  
                  {selectedProducts.length > 0 && (
                    <Button variant="outline" size="sm" onClick={() => setSelectedProducts([])}>
                      Clear Selection
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Products List */}
          {isLoading ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
                <p>Loading products...</p>
              </CardContent>
            </Card>
          ) : filteredProducts.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Package className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-medium mb-2">No products found</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {searchQuery 
                    ? "No products match your search criteria."
                    : `No ${activeTab} products at the moment.`
                  }
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {filteredProducts.map((product: Product) => (
                <Card key={product.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <Checkbox
                        checked={selectedProducts.includes(product.id)}
                        onCheckedChange={() => handleSelectProduct(product.id)}
                      />
                      
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded-md"
                      />
                      
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-medium text-lg mb-1">{product.name}</h3>
                            <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-2">
                              <span>{product.brand}</span>
                              <span>•</span>
                              <span>{product.category}</span>
                              <span>•</span>
                              <span>${product.price}</span>
                            </div>
                            <div className="flex items-center gap-2 mb-2">
                              {getStatusBadge(product.approvalStatus)}
                              <Badge variant="outline">{product.sourcePlatform}</Badge>
                              <Badge variant="outline">{product.productType}</Badge>
                            </div>
                            {product.rejectionReason && (
                              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md p-2 mt-2">
                                <div className="flex items-start gap-2">
                                  <AlertCircle className="w-4 h-4 text-red-500 mt-0.5" />
                                  <div className="text-sm">
                                    <p className="font-medium text-red-800 dark:text-red-200">Rejection Reason:</p>
                                    <p className="text-red-700 dark:text-red-300">{product.rejectionReason}</p>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                          
                          <div className="flex items-center gap-2">
                            {product.approvalStatus === 'pending' && (
                              <>
                                <Button 
                                  size="sm" 
                                  onClick={() => approveMutation.mutate([product.id])}
                                  className="bg-green-600 hover:bg-green-700"
                                >
                                  <CheckCircle className="w-4 h-4 mr-1" />
                                  Approve
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="destructive"
                                  onClick={() => setRejectionDialog({ open: true, productId: product.id })}
                                >
                                  <XCircle className="w-4 h-4 mr-1" />
                                  Reject
                                </Button>
                              </>
                            )}
                            {product.approvalStatus === 'approved' && (
                              <Button 
                                size="sm" 
                                onClick={() => publishMutation.mutate([product.id])}
                                className="bg-blue-600 hover:bg-blue-700"
                              >
                                <Eye className="w-4 h-4 mr-1" />
                                Publish
                              </Button>
                            )}
                            {product.affiliateUrl && (
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => window.open(product.affiliateUrl, '_blank')}
                              >
                                <Upload className="w-4 h-4 mr-1" />
                                View Original
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Rejection Dialog */}
      <Dialog open={rejectionDialog.open} onOpenChange={(open) => setRejectionDialog({ open })}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Products</DialogTitle>
            <DialogDescription>
              Please provide a reason for rejecting {rejectionDialog.productId ? '1 product' : `${selectedProducts.length} products`}.
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-4">
            <Textarea
              placeholder="Enter rejection reason..."
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              rows={4}
            />
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejectionDialog({ open: false })}>
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              onClick={() => {
                const productIds = rejectionDialog.productId ? [rejectionDialog.productId] : selectedProducts;
                rejectMutation.mutate({ productIds, reason: rejectionReason });
              }}
              disabled={!rejectionReason.trim() || rejectMutation.isPending}
            >
              {rejectMutation.isPending ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : (
                <XCircle className="w-4 h-4 mr-2" />
              )}
              Reject
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}