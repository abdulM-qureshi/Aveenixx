import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { Package, Loader2, CheckCircle, Download, ExternalLink } from 'lucide-react';

interface SimpleProduct {
  id: number;
  name: string;
  price: string;
  image: string;
  category: string;
  inStock: boolean;
}

export default function SimpleImport() {
  const [selectedProducts, setSelectedProducts] = useState<number[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch WooCommerce products
  const { data: wooProducts = [], isLoading } = useQuery({
    queryKey: ['/api/woocommerce/products', currentPage],
    queryFn: async () => {
      const response = await fetch(`/api/woocommerce/products?page=${currentPage}&per_page=20`);
      const data = await response.json();
      return data.products || [];
    }
  });

  // Import mutation
  const importMutation = useMutation({
    mutationFn: async (productIds: number[]) => {
      const response = await fetch('/api/woocommerce/simple-import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productIds })
      });
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Import Successful",
        description: `Imported ${data.imported} products successfully`
      });
      setSelectedProducts([]);
      queryClient.invalidateQueries({ queryKey: ['/api/products'] });
    },
    onError: () => {
      toast({
        title: "Import Failed",
        description: "Failed to import products",
        variant: "destructive"
      });
    }
  });

  const handleSelectProduct = (productId: number) => {
    setSelectedProducts(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const handleSelectAll = () => {
    const allIds = wooProducts.map((p: any) => p.id);
    setSelectedProducts(selectedProducts.length === allIds.length ? [] : allIds);
  };

  const handleImport = () => {
    if (selectedProducts.length === 0) {
      toast({
        title: "No Products Selected",
        description: "Please select products to import",
        variant: "destructive"
      });
      return;
    }
    importMutation.mutate(selectedProducts);
  };

  if (isLoading) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center py-12">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p>Loading WooCommerce products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Simple Product Import</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Import products from WooCommerce directly to your store
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Badge variant="outline">
            {selectedProducts.length} selected
          </Badge>
          <Button
            onClick={handleImport}
            disabled={selectedProducts.length === 0 || importMutation.isPending}
            className="bg-yellow-400 hover:bg-yellow-500 text-black"
          >
            {importMutation.isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Importing...
              </>
            ) : (
              <>
                <Download className="w-4 h-4 mr-2" />
                Import Selected ({selectedProducts.length})
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Controls */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={handleSelectAll}
              size="sm"
            >
              {selectedProducts.length === wooProducts.length ? 'Deselect All' : 'Select All'}
            </Button>
            <p className="text-sm text-gray-600">
              Showing {wooProducts.length} products
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {wooProducts.map((product: any) => (
          <Card 
            key={product.id} 
            className={`cursor-pointer transition-all hover:shadow-md ${
              selectedProducts.includes(product.id) 
                ? 'ring-2 ring-yellow-400 bg-yellow-50 dark:bg-yellow-900/10' 
                : ''
            }`}
            onClick={() => handleSelectProduct(product.id)}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <Checkbox
                  checked={selectedProducts.includes(product.id)}
                  onChange={() => handleSelectProduct(product.id)}
                  className="mt-1"
                />
                <div className="flex-shrink-0">
                  <img
                    src={product.images?.[0]?.src || '/placeholder-image.jpg'}
                    alt={product.name}
                    className="w-16 h-16 object-cover rounded-lg"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=200&fit=crop&auto=format';
                    }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-sm line-clamp-2 mb-1">
                    {product.name}
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                    {product.categories?.[0]?.name || 'Uncategorized'}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-yellow-600">
                      ${product.price}
                    </span>
                    <Badge 
                      variant={product.stock_status === 'instock' ? 'default' : 'destructive'}
                      className="text-xs"
                    >
                      {product.stock_status === 'instock' ? 'In Stock' : 'Out of Stock'}
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-2">
        <Button
          variant="outline"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
        >
          Previous
        </Button>
        <Badge variant="outline" className="px-3 py-1">
          Page {currentPage}
        </Badge>
        <Button
          variant="outline"
          onClick={() => setCurrentPage(p => p + 1)}
          disabled={wooProducts.length < 20}
        >
          Next
        </Button>
      </div>
    </div>
  );
}