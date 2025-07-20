import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import MainEcommerceLayout from "@/components/layout/MainEcommerceLayout";
import { 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  TrendingUp, 
  Package,
  Star,
  Globe,
  Database,
  Filter,
  ArrowUpDown,
  ExternalLink,
  Tag,
  BarChart3,
  Settings,
  Target,
  Layers
} from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

interface UnifiedCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
  icon: string;
  image: string;
  parentId: number | null;
  level: number;
  sortOrder: number;
  isActive: boolean;
  isHot: boolean;
  isFeatured: boolean;
  productCount: number;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  createdAt: string;
  updatedAt: string;
  mappings?: CategoryMapping[];
  children?: UnifiedCategory[];
}

interface CategoryMapping {
  id: number;
  platform: string;
  platformCategoryId: string;
  platformCategoryName: string;
  platformCategoryPath: string;
  isActive: boolean;
}

interface CategoryStats {
  totalCategories: number;
  mainCategories: number;
  subcategories: number;
  activeCategories: number;
  hotCategories: number;
  featuredCategories: number;
}

export default function CategoryManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<UnifiedCategory | null>(null);
  const queryClient = useQueryClient();

  // Fetch categories
  const { data: categories = [], isLoading: categoriesLoading } = useQuery({
    queryKey: ["/api/categories"],
    queryFn: async () => {
      const response = await fetch("/api/categories");
      if (!response.ok) throw new Error("Failed to fetch categories");
      return response.json();
    }
  });

  // Fetch category statistics
  const { data: stats } = useQuery({
    queryKey: ["/api/categories/stats"],
    queryFn: async () => {
      const response = await fetch("/api/categories/stats");
      if (!response.ok) throw new Error("Failed to fetch stats");
      return response.json();
    }
  });

  // Platform Integration Data
  const platformIntegrations = [
    {
      platform: "Amazon",
      totalCategories: 30000,
      mappedCategories: 2850,
      coverage: 95,
      status: "active",
      lastSync: "2025-01-20T10:30:00Z"
    },
    {
      platform: "AliExpress", 
      totalCategories: 5000,
      mappedCategories: 4750,
      coverage: 95,
      status: "active",
      lastSync: "2025-01-20T09:15:00Z"
    },
    {
      platform: "eBay",
      totalCategories: 15000,
      mappedCategories: 12000,
      coverage: 80,
      status: "active",
      lastSync: "2025-01-20T08:45:00Z"
    },
    {
      platform: "Shopify",
      totalCategories: 1000,
      mappedCategories: 950,
      coverage: 95,
      status: "active", 
      lastSync: "2025-01-20T11:00:00Z"
    }
  ];

  const filteredCategories = categories.filter((category: UnifiedCategory) => {
    const matchesSearch = category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         category.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLevel = selectedLevel === "all" || category.level.toString() === selectedLevel;
    return matchesSearch && matchesLevel;
  });

  const getLevelColor = (level: number) => {
    switch (level) {
      case 1: return "bg-blue-100 text-blue-800";
      case 2: return "bg-green-100 text-green-800";
      case 3: return "bg-purple-100 text-purple-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getPlatformBadgeColor = (platform: string) => {
    switch (platform.toLowerCase()) {
      case "amazon": return "bg-orange-100 text-orange-800";
      case "aliexpress": return "bg-red-100 text-red-800";
      case "ebay": return "bg-yellow-100 text-yellow-800";
      case "shopify": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <MainEcommerceLayout 
      subtitle="Category Management"
      hideEcommerceActions={true}
    >
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Unified Category System
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Manage AVEENIX's unified category system with platform mappings
            </p>
          </div>

          {/* Statistics Cards */}
          {stats && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
              <Card>
                <CardContent className="p-4 text-center">
                  <Database className="h-6 w-6 mx-auto mb-2 text-blue-500" />
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalCategories}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Total Categories</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Layers className="h-6 w-6 mx-auto mb-2 text-green-500" />
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.mainCategories}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Main Categories</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Package className="h-6 w-6 mx-auto mb-2 text-purple-500" />
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.subcategories}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Subcategories</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <TrendingUp className="h-6 w-6 mx-auto mb-2 text-orange-500" />
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.hotCategories}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Hot Categories</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Star className="h-6 w-6 mx-auto mb-2 text-yellow-500" />
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.featuredCategories}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Featured</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Target className="h-6 w-6 mx-auto mb-2 text-green-600" />
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.activeCategories}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Active</div>
                </CardContent>
              </Card>
            </div>
          )}

          <Tabs defaultValue="categories" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="categories">Categories</TabsTrigger>
              <TabsTrigger value="platforms">Platform Mappings</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            {/* Categories Tab */}
            <TabsContent value="categories" className="space-y-6">
              {/* Search and Filters */}
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <Input
                    placeholder="Search categories..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <select 
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="px-3 py-2 border rounded-lg"
                >
                  <option value="all">All Levels</option>
                  <option value="1">Level 1 (Main)</option>
                  <option value="2">Level 2 (Sub)</option>
                  <option value="3">Level 3 (Sub-sub)</option>
                </select>
                <Button
                  onClick={() => setShowCreateForm(!showCreateForm)}
                  className="bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-black font-semibold"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Category
                </Button>
              </div>

              {/* Categories List */}
              <div className="grid gap-4">
                {categoriesLoading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-500 mx-auto"></div>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">Loading categories...</p>
                  </div>
                ) : filteredCategories.length === 0 ? (
                  <Card>
                    <CardContent className="p-8 text-center">
                      <Database className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No categories found</h3>
                      <p className="text-gray-600 dark:text-gray-400">Try adjusting your search or filters</p>
                    </CardContent>
                  </Card>
                ) : (
                  filteredCategories.map((category: UnifiedCategory) => (
                    <Card key={category.id} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <div className="text-2xl">{category.icon}</div>
                              <div>
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                  {category.name}
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                  /{category.slug}
                                </p>
                              </div>
                            </div>
                            
                            <p className="text-gray-600 dark:text-gray-300 mb-3">
                              {category.description}
                            </p>
                            
                            <div className="flex flex-wrap gap-2">
                              <Badge className={getLevelColor(category.level)}>
                                Level {category.level}
                              </Badge>
                              {category.isHot && (
                                <Badge className="bg-red-100 text-red-800">
                                  🔥 Hot
                                </Badge>
                              )}
                              {category.isFeatured && (
                                <Badge className="bg-yellow-100 text-yellow-800">
                                  ⭐ Featured
                                </Badge>
                              )}
                              <Badge variant="outline">
                                {category.productCount} products
                              </Badge>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-2 ml-4">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </TabsContent>

            {/* Platform Mappings Tab */}
            <TabsContent value="platforms" className="space-y-6">
              <div className="grid gap-6">
                {platformIntegrations.map((platform, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Globe className="h-6 w-6 text-blue-500" />
                          <span>{platform.platform} Integration</span>
                          <Badge className={getPlatformBadgeColor(platform.platform)}>
                            {platform.status}
                          </Badge>
                        </div>
                        <Button variant="outline" size="sm">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          View Mappings
                        </Button>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-gray-900 dark:text-white">
                            {platform.totalCategories.toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            Total Categories
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-green-600">
                            {platform.mappedCategories.toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            Mapped
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">
                            {platform.coverage}%
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            Coverage
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            Last Sync
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            {new Date(platform.lastSync).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="mb-4">
                        <div className="flex justify-between mb-2">
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            Mapping Progress
                          </span>
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {platform.coverage}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full"
                            style={{ width: `${platform.coverage}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Settings className="h-4 w-4 mr-2" />
                          Configure
                        </Button>
                        <Button variant="outline" size="sm">
                          <Database className="h-4 w-4 mr-2" />
                          Sync Now
                        </Button>
                        <Button variant="outline" size="sm">
                          <BarChart3 className="h-4 w-4 mr-2" />
                          View Analytics
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Category Performance */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <TrendingUp className="h-5 w-5 text-green-500" />
                      <span>Top Performing Categories</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { name: "Electronics", products: 1245, growth: "+15%" },
                        { name: "Fashion", products: 987, growth: "+12%" },
                        { name: "Home & Garden", products: 756, growth: "+8%" },
                        { name: "Sports", products: 543, growth: "+22%" },
                        { name: "Beauty", products: 432, growth: "+18%" }
                      ].map((cat, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <div>
                            <div className="font-medium text-gray-900 dark:text-white">{cat.name}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                              {cat.products} products
                            </div>
                          </div>
                          <Badge className="bg-green-100 text-green-800">
                            {cat.growth}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Platform Distribution */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <BarChart3 className="h-5 w-5 text-blue-500" />
                      <span>Platform Distribution</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {platformIntegrations.map((platform, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <Badge className={getPlatformBadgeColor(platform.platform)}>
                              {platform.platform}
                            </Badge>
                            <span className="font-medium text-gray-900 dark:text-white">
                              {platform.mappedCategories.toLocaleString()}
                            </span>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium text-gray-900 dark:text-white">
                              {platform.coverage}%
                            </div>
                            <div className="text-xs text-gray-600 dark:text-gray-400">
                              coverage
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}