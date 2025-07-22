import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, Download, CheckCircle, AlertCircle, ExternalLink, Package, ShoppingCart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

interface WooCommerceProduct {
  id: number;
  name: string;
  price: string;
  categories: { name: string }[];
  images: { src: string }[];
  stock_status: string;
  type: string;
}

export default function WooCommerceImport() {
  const [currentPage, setCurrentPage] = useState(1);
  const [importStatus, setImportStatus] = useState<'idle' | 'importing' | 'success' | 'error'>('idle');
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Test WooCommerce connection
  const { data: connectionTest, isLoading: testLoading } = useQuery({
    queryKey: ['/api/woocommerce/test'],
    queryFn: () => fetch('/api/woocommerce/test').then(res => res.json()),
  });

  // Fetch WooCommerce products
  const { data: wooProducts = [], isLoading: productsLoading } = useQuery({
    queryKey: ['/api/woocommerce/products', currentPage],
    queryFn: () => fetch(`/api/woocommerce/products?page=${currentPage}&per_page=10`).then(res => res.json()),
    enabled: connectionTest?.success,
  });

  // Import products mutation
  const importMutation = useMutation({
    mutationFn: async ({ page, perPage }: { page: number; perPage: number }) => {
      const response = await fetch('/api/woocommerce/import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ page, per_page: perPage }),
      });
      return response.json();
    },
    onSuccess: (data) => {
      if (data.success) {
        setImportStatus('success');
        toast({
          title: "Import Successful",
          description: `Successfully imported ${data.imported} products from WooCommerce.`,
        });
        queryClient.invalidateQueries({ queryKey: ['/api/products'] });
      } else {
        setImportStatus('error');
        toast({
          title: "Import Failed",
          description: data.error || "Failed to import products.",
          variant: "destructive",
        });
      }
    },
    onError: () => {
      setImportStatus('error');
      toast({
        title: "Import Failed",
        description: "An error occurred during import.",
        variant: "destructive",
      });
    },
  });

  const handleImport = async () => {
    setImportStatus('importing');
    importMutation.mutate({ page: currentPage, perPage: 10 });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'importing':
        return <Loader2 className="w-4 h-4 animate-spin text-blue-500" />;
      default:
        return <Package className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <MainEcommerceLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">WooCommerce Integration</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Import products from your WooCommerce store into AVEENIX marketplace
          </p>
        </div>

        {/* Connection Status */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ExternalLink className="w-5 h-5" />
              Connection Status
            </CardTitle>
            <CardDescription>
              WooCommerce store connection and health check
            </CardDescription>
          </CardHeader>
          <CardContent>
            {testLoading ? (
              <div className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Testing connection...</span>
              </div>
            ) : connectionTest?.success ? (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-green-600 dark:text-green-400 font-medium">
                    Connected Successfully
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Found {connectionTest.sampleProducts} products available for import
                </p>
                <Badge variant="outline" className="bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300">
                  Connection Active
                </Badge>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-500" />
                <span className="text-red-600 dark:text-red-400 font-medium">
                  Connection Failed
                </span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Import Controls */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="w-5 h-5" />
              Import Products
            </CardTitle>
            <CardDescription>
              Import products from WooCommerce to AVEENIX marketplace
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <Button 
                onClick={handleImport} 
                disabled={!connectionTest?.success || importMutation.isPending}
                className="flex items-center gap-2"
              >
                {importMutation.isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Download className="w-4 h-4" />
                )}
                Import Current Page
              </Button>
              
              <div className="flex items-center gap-2">
                {getStatusIcon(importStatus)}
                <span className="text-sm capitalize">{importStatus === 'idle' ? 'Ready' : importStatus}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Products Preview */}
        {connectionTest?.success && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                WooCommerce Products (Page {currentPage})
              </CardTitle>
              <CardDescription>
                Preview of products available for import
              </CardDescription>
            </CardHeader>
            <CardContent>
              {productsLoading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="w-6 h-6 animate-spin" />
                  <span className="ml-2">Loading products...</span>
                </div>
              ) : (
                <div className="space-y-4">
                  {wooProducts.map((product: WooCommerceProduct) => (
                    <div key={product.id} className="border rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                      <div className="flex items-start gap-4">
                        {product.images?.[0] && (
                          <img 
                            src={product.images[0].src} 
                            alt={product.name}
                            className="w-16 h-16 object-cover rounded"
                          />
                        )}
                        <div className="flex-1">
                          <h3 className="font-medium mb-1">{product.name}</h3>
                          <p className="text-lg font-semibold text-green-600 dark:text-green-400 mb-2">
                            ${product.price}
                          </p>
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline">{product.type}</Badge>
                            <Badge 
                              variant={product.stock_status === 'instock' ? 'default' : 'destructive'}
                            >
                              {product.stock_status === 'instock' ? 'In Stock' : 'Out of Stock'}
                            </Badge>
                          </div>
                          {product.categories?.length > 0 && (
                            <div className="flex items-center gap-1 flex-wrap">
                              {product.categories.map((category, idx) => (
                                <Badge key={idx} variant="secondary" className="text-xs">
                                  {category.name}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Pagination */}
                  <div className="flex items-center justify-between pt-4 border-t">
                    <Button 
                      variant="outline"
                      onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                      disabled={currentPage === 1 || productsLoading}
                    >
                      Previous
                    </Button>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Page {currentPage}
                    </span>
                    <Button 
                      variant="outline"
                      onClick={() => setCurrentPage(prev => prev + 1)}
                      disabled={wooProducts.length < 10 || productsLoading}
                    >
                      Next
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </MainEcommerceLayout>
  );
}