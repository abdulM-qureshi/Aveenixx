import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  Package, 
  Warehouse, 
  TrendingDown, 
  TrendingUp,
  AlertTriangle,
  Activity,
  BarChart3,
  Search,
  Filter,
  Plus,
  ArrowUpDown,
  MapPin,
  Calendar,
  DollarSign,
  ShoppingCart,
  Package2,
  AlertCircle,
  Boxes,
  CheckCircle,
  XCircle,
  Download,
  Edit,
  MoreHorizontal,
  RefreshCw,
  Building2,
  Settings,
  ArrowLeftRight,
  Copy,
  FileText,
  Eye,
  Bell,
  X,
  Info,
  Target,
  Clock,
  PieChart
} from "lucide-react";
import { cn } from "@/lib/utils";

// Types for inventory data
interface InventoryStats {
  totalItems: number;
  lowStockItems: number;
  outOfStockItems: number;
  inStockItems: number;
  overstockItems: number;
  reorderItems: number;
  totalValue: number;
  locationsCount: number;
  alertsCount: number;
  todaysMovements: number;
}

interface InventoryItem {
  id: number;
  productId: string;
  locationId: number;
  currentStock: number;
  reservedStock: number;
  availableStock: number;
  minimumStock: number;
  maximumStock: number;
  reorderPoint: number;
  reorderQuantity: number;
  unitCost: string;
  totalValue: string;
  stockStatus: 'in_stock' | 'low_stock' | 'out_of_stock' | 'overstock';
  lastMovementDate?: string;
  product: {
    id: string;
    name: string;
    category: string;
    imageUrl?: string;
  };
  location: {
    id: number;
    name: string;
    city?: string;
  };
}

interface InventoryLocation {
  id: number;
  name: string;
  description?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
  currentStock: number;
  capacity?: number;
  isActive: boolean;
}

export default function InventoryManagement() {
  const [activeTab, setActiveTab] = useState('overview');
  
  // Fetch inventory dashboard stats
  const { data: stats, isLoading: statsLoading } = useQuery<InventoryStats>({
    queryKey: ['/api/inventory/dashboard/stats'],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  // Fetch inventory items
  const { data: items = [], isLoading: itemsLoading } = useQuery<InventoryItem[]>({
    queryKey: ['/api/inventory/items'],
  });

  // Fetch inventory locations
  const { data: locations = [], isLoading: locationsLoading } = useQuery<InventoryLocation[]>({
    queryKey: ['/api/inventory/locations'],
  });

  const renderStatsIndicators = () => {
    if (statsLoading) {
      return (
        <div className="flex flex-wrap gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex items-center gap-2 bg-white/70 dark:bg-gray-800/70 px-3 py-2 rounded-lg animate-pulse">
              <div className="w-4 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
              <div className="w-8 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
              <div className="w-16 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
            </div>
          ))}
        </div>
      );
    }

    const statsIndicators = [
      {
        title: 'Total Items',
        value: stats?.totalItems || 0,
        icon: Package,
        color: 'text-emerald-600',
        bgColor: 'bg-emerald-100 dark:bg-emerald-900',
      },
      {
        title: 'Low Stock',
        value: stats?.lowStockItems || 0,
        icon: TrendingDown,
        color: 'text-orange-600',
        bgColor: 'bg-orange-100 dark:bg-orange-900',
      },
      {
        title: 'Out of Stock',
        value: stats?.outOfStockItems || 0,
        icon: AlertTriangle,
        color: 'text-red-600',
        bgColor: 'bg-red-100 dark:bg-red-900',
      },
      {
        title: 'In Stock',
        value: stats?.inStockItems || 0,
        icon: CheckCircle,
        color: 'text-green-600',
        bgColor: 'bg-green-100 dark:bg-green-900',
      },
      {
        title: 'Overstock',
        value: stats?.overstockItems || 0,
        icon: AlertCircle,
        color: 'text-purple-600',
        bgColor: 'bg-purple-100 dark:bg-purple-900',
      },
      {
        title: 'Reorder',
        value: stats?.reorderItems || 0,
        icon: ShoppingCart,
        color: 'text-amber-600',
        bgColor: 'bg-amber-100 dark:bg-amber-900',
      },
    ];

    return (
      <div className="flex flex-wrap gap-3">
        {statsIndicators.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <div key={index} className="flex items-center gap-2 bg-white/70 backdrop-blur-sm dark:bg-gray-800/70 px-3 py-2 rounded-lg hover:bg-white/90 dark:hover:bg-gray-800/90 transition-all">
              <div className={cn("p-1 rounded", stat.bgColor)}>
                <IconComponent className={cn("w-4 h-4", stat.color)} />
              </div>
              <span className="font-semibold text-gray-900 dark:text-white">{stat.value}</span>
              <span className="text-sm text-gray-600 dark:text-gray-300">{stat.title}</span>
            </div>
          );
        })}
      </div>
    );
  };

  const renderOverviewTab = () => (
    <div className="space-y-6">
      {/* Recent Stock Items */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center space-x-2">
            <Package className="h-5 w-5 text-blue-600" />
            <CardTitle className="text-lg">Recent Stock Items</CardTitle>
          </div>
          <CardDescription>Latest inventory items across all locations</CardDescription>
        </CardHeader>
        <CardContent>
          {itemsLoading ? (
            <div className="text-center py-8 text-muted-foreground">Loading inventory items...</div>
          ) : items.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No inventory items found</div>
          ) : (
            <div className="space-y-4">
              {items.slice(0, 5).map((item) => (
                <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="h-10 w-10 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                      <Package2 className="h-5 w-5 text-gray-600" />
                    </div>
                    <div>
                      <p className="font-medium">{item.product?.name || 'Unknown Product'}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.location?.name || 'Unknown Location'} • Stock: {item.currentStock}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge 
                      variant={
                        item.stockStatus === 'in_stock' ? 'default' :
                        item.stockStatus === 'low_stock' ? 'secondary' :
                        item.stockStatus === 'out_of_stock' ? 'destructive' : 'outline'
                      }
                    >
                      {item.stockStatus.replace('_', ' ')}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      ${Number(item.totalValue || 0).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Active Locations */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center space-x-2">
            <Warehouse className="h-5 w-5 text-green-600" />
            <CardTitle className="text-lg">Active Locations</CardTitle>
          </div>
          <CardDescription>Warehouse and storage locations</CardDescription>
        </CardHeader>
        <CardContent>
          {locationsLoading ? (
            <div className="text-center py-8 text-muted-foreground">Loading locations...</div>
          ) : locations.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No locations found</div>
          ) : (
            <div className="space-y-4">
              {locations.slice(0, 5).map((location) => (
                <div key={location.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="h-10 w-10 bg-green-50 dark:bg-green-950 rounded-lg flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium">{location.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {location.city && location.state ? `${location.city}, ${location.state}` : location.description || 'No description'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">
                      Stock: {location.currentStock}
                    </span>
                    <Badge variant={location.isActive ? 'default' : 'secondary'}>
                      {location.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );

  const renderStockTab = () => (
    <div className="space-y-5">
      {/* Stock Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input 
              placeholder="Search products by name or SKU..." 
              className="pl-10 w-80"
            />
          </div>
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            Filter by Status
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button className="flex items-center gap-2" style={{ backgroundColor: 'var(--primary-color)' }}>
            <Plus className="h-4 w-4" />
            Add Stock
          </Button>
          <Button variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Stock Items Table */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Package className="h-5 w-5 text-emerald-600" />
              <CardTitle className="text-lg">Stock Items</CardTitle>
            </div>
            <Badge variant="outline" className="text-sm">
              {items.length} items
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          {itemsLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center justify-between p-4 border rounded-lg animate-pulse">
                  <div className="flex items-center space-x-4">
                    <div className="h-12 w-12 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
                    <div className="space-y-2">
                      <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="h-3 w-24 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    </div>
                  </div>
                  <div className="h-6 w-16 bg-gray-200 dark:bg-gray-700 rounded"></div>
                </div>
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-12">
              <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No stock items found</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-4">
                Start by importing products from Product Management or adding new stock items.
              </p>
              <Button className="flex items-center gap-2" style={{ backgroundColor: 'var(--primary-color)' }}>
                <Plus className="h-4 w-4" />
                Add Your First Stock Item
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="h-12 w-12 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                      {item.product?.imageUrl ? (
                        <img 
                          src={item.product.imageUrl} 
                          alt={item.product.name}
                          className="h-12 w-12 object-cover rounded-lg"
                        />
                      ) : (
                        <Package2 className="h-6 w-6 text-gray-600" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        {item.product?.name || 'Unknown Product'}
                      </h4>
                      <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                        <span>SKU: {item.productId}</span>
                        <span>Location: {item.location?.name || 'Unknown'}</span>
                        <span>Cost: ${Number(item.unitCost || 0).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="text-lg font-semibold text-gray-900 dark:text-white">
                        {item.currentStock}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        Available: {item.availableStock}
                      </div>
                    </div>
                    <Badge 
                      variant={
                        item.stockStatus === 'in_stock' ? 'default' :
                        item.stockStatus === 'low_stock' ? 'secondary' :
                        item.stockStatus === 'out_of_stock' ? 'destructive' : 'outline'
                      }
                      className="capitalize"
                    >
                      {item.stockStatus.replace('_', ' ')}
                    </Badge>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="flex items-center gap-2">
                          <Edit className="h-4 w-4" />
                          Edit Stock
                        </DropdownMenuItem>
                        <DropdownMenuItem className="flex items-center gap-2">
                          <Activity className="h-4 w-4" />
                          View Movements
                        </DropdownMenuItem>
                        <DropdownMenuItem className="flex items-center gap-2">
                          <RefreshCw className="h-4 w-4" />
                          Adjust Quantity
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );

  const renderLocationsTab = () => (
    <div className="space-y-5">
      {/* Location Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input 
              placeholder="Search locations..." 
              className="pl-10 w-80"
            />
          </div>
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            Filter by Status
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button className="flex items-center gap-2" style={{ backgroundColor: 'var(--primary-color)' }}>
            <Plus className="h-4 w-4" />
            Add Location
          </Button>
          <Button variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Location Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {locationsLoading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="h-5 w-24 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    <div className="h-4 w-16 bg-gray-200 dark:bg-gray-700 rounded"></div>
                  </div>
                  <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
                  <div className="h-8 w-20 bg-gray-200 dark:bg-gray-700 rounded"></div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : locations.length === 0 ? (
          <div className="col-span-full">
            <Card>
              <CardContent className="text-center py-12">
                <Warehouse className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No locations found</h3>
                <p className="text-gray-500 dark:text-gray-400 mb-4">
                  Create your first warehouse or storage location to start managing inventory.
                </p>
                <Button className="flex items-center gap-2" style={{ backgroundColor: 'var(--primary-color)' }}>
                  <Plus className="h-4 w-4" />
                  Add Your First Location
                </Button>
              </CardContent>
            </Card>
          </div>
        ) : (
          locations.map((location) => (
            <Card key={location.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-emerald-50 dark:bg-emerald-950 rounded-lg">
                        <Warehouse className="h-5 w-5 text-emerald-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {location.name}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {location.city && location.state ? `${location.city}, ${location.state}` : 
                           location.description || 'No description'}
                        </p>
                      </div>
                    </div>
                    <Badge variant={location.isActive ? 'default' : 'secondary'}>
                      {location.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-sm text-gray-500 dark:text-gray-400">Current Stock</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        {location.currentStock}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-gray-500 dark:text-gray-400">Capacity</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">
                        {location.capacity ? location.capacity.toLocaleString() : 'Unlimited'}
                      </p>
                    </div>
                  </div>

                  {location.address && (
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      <MapPin className="h-4 w-4" />
                      <span className="truncate">{location.address}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-1">
                      <div className={`h-2 w-2 rounded-full ${location.isActive ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {location.isActive ? 'Online' : 'Offline'}
                      </span>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="flex items-center gap-2">
                          <Edit className="h-4 w-4" />
                          Edit Location
                        </DropdownMenuItem>
                        <DropdownMenuItem className="flex items-center gap-2">
                          <Package className="h-4 w-4" />
                          View Stock
                        </DropdownMenuItem>
                        <DropdownMenuItem className="flex items-center gap-2">
                          <Activity className="h-4 w-4" />
                          View Activity
                        </DropdownMenuItem>
                        <DropdownMenuItem className="flex items-center gap-2">
                          <Settings className="h-4 w-4" />
                          Settings
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 dark:bg-blue-950 rounded-lg">
                <Building2 className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Total Locations</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{locations.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-50 dark:bg-green-950 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Active Locations</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">
                  {locations.filter(l => l.isActive).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-50 dark:bg-purple-950 rounded-lg">
                <Package className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Total Stock</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">
                  {locations.reduce((sum, l) => sum + l.currentStock, 0).toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-50 dark:bg-orange-950 rounded-lg">
                <TrendingUp className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Avg Utilization</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">
                  {locations.length > 0 ? 
                    Math.round(locations.reduce((sum, l) => 
                      sum + (l.capacity ? (l.currentStock / l.capacity) * 100 : 0), 0
                    ) / locations.length) : 0}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderMovementsTab = () => (
    <div className="space-y-5">
      {/* Movement Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input 
              placeholder="Search movements..." 
              className="pl-10 w-80"
            />
          </div>
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            Filter by Type
          </Button>
          <Button variant="outline" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Date Range
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button className="flex items-center gap-2" style={{ backgroundColor: 'var(--primary-color)' }}>
            <Plus className="h-4 w-4" />
            Record Movement
          </Button>
          <Button variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Movement Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-50 dark:bg-green-950 rounded-lg">
                <TrendingUp className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Stock In</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">1,247</p>
                <p className="text-xs text-green-600">+12% from last month</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-50 dark:bg-red-950 rounded-lg">
                <TrendingDown className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Stock Out</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">892</p>
                <p className="text-xs text-red-600">-5% from last month</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 dark:bg-blue-950 rounded-lg">
                <RefreshCw className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Adjustments</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">34</p>
                <p className="text-xs text-blue-600">Manual corrections</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-50 dark:bg-purple-950 rounded-lg">
                <ArrowLeftRight className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Transfers</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">156</p>
                <p className="text-xs text-purple-600">Between locations</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Movements */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Activity className="h-5 w-5 text-emerald-600" />
              <CardTitle className="text-lg">Recent Movements</CardTitle>
            </div>
            <Badge variant="outline" className="text-sm">
              Last 30 days
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Activity className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No movements recorded</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              Stock movements will appear here once you start recording inventory changes.
            </p>
            <Button className="flex items-center gap-2" style={{ backgroundColor: 'var(--primary-color)' }}>
              <Plus className="h-4 w-4" />
              Record Your First Movement
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderAlertsTab = () => (
    <div className="space-y-5">
      {/* Alert Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input 
              placeholder="Search alerts..." 
              className="pl-10 w-80"
            />
          </div>
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            Filter by Priority
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button className="flex items-center gap-2" style={{ backgroundColor: 'var(--primary-color)' }}>
            <Settings className="h-4 w-4" />
            Alert Settings
          </Button>
          <Button variant="outline" className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4" />
            Mark All Read
          </Button>
        </div>
      </div>

      {/* Alert Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-50 dark:bg-red-950 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Critical Alerts</p>
                <p className="text-xl font-bold text-red-600">3</p>
                <p className="text-xs text-red-600">Immediate attention</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-50 dark:bg-orange-950 rounded-lg">
                <AlertCircle className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Low Stock</p>
                <p className="text-xl font-bold text-orange-600">12</p>
                <p className="text-xs text-orange-600">Need reordering</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 dark:bg-blue-950 rounded-lg">
                <Info className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Info Alerts</p>
                <p className="text-xl font-bold text-blue-600">8</p>
                <p className="text-xs text-blue-600">General notices</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-50 dark:bg-green-950 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Resolved</p>
                <p className="text-xl font-bold text-green-600">45</p>
                <p className="text-xs text-green-600">This week</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Alerts */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-emerald-600" />
              <CardTitle className="text-lg">Active Alerts</CardTitle>
            </div>
            <Badge variant="outline" className="text-sm">
              23 active
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Sample alert items */}
            {[
              {
                id: 1,
                type: 'critical',
                title: 'Out of Stock Alert',
                message: 'Wireless Headphones Pro is completely out of stock',
                product: 'Wireless Headphones Pro',
                location: 'Main Warehouse',
                timestamp: '10 minutes ago',
                priority: 'High'
              },
              {
                id: 2,
                type: 'warning',
                title: 'Low Stock Warning',
                message: 'Smart Watch Series X has only 5 units remaining',
                product: 'Smart Watch Series X',
                location: 'Main Warehouse',
                timestamp: '2 hours ago',
                priority: 'Medium'
              },
              {
                id: 3,
                type: 'critical',
                title: 'Reorder Point Reached',
                message: 'USB-C Cable 3-Pack has reached minimum stock level',
                product: 'USB-C Cable 3-Pack',
                location: 'Storage Room B',
                timestamp: '4 hours ago',
                priority: 'High'
              },
              {
                id: 4,
                type: 'info',
                title: 'Stock Threshold Approaching',
                message: 'Bluetooth Speaker stock is approaching low threshold',
                product: 'Bluetooth Speaker',
                location: 'Warehouse A',
                timestamp: '6 hours ago',
                priority: 'Low'
              },
              {
                id: 5,
                type: 'warning',
                title: 'Overstock Alert',
                message: 'Laptop Stand Premium has excessive stock levels',
                product: 'Laptop Stand Premium',
                location: 'Main Warehouse',
                timestamp: '1 day ago',
                priority: 'Medium'
              }
            ].map((alert) => (
              <div key={alert.id} className={`p-4 border-l-4 rounded-lg ${
                alert.type === 'critical' ? 'border-red-500 bg-red-50 dark:bg-red-950/20' :
                alert.type === 'warning' ? 'border-orange-500 bg-orange-50 dark:bg-orange-950/20' :
                'border-blue-500 bg-blue-50 dark:bg-blue-950/20'
              }`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className={`p-2 rounded-lg ${
                      alert.type === 'critical' ? 'bg-red-100 dark:bg-red-900' :
                      alert.type === 'warning' ? 'bg-orange-100 dark:bg-orange-900' :
                      'bg-blue-100 dark:bg-blue-900'
                    }`}>
                      {alert.type === 'critical' && <AlertTriangle className="h-4 w-4 text-red-600" />}
                      {alert.type === 'warning' && <AlertCircle className="h-4 w-4 text-orange-600" />}
                      {alert.type === 'info' && <Info className="h-4 w-4 text-blue-600" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          {alert.title}
                        </h4>
                        <Badge 
                          variant={
                            alert.priority === 'High' ? 'destructive' :
                            alert.priority === 'Medium' ? 'secondary' : 'outline'
                          }
                          className="text-xs"
                        >
                          {alert.priority} Priority
                        </Badge>
                      </div>
                      <p className="text-gray-600 dark:text-gray-300 mb-2">
                        {alert.message}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                        <span>Product: {alert.product}</span>
                        <span>Location: {alert.location}</span>
                        <span>{alert.timestamp}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="flex items-center gap-1">
                      <CheckCircle className="h-3 w-3" />
                      Resolve
                    </Button>
                    <Button variant="outline" size="sm" className="flex items-center gap-1">
                      <Eye className="h-3 w-3" />
                      View
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="flex items-center gap-2">
                          <Bell className="h-4 w-4" />
                          Snooze Alert
                        </DropdownMenuItem>
                        <DropdownMenuItem className="flex items-center gap-2">
                          <Settings className="h-4 w-4" />
                          Edit Alert Rules
                        </DropdownMenuItem>
                        <DropdownMenuItem className="flex items-center gap-2">
                          <X className="h-4 w-4" />
                          Dismiss
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* No alerts state could be shown when empty */}
          <div className="hidden text-center py-12">
            <CheckCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">All clear!</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              No active alerts at the moment. Your inventory levels are looking good.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderAnalyticsTab = () => (
    <div className="space-y-5">
      {/* Analytics Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="outline" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Last 30 Days
          </Button>
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            All Locations
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button className="flex items-center gap-2" style={{ backgroundColor: 'var(--primary-color)' }}>
            <BarChart3 className="h-4 w-4" />
            Generate Report
          </Button>
          <Button variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export Data
          </Button>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 dark:bg-blue-950 rounded-lg">
                <TrendingUp className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Inventory Turnover</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">6.2x</p>
                <p className="text-xs text-green-600">+0.4 from last period</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-50 dark:bg-purple-950 rounded-lg">
                <DollarSign className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Inventory Value</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">$247,890</p>
                <p className="text-xs text-blue-600">+5.2% this month</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-50 dark:bg-green-950 rounded-lg">
                <Target className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Fill Rate</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">94.7%</p>
                <p className="text-xs text-green-600">Above target</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-50 dark:bg-orange-950 rounded-lg">
                <Clock className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Avg Days on Hand</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">45.3</p>
                <p className="text-xs text-orange-600">-2.1 days improved</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Inventory Levels Chart */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-emerald-600" />
              Inventory Levels Over Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="text-center">
                <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500 dark:text-gray-400">Chart will display inventory trends</p>
                <p className="text-sm text-gray-400">Real-time data integration coming soon</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Top Moving Items */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-emerald-600" />
              Top Moving Items
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: 'Wireless Headphones Pro', movement: 147, percentage: 85 },
                { name: 'Smart Watch Series X', movement: 124, percentage: 72 },
                { name: 'USB-C Cable 3-Pack', movement: 98, percentage: 58 },
                { name: 'Bluetooth Speaker', movement: 76, percentage: 45 },
                { name: 'Laptop Stand Premium', movement: 52, percentage: 31 }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white">{item.name}</p>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-1">
                      <div 
                        className="bg-emerald-600 h-2 rounded-full" 
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="ml-4 text-right">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">{item.movement}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">units moved</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Stock Status Distribution */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg flex items-center gap-2">
              <PieChart className="h-5 w-5 text-emerald-600" />
              Stock Status Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { status: 'In Stock', count: 342, color: 'bg-green-500', percentage: 68 },
                { status: 'Low Stock', count: 89, color: 'bg-orange-500', percentage: 18 },
                { status: 'Out of Stock', count: 45, color: 'bg-red-500', percentage: 9 },
                { status: 'Overstock', count: 25, color: 'bg-purple-500', percentage: 5 }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">{item.status}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">{item.count}</span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">({item.percentage}%)</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Location Performance */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg flex items-center gap-2">
              <MapPin className="h-5 w-5 text-emerald-600" />
              Location Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { location: 'Main Warehouse', efficiency: 94, utilization: 78 },
                { location: 'Storage Room A', efficiency: 89, utilization: 65 },
                { location: 'Storage Room B', efficiency: 92, utilization: 82 },
                { location: 'Warehouse C', efficiency: 87, utilization: 58 }
              ].map((location, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{location.location}</span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">{location.efficiency}% efficiency</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-emerald-600 h-2 rounded-full" 
                      style={{ width: `${location.utilization}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* ABC Analysis */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg flex items-center gap-2">
              <Target className="h-5 w-5 text-emerald-600" />
              ABC Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                  <div>
                    <p className="font-semibold text-blue-900 dark:text-blue-100">Category A</p>
                    <p className="text-sm text-blue-600 dark:text-blue-300">High Value Items</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-blue-900 dark:text-blue-100">125</p>
                    <p className="text-xs text-blue-600 dark:text-blue-300">20% of items</p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                  <div>
                    <p className="font-semibold text-green-900 dark:text-green-100">Category B</p>
                    <p className="text-sm text-green-600 dark:text-green-300">Medium Value Items</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-green-900 dark:text-green-100">186</p>
                    <p className="text-xs text-green-600 dark:text-green-300">30% of items</p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">Category C</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Low Value Items</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900 dark:text-gray-100">312</p>
                    <p className="text-xs text-gray-600 dark:text-gray-300">50% of items</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-[1500px] mx-auto space-y-4 overflow-x-hidden">
      {/* Welcome Banner with Stats Indicators */}
      <div className="bg-gradient-to-r from-emerald-50 to-teal-100 dark:from-gray-800 dark:to-gray-700 rounded-lg p-5 border border-emerald-200 dark:border-gray-600 mb-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-sm">
              <Boxes className="w-8 h-8 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Inventory Management</h2>
              <p className="text-gray-600 dark:text-gray-300 mt-1">
                Monitor and manage your inventory across all locations
              </p>
            </div>
          </div>
        </div>
        
        {/* Stats Indicators inside banner */}
        {renderStatsIndicators()}
      </div>

      {/* Navigation Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-5">
        <div className="flex items-center gap-2 mb-4">
          <button 
            onClick={() => setActiveTab('overview')}
            className={cn(
              "flex items-center gap-1 px-3 py-2 rounded-lg border transition-all cursor-pointer",
              activeTab === 'overview' 
                ? "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800" 
                : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
            )}
          >
            <BarChart3 className={cn("w-4 h-4", activeTab === 'overview' ? "text-emerald-600" : "text-gray-500")} />
            <span className={cn("text-sm font-medium", activeTab === 'overview' ? "text-emerald-900 dark:text-emerald-100" : "text-gray-700 dark:text-gray-300")}>Overview</span>
          </button>
          <button 
            onClick={() => setActiveTab('stock')}
            className={cn(
              "flex items-center gap-1 px-3 py-2 rounded-lg border transition-all cursor-pointer",
              activeTab === 'stock' 
                ? "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800" 
                : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
            )}
          >
            <Package className={cn("w-4 h-4", activeTab === 'stock' ? "text-emerald-600" : "text-gray-500")} />
            <span className={cn("text-sm font-medium", activeTab === 'stock' ? "text-emerald-900 dark:text-emerald-100" : "text-gray-700 dark:text-gray-300")}>Stock</span>
          </button>
          <button 
            onClick={() => setActiveTab('locations')}
            className={cn(
              "flex items-center gap-1 px-3 py-2 rounded-lg border transition-all cursor-pointer",
              activeTab === 'locations' 
                ? "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800" 
                : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
            )}
          >
            <Warehouse className={cn("w-4 h-4", activeTab === 'locations' ? "text-emerald-600" : "text-gray-500")} />
            <span className={cn("text-sm font-medium", activeTab === 'locations' ? "text-emerald-900 dark:text-emerald-100" : "text-gray-700 dark:text-gray-300")}>Locations</span>
          </button>
          <button 
            onClick={() => setActiveTab('movements')}
            className={cn(
              "flex items-center gap-1 px-3 py-2 rounded-lg border transition-all cursor-pointer",
              activeTab === 'movements' 
                ? "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800" 
                : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
            )}
          >
            <Activity className={cn("w-4 h-4", activeTab === 'movements' ? "text-emerald-600" : "text-gray-500")} />
            <span className={cn("text-sm font-medium", activeTab === 'movements' ? "text-emerald-900 dark:text-emerald-100" : "text-gray-700 dark:text-gray-300")}>Movements</span>
          </button>
          <button 
            onClick={() => setActiveTab('alerts')}
            className={cn(
              "flex items-center gap-1 px-3 py-2 rounded-lg border transition-all cursor-pointer",
              activeTab === 'alerts' 
                ? "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800" 
                : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
            )}
          >
            <AlertTriangle className={cn("w-4 h-4", activeTab === 'alerts' ? "text-emerald-600" : "text-gray-500")} />
            <span className={cn("text-sm font-medium", activeTab === 'alerts' ? "text-emerald-900 dark:text-emerald-100" : "text-gray-700 dark:text-gray-300")}>Alerts</span>
          </button>
          <button 
            onClick={() => setActiveTab('analytics')}
            className={cn(
              "flex items-center gap-1 px-3 py-2 rounded-lg border transition-all cursor-pointer",
              activeTab === 'analytics' 
                ? "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800" 
                : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
            )}
          >
            <BarChart3 className={cn("w-4 h-4", activeTab === 'analytics' ? "text-emerald-600" : "text-gray-500")} />
            <span className={cn("text-sm font-medium", activeTab === 'analytics' ? "text-emerald-900 dark:text-emerald-100" : "text-gray-700 dark:text-gray-300")}>Analytics</span>
          </button>
        </div>

        <TabsList className="hidden">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="stock">Stock</TabsTrigger>
          <TabsTrigger value="locations">Locations</TabsTrigger>
          <TabsTrigger value="movements">Movements</TabsTrigger>
          <TabsTrigger value="alerts">Alerts</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">{renderOverviewTab()}</TabsContent>
        <TabsContent value="stock">{renderStockTab()}</TabsContent>
        <TabsContent value="locations">{renderLocationsTab()}</TabsContent>
        <TabsContent value="movements">{renderMovementsTab()}</TabsContent>
        <TabsContent value="alerts">{renderAlertsTab()}</TabsContent>
        <TabsContent value="analytics">{renderAnalyticsTab()}</TabsContent>
      </Tabs>
    </div>
  );
}