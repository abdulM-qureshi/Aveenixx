import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Package, 
  Warehouse, 
  TrendingDown, 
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
  XCircle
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
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Stock Management</CardTitle>
          <CardDescription>Manage inventory stock levels and status</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Stock management features coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );

  const renderLocationsTab = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Location Management</CardTitle>
          <CardDescription>Manage warehouse and storage locations</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Location management features coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );

  const renderMovementsTab = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Stock Movements</CardTitle>
          <CardDescription>Track inventory movements and transfers</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Movement tracking features coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );

  const renderAlertsTab = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Inventory Alerts</CardTitle>
          <CardDescription>Monitor low stock and reorder alerts</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Alert management features coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );

  const renderAnalyticsTab = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Inventory Analytics</CardTitle>
          <CardDescription>Analyze inventory performance and trends</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Analytics features coming soon...</p>
        </CardContent>
      </Card>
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
          <div className="flex items-center gap-1 bg-white dark:bg-gray-800 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700">
            <BarChart3 className="w-4 h-4 text-emerald-600" />
            <span className="text-sm font-medium">Overview</span>
          </div>
          <div className="flex items-center gap-1 bg-white dark:bg-gray-800 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700">
            <Package className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium">Stock</span>
          </div>
          <div className="flex items-center gap-1 bg-white dark:bg-gray-800 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700">
            <Warehouse className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium">Locations</span>
          </div>
          <div className="flex items-center gap-1 bg-white dark:bg-gray-800 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700">
            <Activity className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium">Movements</span>
          </div>
          <div className="flex items-center gap-1 bg-white dark:bg-gray-800 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700">
            <AlertTriangle className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium">Alerts</span>
          </div>
          <div className="flex items-center gap-1 bg-white dark:bg-gray-800 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700">
            <BarChart3 className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium">Analytics</span>
          </div>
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