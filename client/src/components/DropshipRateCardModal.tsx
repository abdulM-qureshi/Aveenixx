import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/hooks/use-toast';
import { Settings, Plus, Database, Package, Percent, RefreshCw, Edit, Trash2 } from 'lucide-react';

interface DropshipRateCardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface DropshipRate {
  id: string;
  categoryName: string;
  markupPercentage: string;
  notes?: string;
  priority: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ProductOverride {
  id: string;
  productId: string;
  markupPercentage: string;
  reason?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function DropshipRateCardModal({ isOpen, onClose }: DropshipRateCardModalProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryRate, setNewCategoryRate] = useState('');
  const [newCategoryNotes, setNewCategoryNotes] = useState('');
  
  const [newProductId, setNewProductId] = useState('');
  const [newProductRate, setNewProductRate] = useState('');
  const [newProductReason, setNewProductReason] = useState('');

  // Fetch rates data
  const { data: ratesData, isLoading } = useQuery({
    queryKey: ['/api/dropship/rates'],
    enabled: isOpen,
  });

  // Seed default rates mutation
  const seedRatesMutation = useMutation({
    mutationFn: () => fetch('/api/dropship/seed-rates', { method: 'POST' }).then(res => res.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/dropship/rates'] });
      toast({
        title: "Default Rates Loaded",
        description: "Industry-standard markup rates have been added successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to load default rates",
        variant: "destructive",
      });
    }
  });

  // Add category rate mutation
  const addCategoryMutation = useMutation({
    mutationFn: (data: { categoryName: string; markupPercentage: number; notes?: string }) =>
      fetch('/api/dropship/rates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      }).then(res => res.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/dropship/rates'] });
      setNewCategoryName('');
      setNewCategoryRate('');
      setNewCategoryNotes('');
      toast({
        title: "Category Rate Added",
        description: "New markup rate has been saved successfully",
      });
    }
  });

  // Add product override mutation
  const addProductMutation = useMutation({
    mutationFn: (data: { productId: string; markupPercentage: number; reason?: string }) =>
      fetch('/api/dropship/product-overrides', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      }).then(res => res.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/dropship/rates'] });
      setNewProductId('');
      setNewProductRate('');
      setNewProductReason('');
      toast({
        title: "Product Override Added",
        description: "Custom markup rate has been set for this product",
      });
    }
  });

  const categoryRates = (ratesData as any)?.rates?.categoryRates || [];
  const productOverrides = (ratesData as any)?.rates?.productOverrides || [];
  const totalCategories = categoryRates.length;
  const activeRates = categoryRates.filter((rate: DropshipRate) => rate.isActive).length;
  const averageRate = categoryRates.length > 0 
    ? categoryRates.reduce((sum: number, rate: DropshipRate) => sum + parseFloat(rate.markupPercentage), 0) / categoryRates.length
    : 0;

  const handleAddCategory = () => {
    if (!newCategoryName || !newCategoryRate) {
      toast({
        title: "Missing Information",
        description: "Please provide both category name and markup percentage",
        variant: "destructive"
      });
      return;
    }

    addCategoryMutation.mutate({
      categoryName: newCategoryName,
      markupPercentage: parseFloat(newCategoryRate),
      notes: newCategoryNotes || undefined
    });
  };

  const handleAddProduct = () => {
    if (!newProductId || !newProductRate) {
      toast({
        title: "Missing Information", 
        description: "Please provide both product ID and markup percentage",
        variant: "destructive"
      });
      return;
    }

    addProductMutation.mutate({
      productId: newProductId,
      markupPercentage: parseFloat(newProductRate),
      reason: newProductReason || undefined
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Package className="w-6 h-6 text-purple-600" />
            Dropship Rate Card Management
          </DialogTitle>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Configure and manage dropship markup rates for automated profit calculations during product imports.
          </p>
        </DialogHeader>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Database className="w-8 h-8 text-blue-600" />
                <div>
                  <p className="text-2xl font-bold">{totalCategories}</p>
                  <p className="text-sm text-gray-600">Total Categories</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Percent className="w-8 h-8 text-green-600" />
                <div>
                  <p className="text-2xl font-bold">{averageRate.toFixed(1)}%</p>
                  <p className="text-sm text-gray-600">Average Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <RefreshCw className="w-8 h-8 text-purple-600" />
                <div>
                  <p className="text-2xl font-bold">{activeRates}</p>
                  <p className="text-sm text-gray-600">Active Rates</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Category Markup Rates */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="w-5 h-5" />
                    Category Markup Rates
                  </CardTitle>
                  <CardDescription>Default markup percentages by product category</CardDescription>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => seedRatesMutation.mutate()}
                  disabled={seedRatesMutation.isPending}
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Load Defaults
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {/* Add New Category Rate */}
              <div className="space-y-4 mb-6 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <h4 className="font-medium flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  Add Category Rate
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="categoryName">Category Name</Label>
                    <Input
                      id="categoryName"
                      placeholder="e.g. Electronics, Fashion"
                      value={newCategoryName}
                      onChange={(e) => setNewCategoryName(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="markupPercentage">Markup Percentage</Label>
                    <Input
                      id="markupPercentage"
                      type="number"
                      placeholder="e.g. 40"
                      value={newCategoryRate}
                      onChange={(e) => setNewCategoryRate(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="notes">Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Notes about this rate..."
                    value={newCategoryNotes}
                    onChange={(e) => setNewCategoryNotes(e.target.value)}
                    rows={2}
                  />
                </div>
                <Button 
                  onClick={handleAddCategory}
                  disabled={addCategoryMutation.isPending}
                  className="w-full"
                  style={{ backgroundColor: 'var(--primary-color)' }}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Category Rate
                </Button>
              </div>

              {/* Existing Category Rates */}
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {isLoading ? (
                  <div className="text-center py-4">
                    <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Loading rates...</p>
                  </div>
                ) : categoryRates.length === 0 ? (
                  <div className="text-center py-8">
                    <Database className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                    <p className="text-gray-600">No category rates defined. Click "Load Defaults" to get started.</p>
                  </div>
                ) : (
                  categoryRates.map((rate: DropshipRate) => (
                    <div key={rate.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{rate.categoryName}</span>
                          <Badge variant="secondary">{rate.markupPercentage}%</Badge>
                          {rate.isActive && <Badge variant="outline" className="text-green-600">Active</Badge>}
                        </div>
                        {rate.notes && (
                          <p className="text-xs text-gray-600 mt-1">{rate.notes}</p>
                        )}
                      </div>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* Product Overrides */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5" />
                Product Overrides
              </CardTitle>
              <CardDescription>Custom markup rates for specific products</CardDescription>
            </CardHeader>
            <CardContent>
              {/* Add New Product Override */}
              <div className="space-y-4 mb-6 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <h4 className="font-medium flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  Add Product Override
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="productId">Product ID</Label>
                    <Input
                      id="productId"
                      placeholder="e.g. woo-12345"
                      value={newProductId}
                      onChange={(e) => setNewProductId(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="customMarkup">Custom Markup %</Label>
                    <Input
                      id="customMarkup"
                      type="number"
                      placeholder="e.g. 75"
                      value={newProductRate}
                      onChange={(e) => setNewProductRate(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="reason">Reason (Optional)</Label>
                  <Textarea
                    id="reason"
                    placeholder="Reason for custom rate..."
                    value={newProductReason}
                    onChange={(e) => setNewProductReason(e.target.value)}
                    rows={2}
                  />
                </div>
                <Button 
                  onClick={handleAddProduct}
                  disabled={addProductMutation.isPending}
                  className="w-full"
                  style={{ backgroundColor: 'var(--primary-color)' }}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Product Override
                </Button>
              </div>

              {/* Existing Product Overrides */}
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {productOverrides.length === 0 ? (
                  <div className="text-center py-8">
                    <Package className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                    <p className="text-gray-600">No product overrides defined.</p>
                  </div>
                ) : (
                  productOverrides.map((override: ProductOverride) => (
                    <div key={override.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{override.productId}</span>
                          <Badge variant="secondary">{override.markupPercentage}%</Badge>
                          {override.isActive && <Badge variant="outline" className="text-green-600">Active</Badge>}
                        </div>
                        {override.reason && (
                          <p className="text-xs text-gray-600 mt-1">{override.reason}</p>
                        )}
                      </div>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Rate Card Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Rate Card Summary</CardTitle>
            <CardDescription>How the rate card system works</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">{categoryRates.length}</p>
                <p className="text-sm text-blue-700 dark:text-blue-300">Category Rates</p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <p className="text-2xl font-bold text-purple-600">{productOverrides.length}</p>
                <p className="text-sm text-purple-700 dark:text-purple-300">Product Overrides</p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="text-2xl font-bold text-green-600">50%</p>
                <p className="text-sm text-green-700 dark:text-green-300">Default Fallback</p>
              </div>
            </div>
            <Separator className="my-4" />
            <div className="text-sm text-gray-600 space-y-2">
              <p><strong>Priority System:</strong> Product Override → Category Rate → Default Fallback (50%)</p>
              <p><strong>Automatic Application:</strong> Rates are automatically applied during WooCommerce product imports</p>
              <p><strong>Cost Calculation:</strong> Cost Price → Markup Rate → Sell Price → Profit Margin</p>
            </div>
          </CardContent>
        </Card>
      </DialogContent>
    </Dialog>
  );
}