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
  Loader2,
  Brain,
  TrendingUp,
  BarChart3,
  Target,
  FileText,
  Shield,
  Monitor,
  ChevronDown,
  ExternalLink,
  RotateCcw,
  Trash2,
  Zap,
  AlertTriangle,
  Activity,
  Edit,
  RefreshCw,
  Calendar,
  Settings,
  Plus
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';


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

interface WooCommerceProduct {
  id: number;
  name: string;
  price: string;
  categories: { name: string }[];
  images: { src: string }[];
  stock_status: string;
  type: string;
}

// Affiliate Products Tab Component
function AffiliateProductsTab() {
  const { data: affiliateProducts = [], isLoading } = useQuery({
    queryKey: ['/api/affiliate-products'],
    queryFn: () => fetch('/api/affiliate-products').then(res => res.json())
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ExternalLink className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
          Affiliate Products
        </CardTitle>
        <CardDescription>
          Manage products that redirect customers to external affiliate links for commissions
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="text-center py-8">
            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
            <p>Loading affiliate products...</p>
          </div>
        ) : affiliateProducts.length === 0 ? (
          <div className="text-center py-8">
            <ExternalLink className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium mb-2">No affiliate products</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Start earning commissions by adding affiliate products from external platforms
            </p>
            <Button style={{ backgroundColor: 'var(--primary-color)' }}>
              <Plus className="w-4 h-4 mr-2" />
              Add Affiliate Product
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {affiliateProducts.map((product: any) => (
              <Card key={product.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm mb-1 truncate">{product.name}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{product.category}</p>
                      <p className="text-sm font-semibold mb-1" style={{ color: 'var(--primary-color)' }}>${product.price}</p>
                      <p className="text-xs text-green-600">Commission: {product.commissionRate || '5'}%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Dropship Products Tab Component
function DropshipProductsTab() {
  const { data: dropshipProducts = [], isLoading } = useQuery({
    queryKey: ['/api/dropship-products'],
    queryFn: () => fetch('/api/dropship-products').then(res => res.json())
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <RefreshCw className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
          Dropship Products
        </CardTitle>
        <CardDescription>
          Manage products fulfilled directly by suppliers without holding inventory
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="text-center py-8">
            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
            <p>Loading dropship products...</p>
          </div>
        ) : dropshipProducts.length === 0 ? (
          <div className="text-center py-8">
            <RefreshCw className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium mb-2">No dropship products</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Sell products without inventory by connecting with dropship suppliers
            </p>
            <Button style={{ backgroundColor: 'var(--primary-color)' }}>
              <Plus className="w-4 h-4 mr-2" />
              Add Dropship Product
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {dropshipProducts.map((product: any) => (
              <Card key={product.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm mb-1 truncate">{product.name}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{product.category}</p>
                      <p className="text-sm font-semibold mb-1" style={{ color: 'var(--primary-color)' }}>${product.price}</p>
                      <p className="text-xs text-blue-600">Supplier: {product.brand}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Native Products Tab Component
function NativeProductsTab() {
  const { data: nativeProducts = [], isLoading } = useQuery({
    queryKey: ['/api/products'],
    queryFn: () => fetch('/api/products?type=native').then(res => res.json())
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
          Native Products
        </CardTitle>
        <CardDescription>
          Products hosted and managed directly on your platform with full inventory control
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center py-8">
          <Package className="w-12 h-12 mx-auto mb-4 text-gray-400" />
          <h3 className="text-lg font-medium mb-2">Native Products</h3>
          <p className="text-gray-600 dark:text-gray-400">
            All your standard products are managed through the existing product management system
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

// Multi-vendor Products Tab Component  
function MultivendorProductsTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
          Multi-vendor Products
        </CardTitle>
        <CardDescription>
          Products from multiple vendors managed through the marketplace platform
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center py-8">
          <Settings className="w-12 h-12 mx-auto mb-4 text-gray-400" />
          <h3 className="text-lg font-medium mb-2">Multi-vendor System</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Advanced vendor management system for marketplace operations
          </p>
          <Button variant="outline" style={{ borderColor: 'var(--primary-color)', color: 'var(--primary-color)' }}>
            Coming Soon
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function ProductManagement() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [intelligenceProductId, setIntelligenceProductId] = useState<string | null>(null);

  const [rejectionDialog, setRejectionDialog] = useState<{ open: boolean; productId?: string }>({ open: false });
  const [rejectionReason, setRejectionReason] = useState('');
  const [contextualFilter, setContextualFilter] = useState(false);
  const [searchFilters, setSearchFilters] = useState({
    status: '',
    category: '',
    stockLevel: '',
    priceRange: '',
    dateAdded: ''
  });
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [quickFilterChips, setQuickFilterChips] = useState<string[]>([]);
  
  // Universal Search Integration
  const addToSearchHistory = (searchTerm: string) => {
    if (searchTerm && !searchHistory.includes(searchTerm)) {
      setSearchHistory(prev => [searchTerm, ...prev.slice(0, 4)]); // Keep last 5 searches
    }
  };
  
  const parseSearchOperators = (searchTerm: string) => {
    const operators = {
      status: searchTerm.match(/status:(\w+)/)?.[1] || '',
      category: searchTerm.match(/category:(\w+)/)?.[1] || '',
      price: searchTerm.match(/price:([<>]=?\d+)/)?.[1] || '',
      stock: searchTerm.match(/stock:([<>]=?\d+)/)?.[1] || ''
    };
    return operators;
  };
  
  // WooCommerce Import State
  const [currentPage, setCurrentPage] = useState(1);
  const [importStatus, setImportStatus] = useState<'idle' | 'importing' | 'success' | 'error'>('idle');
  const [importFilter, setImportFilter] = useState<'all' | 'unimported' | 'imported'>('all');
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch products by approval status or all products
  const { data: products = [], isLoading } = useQuery({
    queryKey: ['/api/product-management/products', activeTab],
    queryFn: () => {
      if (activeTab === 'all-products') {
        return fetch('/api/product-management/products?status=all').then(res => res.json());
      } else if (activeTab === 'overview') {
        return Promise.resolve([]); // Overview doesn't need product list
      } else {
        return fetch(`/api/product-management/products?status=${activeTab}`).then(res => res.json());
      }
    },
  });

  // Fetch overview statistics
  const { data: overviewStats, isLoading: isLoadingStats } = useQuery({
    queryKey: ['/api/product-management/overview'],
    queryFn: () => fetch('/api/product-management/overview').then(res => res.json()),
    enabled: activeTab === 'overview',
  });

  // WooCommerce connection test
  const { data: connectionTest, isLoading: testLoading } = useQuery({
    queryKey: ['/api/woocommerce/test'],
    queryFn: () => fetch('/api/woocommerce/test').then(res => res.json()),
    enabled: activeTab === 'overview' || activeTab === 'import',
  });

  // Fetch WooCommerce products for import
  const { data: wooProducts = [], isLoading: productsLoading } = useQuery({
    queryKey: ['/api/woocommerce/products', currentPage],
    queryFn: () => fetch(`/api/woocommerce/products?page=${currentPage}&per_page=10`).then(res => res.json()),
    enabled: activeTab === 'import' && connectionTest?.success,
  });

  // Fetch imported WooCommerce product IDs
  const { data: importedData } = useQuery({
    queryKey: ['/api/woocommerce/imported-ids'],
    queryFn: () => fetch('/api/woocommerce/imported-ids').then(res => res.json()),
    enabled: activeTab === 'import' && connectionTest?.success,
  });

  const importedIds = importedData?.importedIds || [];

  // Filter WooCommerce products based on import status
  const filteredWooProducts = wooProducts.filter((product: WooCommerceProduct) => {
    const isImported = importedIds.includes(product.id.toString());
    
    if (importFilter === 'imported') return isImported;
    if (importFilter === 'unimported') return !isImported;
    return true; // 'all' - show everything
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

  // WooCommerce import mutation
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
        queryClient.invalidateQueries({ queryKey: ['/api/product-management/products'] });
        queryClient.invalidateQueries({ queryKey: ['/api/product-management/overview'] });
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

  const handleSelectAll = () => {
    if (selectedProducts.length === products.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(products.map((p: Product) => p.id));
    }
  };

  const handleSelectProduct = (productId: string) => {
    setSelectedProducts(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  // WooCommerce helper functions
  const handleImport = async () => {
    setImportStatus('importing');
    importMutation.mutate({ page: currentPage, perPage: 10 });
  };

  const getImportStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-4 h-4" style={{ color: 'var(--primary-color)' }} />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'importing':
        return <Loader2 className="w-4 h-4 animate-spin" style={{ color: 'var(--primary-color)' }} />;
      default:
        return <Package className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4" style={{ color: 'var(--primary-color)' }} />;
      case 'rejected':
        return <XCircle className="w-4 h-4 text-red-500" />;
      case 'published':
        return <Eye className="w-4 h-4" style={{ color: 'var(--primary-color)' }} />;
      default:
        return <Clock className="w-4 h-4" style={{ color: 'var(--primary-color)' }} />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge variant="default" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)', color: 'var(--primary-color)', borderColor: 'var(--primary-color)' }}>Approved</Badge>;
      case 'rejected':
        return <Badge variant="destructive">Rejected</Badge>;
      case 'published':
        return <Badge variant="default" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)', color: 'var(--primary-color)', borderColor: 'var(--primary-color)' }}>Published</Badge>;
      default:
        return <Badge variant="secondary">Pending</Badge>;
    }
  };

  return (
    <div className="max-w-[1500px] mx-auto space-y-5 p-5">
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
                style={{ 
                  backgroundColor: 'var(--primary-color)', 
                  borderColor: 'var(--primary-color)' 
                }}
                className="hover:opacity-90"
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
                  style={{ 
                    backgroundColor: 'var(--primary-color)', 
                    borderColor: 'var(--primary-color)' 
                  }}
                  className="hover:opacity-90"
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



      {/* Universal Search Integration Panel */}
      <Card className="mb-5">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium">Universal Search Integration</h3>
            <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
              <span>Context: Product Management</span>
              <Badge variant="outline" style={{ color: 'var(--primary-color)', borderColor: 'var(--primary-color)' }}>
                Enhanced Search Active
              </Badge>
            </div>
          </div>
          
          {/* Quick Filter Chips */}
          <div className="flex flex-wrap gap-2 mb-3">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => addToSearchHistory("status:pending")}
              className="h-7 text-xs"
            >
              status:pending
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => addToSearchHistory("category:electronics")}
              className="h-7 text-xs"
            >
              category:electronics
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => addToSearchHistory("price:>100")}
              className="h-7 text-xs"
            >
              price:&gt;100
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => addToSearchHistory("stock:<10")}
              className="h-7 text-xs"
            >
              stock:&lt;10
            </Button>
          </div>
          
          {/* Search History */}
          {searchHistory.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-600 dark:text-gray-400">Recent searches:</span>
              {searchHistory.map((search, index) => (
                <Badge 
                  key={index} 
                  variant="secondary" 
                  className="text-xs cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700"
                  onClick={() => addToSearchHistory(search)}
                >
                  {search}
                </Badge>
              ))}
            </div>
          )}
          
          {/* Smart Auto-Complete Suggestions */}
          <div className="text-xs text-gray-600 dark:text-gray-400 mt-2">
            <span className="font-medium">Search operators available:</span>
            <span className="ml-2">status:, category:, price:, stock:, brand:, date:</span>
          </div>
        </CardContent>
      </Card>

      {/* Product Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="flex flex-wrap items-center gap-4 mb-5">
          {/* Primary Tabs */}
          <TabsList className="grid grid-cols-7">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="import" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Import
            </TabsTrigger>
            <TabsTrigger value="all-products" className="flex items-center gap-2">
              <Package className="w-4 h-4" />
              All Products
            </TabsTrigger>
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

          {/* Product Type Filter */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="flex items-center gap-2">
                <Package className="w-4 h-4" />
                Product Types
                <ChevronDown className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              <DropdownMenuItem onClick={() => setActiveTab('native')}>
                <Package className="w-4 h-4 mr-2" />
                Native Products
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setActiveTab('affiliate')}>
                <ExternalLink className="w-4 h-4 mr-2" />
                Affiliate Products
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setActiveTab('dropship')}>
                <RefreshCw className="w-4 h-4 mr-2" />
                Dropship Products
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setActiveTab('multivendor')}>
                <Settings className="w-4 h-4 mr-2" />
                Multi-vendor Products
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>



        {/* Affiliate Products Tab */}
        <TabsContent value="affiliate" className="space-y-5">
          <AffiliateProductsTab />
        </TabsContent>

        {/* Dropship Products Tab */}
        <TabsContent value="dropship" className="space-y-5">
          <DropshipProductsTab />
        </TabsContent>

        {/* Native Products Tab */}
        <TabsContent value="native" className="space-y-5">
          <NativeProductsTab />
        </TabsContent>

        {/* Multi-vendor Products Tab */}
        <TabsContent value="multivendor" className="space-y-5">
          <MultivendorProductsTab />
        </TabsContent>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-5">
          {isLoadingStats ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
                <p>Loading overview...</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-5">
              {/* Quick Actions Panel */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                    Quick Actions
                  </CardTitle>
                  <CardDescription>
                    Most common tasks for efficient product management
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Button 
                      onClick={() => setActiveTab('import')}
                      className="h-16 flex flex-col gap-2 hover:opacity-90"
                      style={{ 
                        backgroundColor: 'var(--primary-color)', 
                        borderColor: 'var(--primary-color)' 
                      }}
                    >
                      <Download className="w-5 h-5" />
                      <span>Import Now</span>
                    </Button>
                    <Button 
                      onClick={() => {
                        if (selectedProducts.length > 0) {
                          approveMutation.mutate(selectedProducts);
                        }
                      }}
                      variant="outline"
                      className="h-16 flex flex-col gap-2"
                      style={{ 
                        color: 'var(--primary-color)', 
                        borderColor: 'var(--primary-color)' 
                      }}
                      disabled={selectedProducts.length === 0}
                    >
                      <CheckCircle className="w-5 h-5" />
                      <span>Bulk Approve ({selectedProducts.length})</span>
                    </Button>
                    <Button 
                      variant="outline"
                      className="h-16 flex flex-col gap-2"
                      style={{ 
                        color: 'var(--primary-color)', 
                        borderColor: 'var(--primary-color)' 
                      }}
                    >
                      <FileText className="w-5 h-5" />
                      <span>Export Report</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Alert Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="border-yellow-200 bg-yellow-50 dark:bg-yellow-900/10 dark:border-yellow-800">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className="w-6 h-6 text-yellow-600" />
                      <div>
                        <p className="font-medium text-yellow-800 dark:text-yellow-200">Low Stock Warning</p>
                        <p className="text-sm text-yellow-600 dark:text-yellow-300">
                          {products.filter((p: any) => parseInt(p.stock || '0') < 10).length} products below threshold
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-orange-200 bg-orange-50 dark:bg-orange-900/10 dark:border-orange-800">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Clock className="w-6 h-6 text-orange-600" />
                      <div>
                        <p className="font-medium text-orange-800 dark:text-orange-200">Pending Reviews</p>
                        <p className="text-sm text-orange-600 dark:text-orange-300">
                          {products.filter((p: any) => p.approvalStatus === 'pending').length} products awaiting review
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-red-200 bg-red-50 dark:bg-red-900/10 dark:border-red-800">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <AlertCircle className="w-6 h-6 text-red-600" />
                      <div>
                        <p className="font-medium text-red-800 dark:text-red-200">Quality Issues</p>
                        <p className="text-sm text-red-600 dark:text-red-300">
                          {products.filter((p: any) => !p.description || p.description.length < 50).length} products need attention
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Overview Statistics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Products</p>
                        <p className="text-2xl font-bold">{overviewStats?.totalProducts || 0}</p>
                      </div>
                      <Package className="w-8 h-8" style={{ color: 'var(--primary-color)' }} />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending Approval</p>
                        <p className="text-2xl font-bold" style={{ color: 'var(--primary-color)' }}>{overviewStats?.pendingProducts || 0}</p>
                      </div>
                      <Clock className="w-8 h-8" style={{ color: 'var(--primary-color)' }} />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Published</p>
                        <p className="text-2xl font-bold" style={{ color: 'var(--primary-color)' }}>{overviewStats?.publishedProducts || 0}</p>
                      </div>
                      <Eye className="w-8 h-8" style={{ color: 'var(--primary-color)' }} />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Categories</p>
                        <p className="text-2xl font-bold">{overviewStats?.totalCategories || 0}</p>
                      </div>
                      <Filter className="w-8 h-8" style={{ color: 'var(--primary-color)' }} />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* WooCommerce Connection Status & Recent Activity - Two Column Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* WooCommerce Connection Status */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ExternalLink className="w-5 h-5" />
                      WooCommerce Connection Status
                    </CardTitle>
                    <CardDescription>
                      Store connection and import readiness
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {testLoading ? (
                      <div className="flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Testing connection...</span>
                      </div>
                    ) : connectionTest?.success ? (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4" style={{ color: 'var(--primary-color)' }} />
                          <span className="font-medium" style={{ color: 'var(--primary-color)' }}>
                            Connected Successfully
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Found {connectionTest.sampleProducts} products available for import
                        </p>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="border-current" style={{ color: 'var(--primary-color)', backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)' }}>
                            Connection Active
                          </Badge>
                          <Button 
                            size="sm" 
                            onClick={() => setActiveTab('import')}
                            style={{ 
                              backgroundColor: 'var(--primary-color)', 
                              borderColor: 'var(--primary-color)' 
                            }}
                            className="hover:opacity-90"
                          >
                            <Download className="w-4 h-4 mr-2" />
                            Import Products
                          </Button>
                        </div>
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

                {/* Recent Activity */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertCircle className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                      Recent Activity
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {overviewStats?.recentActivity?.length > 0 ? (
                        overviewStats.recentActivity.map((activity: any, index: number) => (
                          <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            {getStatusIcon(activity.type)}
                            <div className="flex-1">
                              <p className="text-sm font-medium">{activity.message}</p>
                              <p className="text-xs text-gray-500">{activity.timestamp}</p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="text-gray-500 text-center py-4">No recent activity</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Button 
                      onClick={() => setActiveTab('pending')}
                      style={{ 
                        backgroundColor: 'var(--primary-color)', 
                        borderColor: 'var(--primary-color)' 
                      }}
                      className="flex items-center gap-2 h-auto p-4 flex-col hover:opacity-90"
                    >
                      <Clock className="w-6 h-6" />
                      <span>Review Pending</span>
                      <span className="text-xs opacity-75">{overviewStats?.pendingProducts || 0} items</span>
                    </Button>
                    
                    <Button 
                      onClick={() => setActiveTab('all-products')}
                      variant="outline"
                      style={{ 
                        borderColor: 'var(--primary-color)', 
                        color: 'var(--primary-color)' 
                      }}
                      className="flex items-center gap-2 h-auto p-4 flex-col hover:opacity-90"
                    >
                      <Package className="w-6 h-6" />
                      <span>Browse All Products</span>
                      <span className="text-xs opacity-75">{overviewStats?.totalProducts || 0} total</span>
                    </Button>

                    <Button 
                      onClick={() => setActiveTab('intelligence')}
                      variant="outline"
                      style={{ 
                        borderColor: 'var(--primary-color)', 
                        color: 'var(--primary-color)' 
                      }}
                      className="flex items-center gap-2 h-auto p-4 flex-col hover:opacity-90"
                    >
                      <Brain className="w-6 h-6" />
                      <span>AI Intelligence</span>
                      <span className="text-xs opacity-75">Analyze products</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        {/* Import Tab */}
        <TabsContent value="import" className="space-y-5">
          {/* Integration Enhancements Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                Integration Enhancements
              </CardTitle>
              <CardDescription>
                Advanced WooCommerce integration with selective import, real-time sync, conflict resolution, and automation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* Selective Import & Real-Time Sync */}
                <div className="space-y-4">
                  {/* WooCommerce Selective Import */}
                  <Card className="border-blue-200 bg-blue-50 dark:bg-blue-900/10 dark:border-blue-800">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Filter className="w-4 h-4 text-blue-600" />
                        Selective Import Controls
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select Category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Categories</SelectItem>
                            <SelectItem value="electronics">Electronics</SelectItem>
                            <SelectItem value="fashion">Fashion</SelectItem>
                            <SelectItem value="home">Home & Garden</SelectItem>
                            <SelectItem value="sports">Sports & Outdoors</SelectItem>
                          </SelectContent>
                        </Select>
                        
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Product Type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Types</SelectItem>
                            <SelectItem value="simple">Simple Products</SelectItem>
                            <SelectItem value="variable">Variable Products</SelectItem>
                            <SelectItem value="external">External/Affiliate</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-xs font-medium">Min Price ($)</label>
                          <input 
                            type="number" 
                            placeholder="0" 
                            className="w-full p-2 text-sm border rounded"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-medium">Max Price ($)</label>
                          <input 
                            type="number" 
                            placeholder="1000" 
                            className="w-full p-2 text-sm border rounded"
                          />
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 pt-2">
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                          <Search className="w-3 h-3 mr-1" />
                          Preview Selection
                        </Button>
                        <Badge variant="outline" className="text-blue-600">247 products match</Badge>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Real-Time Sync Status */}
                  <Card className="border-green-200 bg-green-50 dark:bg-green-900/10 dark:border-green-800">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <RefreshCw className="w-4 h-4 text-green-600" />
                        Real-Time Sync Status
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Import Progress</span>
                          <span className="text-sm font-medium text-green-600">73% Complete</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full" style={{width: '73%'}}></div>
                        </div>
                        <div className="flex justify-between text-xs text-gray-500">
                          <span>Processing: Smart Watch Pro</span>
                          <span>ETA: 2 min</span>
                        </div>
                      </div>
                      
                      <div className="space-y-1 pt-2 border-t">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-medium">Current Status:</span>
                          <Badge className="bg-green-100 text-green-800 text-xs">Importing</Badge>
                        </div>
                        <div className="text-xs text-gray-600">
                          <div>• 182/247 products imported</div>
                          <div>• 15 conflicts detected</div>
                          <div>• 3 failed imports</div>
                        </div>
                      </div>
                      
                      <Button size="sm" variant="outline" className="w-full text-red-600 border-red-600">
                        <XCircle className="w-3 h-3 mr-1" />
                        Cancel Import
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                {/* Conflict Resolution & Import Scheduling */}
                <div className="space-y-4">
                  {/* Conflict Resolution */}
                  <Card className="border-orange-200 bg-orange-50 dark:bg-orange-900/10 dark:border-orange-800">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-orange-600" />
                        Conflict Resolution
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Pending Conflicts</span>
                          <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-800 dark:text-orange-100">15 conflicts</Badge>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="p-2 border rounded text-xs">
                            <div className="font-medium">Duplicate SKU: SW-PRO-001</div>
                            <div className="text-gray-600">Smart Watch Pro - Price difference: $299 vs $279</div>
                            <div className="flex gap-1 mt-1">
                              <Button size="sm" variant="outline" className="text-xs h-6">Skip</Button>
                              <Button size="sm" variant="outline" className="text-xs h-6">Overwrite</Button>
                              <Button size="sm" className="text-xs h-6 bg-orange-600">Merge</Button>
                            </div>
                          </div>
                          
                          <div className="p-2 border rounded text-xs">
                            <div className="font-medium">Category Mismatch: Electronics vs Tech</div>
                            <div className="text-gray-600">Gaming Laptop - Different categorization</div>
                            <div className="flex gap-1 mt-1">
                              <Button size="sm" variant="outline" className="text-xs h-6">Keep Existing</Button>
                              <Button size="sm" className="text-xs h-6 bg-orange-600">Use WooCommerce</Button>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 pt-2 border-t">
                        <Button size="sm" variant="outline" className="flex-1">
                          <Settings className="w-3 h-3 mr-1" />
                          Auto-Resolve Rules
                        </Button>
                        <Button size="sm" className="flex-1 bg-orange-600 hover:bg-orange-700">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Resolve All
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Import Scheduling */}
                  <Card className="border-purple-200 bg-purple-50 dark:bg-purple-900/10 dark:border-purple-800">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-purple-600" />
                        Import Scheduling
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Automated Import</span>
                          <input type="checkbox" className="rounded" />
                        </div>
                        
                        <div className="grid grid-cols-2 gap-2">
                          <Select>
                            <SelectTrigger className="h-8">
                              <SelectValue placeholder="Frequency" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="hourly">Hourly</SelectItem>
                              <SelectItem value="daily">Daily</SelectItem>
                              <SelectItem value="weekly">Weekly</SelectItem>
                              <SelectItem value="monthly">Monthly</SelectItem>
                            </SelectContent>
                          </Select>
                          
                          <Select>
                            <SelectTrigger className="h-8">
                              <SelectValue placeholder="Time" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="06:00">6:00 AM</SelectItem>
                              <SelectItem value="12:00">12:00 PM</SelectItem>
                              <SelectItem value="18:00">6:00 PM</SelectItem>
                              <SelectItem value="00:00">12:00 AM</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      
                      <div className="space-y-1 pt-2 border-t">
                        <div className="text-xs font-medium text-purple-700 dark:text-purple-300">Active Schedules:</div>
                        <div className="text-xs text-gray-600">
                          <div>• Daily import at 6:00 AM (Electronics)</div>
                          <div>• Weekly import on Monday (All categories)</div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 pt-2">
                        <Button size="sm" variant="outline" className="flex-1">
                          <Clock className="w-3 h-3 mr-1" />
                          Schedule Now
                        </Button>
                        <Button size="sm" className="flex-1 bg-purple-600 hover:bg-purple-700">
                          <Plus className="w-3 h-3 mr-1" />
                          Add Schedule
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Connection Status & Import Controls - Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Connection Status */}
            <Card>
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
                      <CheckCircle className="w-4 h-4" style={{ color: 'var(--primary-color)' }} />
                      <span className="font-medium" style={{ color: 'var(--primary-color)' }}>
                        Connected Successfully
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Found {connectionTest.sampleProducts} products available for import
                    </p>
                    <Badge variant="outline" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)', color: 'var(--primary-color)', borderColor: 'var(--primary-color)' }}>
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
            {connectionTest?.success && (
              <Card>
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
                      style={{ 
                        backgroundColor: 'var(--primary-color)', 
                        borderColor: 'var(--primary-color)' 
                      }}
                      className="flex items-center gap-2 hover:opacity-90"
                    >
                      {importMutation.isPending ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Download className="w-4 h-4" />
                      )}
                      Import Current Page
                    </Button>
                    
                    <div className="flex items-center gap-2">
                      {getImportStatusIcon(importStatus)}
                      <span className="text-sm capitalize">{importStatus === 'idle' ? 'Ready' : importStatus}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* WooCommerce Products Preview */}
          {connectionTest?.success && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Package className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                      WooCommerce Products (Page {currentPage})
                    </CardTitle>
                    <CardDescription>
                      Preview of products available for import
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <label className="text-sm font-medium">Filter:</label>
                      <Select value={importFilter} onValueChange={(value: 'all' | 'unimported' | 'imported') => setImportFilter(value)}>
                        <SelectTrigger className="w-40">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Products</SelectItem>
                          <SelectItem value="unimported">Not Imported</SelectItem>
                          <SelectItem value="imported">Already Imported</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {productsLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-8 h-8 animate-spin" />
                    <span className="ml-2">Loading products...</span>
                  </div>
                ) : filteredWooProducts.length > 0 ? (
                  <div className="space-y-4">
                    {filteredWooProducts.map((product: WooCommerceProduct) => {
                      const isImported = importedIds.includes(product.id.toString());
                      return (
                      <div key={product.id} className="flex items-start gap-4 p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800">
                        {product.images && product.images.length > 0 && (
                          <img
                            src={product.images[0].src}
                            alt={product.name}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                        )}
                        <div className="flex-1">
                          <h4 className="font-medium text-lg mb-1">{product.name}</h4>
                          <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-2">
                            <span>${product.price}</span>
                            <span>•</span>
                            <span>{product.categories?.map(cat => cat.name).join(', ') || 'Uncategorized'}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant={product.stock_status === 'instock' ? 'default' : 'secondary'}>
                              {product.stock_status === 'instock' ? 'In Stock' : 'Out of Stock'}
                            </Badge>
                            <Badge variant="outline">{product.type}</Badge>
                            {isImported && (
                              <Badge variant="default" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)', color: 'var(--primary-color)', borderColor: 'var(--primary-color)' }}>
                                Already Imported
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      );
                    })}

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
                ) : (
                  <div className="text-center py-8">
                    <Package className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                    <h3 className="text-lg font-medium mb-2">No products found</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {importFilter === 'imported' 
                        ? 'No imported products found on this page. Try changing the filter or page number.' 
                        : importFilter === 'unimported' 
                        ? 'All products on this page have already been imported. Try changing the filter or page number.'
                        : 'No products available on this page. Try a different page number.'
                      }
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* All Products Tab */}
        <TabsContent value="all-products" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                    All Products
                  </CardTitle>
                  <CardDescription>
                    Complete product catalog across all approval statuses
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button 
                    variant="outline" 
                    onClick={() => setContextualFilter(!contextualFilter)}
                    className="flex items-center gap-2"
                  >
                    <Filter className="w-4 h-4" />
                    Advanced Filters
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                  {selectedProducts.length > 0 && (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button 
                          variant="outline"
                          className="flex items-center gap-2"
                          style={{ 
                            backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)', 
                            color: 'var(--primary-color)', 
                            borderColor: 'var(--primary-color)' 
                          }}
                        >
                          Bulk Actions ({selectedProducts.length})
                          <ChevronDown className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem onClick={() => approveMutation.mutate(selectedProducts)}>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Bulk Approve
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setRejectionDialog({ open: true })}>
                          <XCircle className="w-4 h-4 mr-2" />
                          Bulk Reject
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => publishMutation.mutate(selectedProducts)}>
                          <Eye className="w-4 h-4 mr-2" />
                          Bulk Publish
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setSelectedProducts([])}>
                          <Package className="w-4 h-4 mr-2" />
                          Clear Selection
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </div>
              </div>
            </CardHeader>
            
            {/* Contextual Filter Panel */}
            {contextualFilter && (
              <CardContent className="border-t bg-gray-50 dark:bg-gray-900/20">
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 py-4">
                  <Select value={searchFilters.status} onValueChange={(value) => setSearchFilters(prev => ({...prev, status: value}))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Statuses</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="approved">Approved</SelectItem>
                      <SelectItem value="published">Published</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <Select value={searchFilters.category} onValueChange={(value) => setSearchFilters(prev => ({...prev, category: value}))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Categories</SelectItem>
                      <SelectItem value="Electronics">Electronics</SelectItem>
                      <SelectItem value="Fashion">Fashion</SelectItem>
                      <SelectItem value="Home & Garden">Home & Garden</SelectItem>
                      <SelectItem value="Sports">Sports</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <Select value={searchFilters.stockLevel} onValueChange={(value) => setSearchFilters(prev => ({...prev, stockLevel: value}))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Stock Level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Stock Levels</SelectItem>
                      <SelectItem value="in-stock">In Stock</SelectItem>
                      <SelectItem value="low-stock">Low Stock</SelectItem>
                      <SelectItem value="out-of-stock">Out of Stock</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <Select value={searchFilters.priceRange} onValueChange={(value) => setSearchFilters(prev => ({...prev, priceRange: value}))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Price Range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Prices</SelectItem>
                      <SelectItem value="0-25">$0 - $25</SelectItem>
                      <SelectItem value="25-100">$25 - $100</SelectItem>
                      <SelectItem value="100-500">$100 - $500</SelectItem>
                      <SelectItem value="500+">$500+</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <Select value={searchFilters.dateAdded} onValueChange={(value) => setSearchFilters(prev => ({...prev, dateAdded: value}))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Date Added" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Dates</SelectItem>
                      <SelectItem value="today">Today</SelectItem>
                      <SelectItem value="week">This Week</SelectItem>
                      <SelectItem value="month">This Month</SelectItem>
                      <SelectItem value="quarter">This Quarter</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setSearchFilters({status: '', category: '', stockLevel: '', priceRange: '', dateAdded: ''})}
                    >
                      Clear Filters
                    </Button>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {products.length} products found
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-1" />
                      Export Filtered
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setContextualFilter(false)}
                    >
                      Hide Filters
                    </Button>
                  </div>
                </div>
              </CardContent>
            )}
          </Card>

          {/* Products List for All Products Tab */}
          {isLoading ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
                <p>Loading all products...</p>
              </CardContent>
            </Card>
          ) : products.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Package className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-medium mb-2">No products found</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  No products have been imported yet.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {products.map((product: Product) => (
                <Card key={product.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <Checkbox
                        checked={selectedProducts.includes(product.id)}
                        onCheckedChange={() => handleSelectProduct(product.id)}
                      />
                      
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium text-sm mb-1 truncate max-w-xs">{product.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                              {product.category} • {product.brand}
                            </p>
                            <p className="text-sm font-semibold" style={{ color: 'var(--primary-color)' }}>${product.price}</p>
                          </div>
                          
                          <div className="flex items-center gap-2 ml-4">
                            {getStatusBadge(product.approvalStatus)}
                            <Badge variant="outline" className="text-xs">
                              {product.sourcePlatform}
                            </Badge>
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

        {/* Standard Product Management Tabs */}
        <TabsContent value={activeTab} className="space-y-4" style={{display: ['intelligence', 'overview', 'all-products'].includes(activeTab) ? 'none' : 'block'}}>
          {/* Bulk Actions */}
          {products.length > 0 && (
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Checkbox
                      checked={selectedProducts.length === products.length}
                      onCheckedChange={handleSelectAll}
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {selectedProducts.length > 0 
                        ? `${selectedProducts.length} of ${products.length} selected`
                        : `${products.length} products`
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
          ) : products.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Package className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-medium mb-2">No products found</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {`No ${activeTab} products at the moment.`}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {products.map((product: Product) => (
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
                            <h3 className="font-medium text-lg mb-1 truncate max-w-md">{product.name}</h3>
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
                                  style={{ 
                                    backgroundColor: 'var(--primary-color)', 
                                    borderColor: 'var(--primary-color)' 
                                  }}
                                  className="hover:opacity-90"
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

                            {product.approvalStatus === 'rejected' && (
                              <>
                                <Button 
                                  size="sm" 
                                  onClick={() => approveMutation.mutate([product.id])}
                                  style={{ 
                                    backgroundColor: 'var(--primary-color)', 
                                    borderColor: 'var(--primary-color)' 
                                  }}
                                  className="hover:opacity-90"
                                >
                                  <CheckCircle className="w-4 h-4 mr-1" />
                                  Override Approve
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  onClick={() => {
                                    // Move back to pending for re-review
                                    const reconsiderMutation = async () => {
                                      const response = await fetch('/api/product-management/reconsider', {
                                        method: 'POST',
                                        headers: { 'Content-Type': 'application/json' },
                                        body: JSON.stringify({ productIds: [product.id] }),
                                      });
                                      if (response.ok) {
                                        toast({
                                          title: "Product Reconsidered",
                                          description: "Product moved back to pending for review.",
                                        });
                                        queryClient.invalidateQueries({ queryKey: ['/api/product-management/products'] });
                                      }
                                    };
                                    reconsiderMutation();
                                  }}
                                >
                                  <RotateCcw className="w-4 h-4 mr-1" />
                                  Reconsider
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  onClick={() => {
                                    // Delete permanently
                                    if (confirm('Are you sure you want to permanently delete this product?')) {
                                      const deleteMutation = async () => {
                                        const response = await fetch('/api/product-management/delete', {
                                          method: 'DELETE',
                                          headers: { 'Content-Type': 'application/json' },
                                          body: JSON.stringify({ productIds: [product.id] }),
                                        });
                                        if (response.ok) {
                                          toast({
                                            title: "Product Deleted",
                                            description: "Product permanently removed.",
                                          });
                                          queryClient.invalidateQueries({ queryKey: ['/api/product-management/products'] });
                                        }
                                      };
                                      deleteMutation();
                                    }
                                  }}
                                >
                                  <Trash2 className="w-4 h-4 mr-1" />
                                  Delete
                                </Button>
                              </>
                            )}

                            {(product.approvalStatus === 'approved' || product.approvalStatus === 'published') && (
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => setRejectionDialog({ open: true, productId: product.id })}
                              >
                                <XCircle className="w-4 h-4 mr-1" />
                                Reject
                              </Button>
                            )}
                            {product.approvalStatus === 'approved' && (
                              <Button 
                                size="sm" 
                                onClick={() => publishMutation.mutate([product.id])}
                                style={{ 
                                  backgroundColor: 'var(--primary-color)', 
                                  borderColor: 'var(--primary-color)' 
                                }}
                                className="hover:opacity-90"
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
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => {
                                setIntelligenceProductId(product.id);
                                setActiveTab('intelligence');
                              }}
                              style={{ 
                                backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)', 
                                color: 'var(--primary-color)', 
                                borderColor: 'var(--primary-color)' 
                              }}
                              className="hover:opacity-90"
                            >
                              <Brain className="w-4 h-4 mr-1" />
                              Intelligence
                            </Button>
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

        {/* Analytics & Intelligence Tab */}
        <TabsContent value="analytics" className="space-y-5">
          {/* Analytics Integration Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                Analytics Integration
              </CardTitle>
              <CardDescription>
                Comprehensive analytics for search behavior, workflow optimization, quality trends, and performance insights
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* Search Analytics & Workflow Metrics */}
                <div className="space-y-4">
                  {/* Search Analytics */}
                  <Card className="border-blue-200 bg-blue-50 dark:bg-blue-900/10 dark:border-blue-800">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Search className="w-4 h-4 text-blue-600" />
                        Search Analytics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Most Searched Products</span>
                          <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-100">2.4K searches</Badge>
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs font-medium">1. Smart Fitness Watch</div>
                          <div className="text-xs text-gray-600">2. Wireless Headphones</div>
                          <div className="text-xs text-gray-600">3. Gaming Laptop</div>
                        </div>
                      </div>
                      <div className="space-y-2 pt-2 border-t">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Popular Filters</span>
                          <Badge variant="outline" className="text-blue-600 border-blue-600">87% usage</Badge>
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs font-medium">Price Range (45%)</div>
                          <div className="text-xs text-gray-600">Category Filter (32%)</div>
                          <div className="text-xs text-gray-600">Stock Status (28%)</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Workflow Metrics */}
                  <Card className="border-green-200 bg-green-50 dark:bg-green-900/10 dark:border-green-800">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                        Workflow Metrics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Avg Approval Time</span>
                          <span className="text-sm font-medium text-green-600">2.3 hours</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Approval Bottlenecks</span>
                          <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-800 dark:text-orange-100">3 detected</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600 dark:text-gray-400">User Activity</span>
                          <span className="text-sm font-medium">248 actions today</span>
                        </div>
                      </div>
                      <div className="text-xs text-green-700 dark:text-green-300 bg-green-100 dark:bg-green-900/20 p-2 rounded">
                        ↗ 15% faster approvals vs last week
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Quality Trends & Performance Insights */}
                <div className="space-y-4">
                  {/* Quality Trends */}
                  <Card className="border-purple-200 bg-purple-50 dark:bg-purple-900/10 dark:border-purple-800">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-purple-600" />
                        Quality Trends
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Product Completeness</span>
                          <span className="text-sm font-medium text-purple-600">87.4%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Quality Score Trend</span>
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100">↗ +5.2%</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Missing Descriptions</span>
                          <span className="text-sm font-medium text-red-600">12 products</span>
                        </div>
                      </div>
                      <div className="space-y-1 pt-2 border-t">
                        <div className="text-xs font-medium text-purple-700 dark:text-purple-300">Top Improvements:</div>
                        <div className="text-xs text-gray-600">• Image quality +12%</div>
                        <div className="text-xs text-gray-600">• Description completeness +8%</div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Performance Insights */}
                  <Card className="border-orange-200 bg-orange-50 dark:bg-orange-900/10 dark:border-orange-800">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Target className="w-4 h-4 text-orange-600" />
                        Performance Insights
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Best-Selling Products</span>
                          <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-800 dark:text-orange-100">Top 5</Badge>
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs font-medium">1. Smart Fitness Watch (156 sales)</div>
                          <div className="text-xs text-gray-600">2. Wireless Headphones (134 sales)</div>
                          <div className="text-xs text-gray-600">3. Gaming Laptop (89 sales)</div>
                        </div>
                      </div>
                      <div className="space-y-2 pt-2 border-t">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Inventory Turnover</span>
                          <span className="text-sm font-medium text-orange-600">12.4x annually</span>
                        </div>
                        <div className="text-xs text-orange-700 dark:text-orange-300 bg-orange-100 dark:bg-orange-900/20 p-2 rounded">
                          ↗ 23% increase in turnover rate
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Existing Analytics & Intelligence Modules */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
            {/* Column 1: Executive Dashboard */}
            <div className="lg:col-span-1 space-y-4">
              <Button 
                onClick={() => setActiveTab('executive')}
                variant="outline"
                style={{ 
                  borderColor: 'var(--primary-color)', 
                  color: 'var(--primary-color)' 
                }}
                className="w-full flex items-center gap-2 h-auto p-4 flex-col hover:opacity-90"
              >
                <BarChart3 className="w-6 h-6" />
                <span>Executive</span>
                <span className="text-xs opacity-75">Dashboard</span>
              </Button>
              
              <Button 
                onClick={() => setActiveTab('predictive')}
                variant="outline"
                style={{ 
                  borderColor: 'var(--primary-color)', 
                  color: 'var(--primary-color)' 
                }}
                className="w-full flex items-center gap-2 h-auto p-4 flex-col hover:opacity-90"
              >
                <TrendingUp className="w-6 h-6" />
                <span>Predictive</span>
                <span className="text-xs opacity-75">Analytics</span>
              </Button>
            </div>
            
            {/* Column 2: Custom Reports & Performance */}
            <div className="lg:col-span-1 space-y-4">
              <Button 
                onClick={() => setActiveTab('reports')}
                variant="outline"
                style={{ 
                  borderColor: 'var(--primary-color)', 
                  color: 'var(--primary-color)' 
                }}
                className="w-full flex items-center gap-2 h-auto p-4 flex-col hover:opacity-90"
              >
                <FileText className="w-6 h-6" />
                <span>Custom</span>
                <span className="text-xs opacity-75">Reports</span>
              </Button>
              
              <Button 
                onClick={() => setActiveTab('benchmarking')}
                variant="outline"
                style={{ 
                  borderColor: 'var(--primary-color)', 
                  color: 'var(--primary-color)' 
                }}
                className="w-full flex items-center gap-2 h-auto p-4 flex-col hover:opacity-90"
              >
                <Target className="w-6 h-6" />
                <span>Performance</span>
                <span className="text-xs opacity-75">Benchmarking</span>
              </Button>
            </div>
            
            {/* Column 3: Quality & Inventory */}
            <div className="lg:col-span-1 space-y-4">
              <Button 
                onClick={() => setActiveTab('quality')}
                variant="outline"
                style={{ 
                  borderColor: 'var(--primary-color)', 
                  color: 'var(--primary-color)' 
                }}
                className="w-full flex items-center gap-2 h-auto p-4 flex-col hover:opacity-90"
              >
                <CheckCircle className="w-6 h-6" />
                <span>Quality</span>
                <span className="text-xs opacity-75">Assurance</span>
              </Button>
              
              <Button 
                onClick={() => setActiveTab('inventory')}
                variant="outline"
                style={{ 
                  borderColor: 'var(--primary-color)', 
                  color: 'var(--primary-color)' 
                }}
                className="w-full flex items-center gap-2 h-auto p-4 flex-col hover:opacity-90"
              >
                <Package className="w-6 h-6" />
                <span>Inventory</span>
                <span className="text-xs opacity-75">& Sourcing</span>
              </Button>
            </div>
            
            {/* Column 4: Security & UX */}
            <div className="lg:col-span-1 space-y-4">
              <Button 
                onClick={() => setActiveTab('security')}
                variant="outline"
                style={{ 
                  borderColor: 'var(--primary-color)', 
                  color: 'var(--primary-color)' 
                }}
                className="w-full flex items-center gap-2 h-auto p-4 flex-col hover:opacity-90"
              >
                <Shield className="w-6 h-6" />
                <span>Security</span>
                <span className="text-xs opacity-75">& Compliance</span>
              </Button>
              
              <Button 
                onClick={() => setActiveTab('user-experience')}
                variant="outline"
                style={{ 
                  borderColor: 'var(--primary-color)', 
                  color: 'var(--primary-color)' 
                }}
                className="w-full flex items-center gap-2 h-auto p-4 flex-col hover:opacity-90"
              >
                <Monitor className="w-6 h-6" />
                <span>User</span>
                <span className="text-xs opacity-75">Experience</span>
              </Button>
            </div>
          </div>
        </TabsContent>

        {/* Executive Dashboard Tab */}
        <TabsContent value="executive" className="space-y-4">
          <ExecutiveDashboard />
        </TabsContent>

        {/* Predictive Analytics Tab */}  
        <TabsContent value="predictive" className="space-y-4">
          <PredictiveAnalytics />
        </TabsContent>

        {/* Performance Benchmarking Tab */}
        <TabsContent value="benchmarks" className="space-y-4">
          <PerformanceBenchmarking />
        </TabsContent>

        {/* Custom Report Builder Tab */}
        <TabsContent value="reports" className="space-y-4">
          <CustomReportBuilder />
        </TabsContent>

        {/* Quality Assurance Tab */}
        <TabsContent value="quality" className="space-y-4">
          <QualityAssurance />
        </TabsContent>

        {/* Inventory & Sourcing Intelligence Tab */}
        <TabsContent value="inventory" className="space-y-4">
          <InventorySourcing />
        </TabsContent>

        {/* Advanced Security & Compliance Tab */}
        <TabsContent value="security" className="space-y-4">
          <SecurityCompliance />
        </TabsContent>

        {/* Advanced User Experience Tab */}
        <TabsContent value="user-experience" className="space-y-4">
          <AdvancedUserExperience />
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