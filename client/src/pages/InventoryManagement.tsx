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
  AlertCircle
} from "lucide-react";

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
  currentStock: number;
  capacity?: number;
  isActive: boolean;
}

export default function InventoryManagement() {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch inventory dashboard stats
  const { data: stats, isLoading: statsLoading } = useQuery<InventoryStats>({
    queryKey: ['/api/inventory/dashboard/stats'],
    enabled: true
  });

  // Fetch inventory items
  const { data: items, isLoading: itemsLoading } = useQuery<InventoryItem[]>({
    queryKey: ['/api/inventory/items'],
    enabled: activeTab === "stock" || activeTab === "overview"
  });

  // Fetch inventory locations
  const { data: locations, isLoading: locationsLoading } = useQuery<InventoryLocation[]>({
    queryKey: ['/api/inventory/locations'],
    enabled: activeTab === "locations" || activeTab === "overview"
  });

  // Stats Cards Component
  const StatsCards = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5 mb-5">
      <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-700">
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-600 dark:text-blue-400 text-sm font-medium">Total Items</p>
              <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                {statsLoading ? "..." : stats?.totalItems?.toLocaleString() || "0"}
              </p>
            </div>
            <Package className="h-8 w-8 text-blue-500" />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border-red-200 dark:border-red-700">
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-600 dark:text-red-400 text-sm font-medium">Low Stock</p>
              <p className="text-2xl font-bold text-red-900 dark:text-red-100">
                {statsLoading ? "..." : stats?.lowStockItems?.toLocaleString() || "0"}
              </p>
            </div>
            <TrendingDown className="h-8 w-8 text-red-500" />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900/20 dark:to-gray-800/20 border-gray-200 dark:border-gray-700">
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">Out of Stock</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {statsLoading ? "..." : stats?.outOfStockItems?.toLocaleString() || "0"}
              </p>
            </div>
            <AlertTriangle className="h-8 w-8 text-gray-500" />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-700">
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-600 dark:text-green-400 text-sm font-medium">In Stock</p>
              <p className="text-2xl font-bold text-green-900 dark:text-green-100">
                {statsLoading ? "..." : stats?.inStockItems?.toLocaleString() || "0"}
              </p>
            </div>
            <Package2 className="h-8 w-8 text-green-500" />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border-orange-200 dark:border-orange-700">
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-600 dark:text-orange-400 text-sm font-medium">Overstock</p>
              <p className="text-2xl font-bold text-orange-900 dark:text-orange-100">
                {statsLoading ? "..." : stats?.overstockItems?.toLocaleString() || "0"}
              </p>
            </div>
            <AlertCircle className="h-8 w-8 text-orange-500" />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-700">
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-600 dark:text-purple-400 text-sm font-medium">Reorder</p>
              <p className="text-2xl font-bold text-purple-900 dark:text-purple-100">
                {statsLoading ? "..." : stats?.reorderItems?.toLocaleString() || "0"}
              </p>
            </div>
            <ShoppingCart className="h-8 w-8 text-purple-500" />
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const getStockStatusBadge = (status: string) => {
    switch (status) {
      case 'in_stock':
        return <Badge variant="default" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">In Stock</Badge>;
      case 'low_stock':
        return <Badge variant="destructive" className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300">Low Stock</Badge>;
      case 'out_of_stock':
        return <Badge variant="secondary" className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300">Out of Stock</Badge>;
      case 'overstock':
        return <Badge variant="default" className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300">Overstock</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-[1500px] mx-auto p-5">
        {/* Header */}
        <div className="mb-5">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">Inventory Management</h1>
          <p className="text-gray-600 dark:text-gray-400">Monitor and manage your inventory across all locations</p>
        </div>

        {/* Statistics Cards */}
        <StatsCards />

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-5">
          <TabsList className="grid w-full grid-cols-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="stock" className="flex items-center gap-2">
              <Package className="h-4 w-4" />
              Stock
            </TabsTrigger>
            <TabsTrigger value="locations" className="flex items-center gap-2">
              <Warehouse className="h-4 w-4" />
              Locations
            </TabsTrigger>
            <TabsTrigger value="movements" className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              Movements
            </TabsTrigger>
            <TabsTrigger value="alerts" className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              Alerts
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Analytics
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5 text-blue-600" />
                    Recent Stock Items
                  </CardTitle>
                  <CardDescription>Latest inventory items across all locations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {itemsLoading ? (
                      <div className="text-center text-gray-500 py-8">Loading inventory items...</div>
                    ) : items && items.length > 0 ? (
                      items.slice(0, 5).map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <img 
                              src={item.product.imageUrl || "/api/placeholder/40/40"} 
                              alt={item.product.name}
                              className="w-10 h-10 rounded object-cover"
                            />
                            <div>
                              <p className="font-medium">{item.product.name}</p>
                              <p className="text-sm text-gray-500">{item.location.name}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">{item.currentStock} units</p>
                            {getStockStatusBadge(item.stockStatus)}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center text-gray-500 py-8">No inventory items found</div>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Warehouse className="h-5 w-5 text-green-600" />
                    Active Locations
                  </CardTitle>
                  <CardDescription>Warehouse and storage locations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {locationsLoading ? (
                      <div className="text-center text-gray-500 py-8">Loading locations...</div>
                    ) : locations && locations.length > 0 ? (
                      locations.slice(0, 5).map((location) => (
                        <div key={location.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <MapPin className="h-5 w-5 text-blue-500" />
                            <div>
                              <p className="font-medium">{location.name}</p>
                              <p className="text-sm text-gray-500">
                                {location.city && location.state ? `${location.city}, ${location.state}` : location.description}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">{location.currentStock} items</p>
                            <p className="text-sm text-gray-500">
                              {location.capacity ? `${Math.round((location.currentStock / location.capacity) * 100)}% full` : 'No limit'}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center text-gray-500 py-8">No locations found</div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Stock Tab */}
          <TabsContent value="stock" className="space-y-5">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Stock Management</CardTitle>
                    <CardDescription>View and manage inventory levels across all locations</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input 
                        placeholder="Search products..." 
                        className="pl-10 w-64"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4 mr-2" />
                      Filter
                    </Button>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Stock
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-3 font-medium">Product</th>
                        <th className="text-left p-3 font-medium">Location</th>
                        <th className="text-left p-3 font-medium">Current Stock</th>
                        <th className="text-left p-3 font-medium">Available</th>
                        <th className="text-left p-3 font-medium">Status</th>
                        <th className="text-left p-3 font-medium">Value</th>
                        <th className="text-left p-3 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {itemsLoading ? (
                        <tr>
                          <td colSpan={7} className="text-center py-8 text-gray-500">Loading stock data...</td>
                        </tr>
                      ) : items && items.length > 0 ? (
                        items
                          .filter(item => 
                            searchQuery === "" || 
                            item.product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            item.location.name.toLowerCase().includes(searchQuery.toLowerCase())
                          )
                          .map((item) => (
                            <tr key={item.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                              <td className="p-3">
                                <div className="flex items-center gap-3">
                                  <img 
                                    src={item.product.imageUrl || "/api/placeholder/32/32"} 
                                    alt={item.product.name}
                                    className="w-8 h-8 rounded object-cover"
                                  />
                                  <div>
                                    <p className="font-medium">{item.product.name}</p>
                                    <p className="text-sm text-gray-500">{item.product.category}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="p-3">
                                <div className="flex items-center gap-2">
                                  <MapPin className="h-4 w-4 text-gray-400" />
                                  {item.location.name}
                                </div>
                              </td>
                              <td className="p-3">
                                <span className="font-medium">{item.currentStock}</span>
                                <span className="text-gray-500 text-sm ml-1">units</span>
                              </td>
                              <td className="p-3">
                                <span className="font-medium">{item.availableStock}</span>
                                <span className="text-gray-500 text-sm ml-1">available</span>
                              </td>
                              <td className="p-3">
                                {getStockStatusBadge(item.stockStatus)}
                              </td>
                              <td className="p-3">
                                <span className="font-medium">${Number(item.totalValue || 0).toFixed(2)}</span>
                              </td>
                              <td className="p-3">
                                <div className="flex items-center gap-2">
                                  <Button variant="outline" size="sm">
                                    <ArrowUpDown className="h-4 w-4" />
                                  </Button>
                                  <Button variant="outline" size="sm">
                                    Edit
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          ))
                      ) : (
                        <tr>
                          <td colSpan={7} className="text-center py-8 text-gray-500">No stock items found</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Locations Tab */}
          <TabsContent value="locations" className="space-y-5">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Storage Locations</CardTitle>
                    <CardDescription>Manage warehouse and storage locations</CardDescription>
                  </div>
                  <Button size="sm" className="bg-green-600 hover:bg-green-700">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Location
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {locationsLoading ? (
                    <div className="col-span-full text-center py-8 text-gray-500">Loading locations...</div>
                  ) : locations && locations.length > 0 ? (
                    locations.map((location) => (
                      <Card key={location.id} className="border-2">
                        <CardHeader className="pb-3">
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-lg">{location.name}</CardTitle>
                            <Badge variant={location.isActive ? "default" : "secondary"}>
                              {location.isActive ? "Active" : "Inactive"}
                            </Badge>
                          </div>
                          {location.description && (
                            <CardDescription>{location.description}</CardDescription>
                          )}
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {location.address && (
                              <div className="flex items-center gap-2 text-sm">
                                <MapPin className="h-4 w-4 text-gray-400" />
                                <span>{location.address}</span>
                              </div>
                            )}
                            {location.city && location.state && (
                              <div className="flex items-center gap-2 text-sm">
                                <span className="text-gray-600">{location.city}, {location.state}</span>
                              </div>
                            )}
                            <div className="grid grid-cols-2 gap-3 pt-3 border-t">
                              <div>
                                <p className="text-sm text-gray-500">Current Stock</p>
                                <p className="font-semibold">{location.currentStock}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Capacity</p>
                                <p className="font-semibold">
                                  {location.capacity ? location.capacity.toLocaleString() : "Unlimited"}
                                </p>
                              </div>
                            </div>
                            {location.capacity && (
                              <div className="pt-2">
                                <div className="flex justify-between text-sm mb-1">
                                  <span>Utilization</span>
                                  <span>{Math.round((location.currentStock / location.capacity) * 100)}%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div 
                                    className="bg-blue-600 h-2 rounded-full" 
                                    style={{ width: `${Math.min((location.currentStock / location.capacity) * 100, 100)}%` }}
                                  ></div>
                                </div>
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  ) : (
                    <div className="col-span-full text-center py-8 text-gray-500">No locations found</div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Movements Tab */}
          <TabsContent value="movements" className="space-y-5">
            <Card>
              <CardHeader>
                <CardTitle>Stock Movements</CardTitle>
                <CardDescription>Track all inventory movements and changes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-gray-500">
                  <Activity className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>Stock movements tracking will be displayed here</p>
                  <p className="text-sm">Coming soon - full movement history and tracking</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Alerts Tab */}
          <TabsContent value="alerts" className="space-y-5">
            <Card>
              <CardHeader>
                <CardTitle>Inventory Alerts</CardTitle>
                <CardDescription>Monitor low stock, overstock, and other inventory alerts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-gray-500">
                  <AlertTriangle className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>Inventory alerts system will be displayed here</p>
                  <p className="text-sm">Coming soon - real-time inventory alerts and notifications</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-5">
            <Card>
              <CardHeader>
                <CardTitle>Inventory Analytics</CardTitle>
                <CardDescription>Detailed analytics and insights for inventory performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-gray-500">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>Inventory analytics dashboard will be displayed here</p>
                  <p className="text-sm">Coming soon - comprehensive analytics and reporting</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}