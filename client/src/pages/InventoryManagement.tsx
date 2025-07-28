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

  const renderStatsCards = () => {
    if (statsLoading) {
      return (
        <div className="grid grid-cols-6 gap-4 mb-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-4">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
                <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      );
    }

    const statsCards = [
      {
        title: 'Total Items',
        value: stats?.totalItems || 0,
        icon: Package,
        color: 'text-blue-600',
        bgColor: 'bg-blue-50 dark:bg-blue-950',
      },
      {
        title: 'Low Stock',
        value: stats?.lowStockItems || 0,
        icon: TrendingDown,
        color: 'text-orange-600',
        bgColor: 'bg-orange-50 dark:bg-orange-950',
      },
      {
        title: 'Out of Stock',
        value: stats?.outOfStockItems || 0,
        icon: AlertTriangle,
        color: 'text-red-600',
        bgColor: 'bg-red-50 dark:bg-red-950',
      },
      {
        title: 'In Stock',
        value: stats?.inStockItems || 0,
        icon: CheckCircle,
        color: 'text-green-600',
        bgColor: 'bg-green-50 dark:bg-green-950',
      },
      {
        title: 'Overstock',
        value: stats?.overstockItems || 0,
        icon: AlertCircle,
        color: 'text-purple-600',
        bgColor: 'bg-purple-50 dark:bg-purple-950',
      },
      {
        title: 'Reorder',
        value: stats?.reorderItems || 0,
        icon: ShoppingCart,
        color: 'text-indigo-600',
        bgColor: 'bg-indigo-50 dark:bg-indigo-950',
      },
    ];

    return (
      <div className="grid grid-cols-6 gap-4 mb-6">
        {statsCards.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <div className={cn("p-2 rounded-lg", stat.bgColor)}>
                    <IconComponent className={cn("h-5 w-5", stat.color)} />
                  </div>
                </div>
              </CardContent>
            </Card>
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
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-blue-50 dark:bg-blue-950 rounded-lg">
          <Boxes className="h-6 w-6 text-blue-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">Inventory Management</h1>
          <p className="text-muted-foreground">Monitor and manage your inventory across all locations</p>
        </div>
      </div>

      {/* Stats Cards */}
      {renderStatsCards()}

      {/* Navigation Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview" className="flex items-center space-x-2">
            <BarChart3 className="h-4 w-4" />
            <span>Overview</span>
          </TabsTrigger>
          <TabsTrigger value="stock" className="flex items-center space-x-2">
            <Package className="h-4 w-4" />
            <span>Stock</span>
          </TabsTrigger>
          <TabsTrigger value="locations" className="flex items-center space-x-2">
            <Warehouse className="h-4 w-4" />
            <span>Locations</span>
          </TabsTrigger>
          <TabsTrigger value="movements" className="flex items-center space-x-2">
            <Activity className="h-4 w-4" />
            <span>Movements</span>
          </TabsTrigger>
          <TabsTrigger value="alerts" className="flex items-center space-x-2">
            <AlertTriangle className="h-4 w-4" />
            <span>Alerts</span>
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center space-x-2">
            <BarChart3 className="h-4 w-4" />
            <span>Analytics</span>
          </TabsTrigger>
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