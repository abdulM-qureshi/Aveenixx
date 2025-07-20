import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  Grid3X3, 
  List, 
  Filter, 
  Plus,
  Smartphone,
  Shirt,
  Home,
  Heart,
  Dumbbell,
  Car,
  Book,
  Baby,
  Watch,
  PawPrint,
  Briefcase,
  Palette,
  Coffee,
  Luggage,
  Music,
  Settings,
  Gem,
  Gift,
  Hammer,
  Monitor
} from "lucide-react";
import MainEcommerceLayout from "@/components/layout/MainEcommerceLayout";

interface UnifiedCategory {
  id: string;
  name: string;
  description: string;
  icon: any;
  productCount: number;
  subcategories: string[];
  platforms: {
    amazon: boolean;
    aliexpress: boolean;
    aveenix: boolean;
  };
  trending: boolean;
  featured: boolean;
}

export default function CategoriesAll() {
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedPlatform, setSelectedPlatform] = useState<'all' | 'amazon' | 'aliexpress' | 'aveenix'>('all');
  const [sortBy, setSortBy] = useState<'name' | 'popularity' | 'count'>('popularity');

  const unifiedCategories: UnifiedCategory[] = [
    {
      id: "electronics-tech",
      name: "Electronics & Tech",
      description: "Smartphones, laptops, gaming gear, and smart home devices",
      icon: Smartphone,
      productCount: 125780,
      subcategories: ["Smartphones", "Laptops", "Gaming", "Smart Home", "Audio", "Cameras"],
      platforms: { amazon: true, aliexpress: true, aveenix: true },
      trending: true,
      featured: true
    },
    {
      id: "fashion-apparel",
      name: "Fashion & Apparel",
      description: "Men's, women's, and kids' clothing, shoes, and accessories",
      icon: Shirt,
      productCount: 89450,
      subcategories: ["Men's Clothing", "Women's Clothing", "Kids Fashion", "Shoes", "Accessories", "Bags"],
      platforms: { amazon: true, aliexpress: true, aveenix: true },
      trending: true,
      featured: true
    },
    {
      id: "home-garden",
      name: "Home & Garden",
      description: "Furniture, decor, kitchen essentials, and outdoor living",
      icon: Home,
      productCount: 67320,
      subcategories: ["Furniture", "Home Decor", "Kitchen", "Outdoor", "Tools", "Storage"],
      platforms: { amazon: true, aliexpress: true, aveenix: true },
      trending: false,
      featured: true
    },
    {
      id: "health-beauty",
      name: "Health & Beauty",
      description: "Skincare, makeup, vitamins, and personal care products",
      icon: Heart,
      productCount: 54890,
      subcategories: ["Skincare", "Makeup", "Hair Care", "Vitamins", "Personal Care", "Fragrances"],
      platforms: { amazon: true, aliexpress: true, aveenix: true },
      trending: true,
      featured: false
    },
    {
      id: "sports-outdoors",
      name: "Sports & Outdoors",
      description: "Fitness equipment, camping gear, and athletic wear",
      icon: Dumbbell,
      productCount: 43210,
      subcategories: ["Fitness", "Camping", "Sports Equipment", "Activewear", "Water Sports", "Winter Sports"],
      platforms: { amazon: true, aliexpress: true, aveenix: true },
      trending: false,
      featured: true
    },
    {
      id: "automotive",
      name: "Automotive",
      description: "Car parts, accessories, tools, and maintenance products",
      icon: Car,
      productCount: 38760,
      subcategories: ["Car Parts", "Accessories", "Tools", "Car Care", "Motorcycle", "RV & Campers"],
      platforms: { amazon: true, aliexpress: true, aveenix: false },
      trending: false,
      featured: false
    },
    {
      id: "books-media",
      name: "Books & Media",
      description: "Books, movies, music, and digital entertainment",
      icon: Book,
      productCount: 32540,
      subcategories: ["Books", "Movies", "Music", "Games", "Magazines", "Audiobooks"],
      platforms: { amazon: true, aliexpress: false, aveenix: true },
      trending: false,
      featured: false
    },
    {
      id: "toys-baby",
      name: "Toys & Baby",
      description: "Children's toys, baby products, and educational items",
      icon: Baby,
      productCount: 29870,
      subcategories: ["Baby Products", "Toys", "Educational", "Kids Electronics", "Nursery", "Strollers"],
      platforms: { amazon: true, aliexpress: true, aveenix: true },
      trending: true,
      featured: true
    },
    {
      id: "jewelry-watches",
      name: "Jewelry & Watches",
      description: "Fine jewelry, fashion accessories, and timepieces",
      icon: Watch,
      productCount: 25690,
      subcategories: ["Fine Jewelry", "Fashion Jewelry", "Watches", "Wedding", "Men's Jewelry", "Gemstones"],
      platforms: { amazon: true, aliexpress: true, aveenix: true },
      trending: false,
      featured: false
    },
    {
      id: "pet-supplies",
      name: "Pet Supplies",
      description: "Food, toys, health products, and accessories for pets",
      icon: PawPrint,
      productCount: 22180,
      subcategories: ["Dog Supplies", "Cat Supplies", "Pet Food", "Pet Health", "Aquarium", "Small Pets"],
      platforms: { amazon: true, aliexpress: true, aveenix: true },
      trending: true,
      featured: false
    },
    {
      id: "office-business",
      name: "Office & Business",
      description: "Office supplies, furniture, and business equipment",
      icon: Briefcase,
      productCount: 19450,
      subcategories: ["Office Supplies", "Office Furniture", "Business Equipment", "Stationery", "Filing", "Presentation"],
      platforms: { amazon: true, aliexpress: true, aveenix: false },
      trending: false,
      featured: false
    },
    {
      id: "arts-crafts",
      name: "Arts & Crafts",
      description: "Art supplies, crafting materials, and DIY projects",
      icon: Palette,
      productCount: 17320,
      subcategories: ["Art Supplies", "Crafting", "DIY", "Sewing", "Knitting", "Scrapbooking"],
      platforms: { amazon: true, aliexpress: true, aveenix: true },
      trending: false,
      featured: false
    },
    {
      id: "food-grocery",
      name: "Food & Grocery",
      description: "Snacks, beverages, and specialty food items",
      icon: Coffee,
      productCount: 15890,
      subcategories: ["Snacks", "Beverages", "Specialty Foods", "Organic", "International", "Pantry"],
      platforms: { amazon: true, aliexpress: false, aveenix: true },
      trending: true,
      featured: false
    },
    {
      id: "travel-luggage",
      name: "Travel & Luggage",
      description: "Travel bags, accessories, and travel essentials",
      icon: Luggage,
      productCount: 14230,
      subcategories: ["Luggage", "Travel Accessories", "Travel Gear", "Backpacks", "Travel Electronics", "Maps"],
      platforms: { amazon: true, aliexpress: true, aveenix: true },
      trending: false,
      featured: false
    },
    {
      id: "musical-instruments",
      name: "Musical Instruments",
      description: "Instruments, audio equipment, and music accessories",
      icon: Music,
      productCount: 12670,
      subcategories: ["Guitars", "Keyboards", "Audio Equipment", "Accessories", "Recording", "DJ Equipment"],
      platforms: { amazon: true, aliexpress: true, aveenix: true },
      trending: false,
      featured: false
    },
    {
      id: "industrial-scientific",
      name: "Industrial & Scientific",
      description: "Laboratory equipment and industrial supplies",
      icon: Settings,
      productCount: 11540,
      subcategories: ["Lab Equipment", "Industrial Supplies", "Safety", "Measurement", "Test Equipment", "Research"],
      platforms: { amazon: true, aliexpress: true, aveenix: false },
      trending: false,
      featured: false
    },
    {
      id: "collectibles-antiques",
      name: "Collectibles & Antiques",
      description: "Coins, art, vintage items, and collectible memorabilia",
      icon: Gem,
      productCount: 9870,
      subcategories: ["Coins", "Art", "Vintage", "Memorabilia", "Trading Cards", "Stamps"],
      platforms: { amazon: true, aliexpress: false, aveenix: true },
      trending: false,
      featured: false
    },
    {
      id: "gift-cards-services",
      name: "Gift Cards & Services",
      description: "Digital products, gift cards, and service subscriptions",
      icon: Gift,
      productCount: 8760,
      subcategories: ["Gift Cards", "Digital Products", "Subscriptions", "Services", "Software", "Online Courses"],
      platforms: { amazon: true, aliexpress: false, aveenix: true },
      trending: true,
      featured: false
    },
    {
      id: "handmade-custom",
      name: "Handmade & Custom",
      description: "AVEENIX native creator products and custom items",
      icon: Hammer,
      productCount: 6540,
      subcategories: ["Handmade", "Custom Products", "Personalized", "Artisan", "Local Creators", "One-of-a-kind"],
      platforms: { amazon: false, aliexpress: false, aveenix: true },
      trending: true,
      featured: true
    },
    {
      id: "digital-products",
      name: "Digital Products",
      description: "Software, templates, courses, and digital downloads",
      icon: Monitor,
      productCount: 4320,
      subcategories: ["Software", "Templates", "Courses", "eBooks", "Stock Photos", "Digital Tools"],
      platforms: { amazon: false, aliexpress: false, aveenix: true },
      trending: true,
      featured: true
    }
  ];

  const filteredCategories = unifiedCategories.filter(category => {
    const matchesSearch = category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         category.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesPlatform = selectedPlatform === 'all' || 
                           category.platforms[selectedPlatform as keyof typeof category.platforms];
    
    return matchesSearch && matchesPlatform;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'count':
        return b.productCount - a.productCount;
      case 'popularity':
      default:
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.productCount - a.productCount;
    }
  });

  const getPlatformBadges = (platforms: UnifiedCategory['platforms']) => {
    const badges = [];
    if (platforms.amazon) badges.push({ name: 'Amazon', color: 'bg-orange-100 text-orange-800' });
    if (platforms.aliexpress) badges.push({ name: 'AliExpress', color: 'bg-red-100 text-red-800' });
    if (platforms.aveenix) badges.push({ name: 'AVEENIX', color: 'bg-yellow-100 text-yellow-800' });
    return badges;
  };

  const totalProducts = filteredCategories.reduce((sum, cat) => sum + cat.productCount, 0);
  const totalCategories = filteredCategories.length;

  return (
    <MainEcommerceLayout subtitle="All Categories">
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Unified Category System
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Browse {totalProducts.toLocaleString()} products across {totalCategories} categories from Amazon, AliExpress & AVEENIX
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Search categories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 h-12 text-gray-900 bg-white"
              />
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {/* Controls */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div className="flex items-center gap-4">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid3X3 className="h-4 w-4 mr-2" />
                Grid
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4 mr-2" />
                List
              </Button>
            </div>

            <div className="flex items-center gap-4">
              <select
                value={selectedPlatform}
                onChange={(e) => setSelectedPlatform(e.target.value as any)}
                className="px-3 py-2 border rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="all">All Platforms</option>
                <option value="amazon">Amazon</option>
                <option value="aliexpress">AliExpress</option>
                <option value="aveenix">AVEENIX</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-2 border rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="popularity">Popularity</option>
                <option value="name">Name A-Z</option>
                <option value="count">Product Count</option>
              </select>
            </div>
          </div>

          {/* Platform Stats */}
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-blue-600">{totalCategories}</div>
                <div className="text-sm text-gray-600">Total Categories</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-orange-600">
                  {unifiedCategories.filter(c => c.platforms.amazon).length}
                </div>
                <div className="text-sm text-gray-600">Amazon Categories</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-red-600">
                  {unifiedCategories.filter(c => c.platforms.aliexpress).length}
                </div>
                <div className="text-sm text-gray-600">AliExpress Categories</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-yellow-600">
                  {unifiedCategories.filter(c => c.platforms.aveenix).length}
                </div>
                <div className="text-sm text-gray-600">AVEENIX Native</div>
              </CardContent>
            </Card>
          </div>

          {/* Categories Grid/List */}
          <div className={viewMode === 'grid' ? 'grid lg:grid-cols-3 md:grid-cols-2 gap-6' : 'space-y-4'}>
            {filteredCategories.map((category) => (
              <Card key={category.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <category.icon className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <CardTitle className="text-lg flex items-center gap-2">
                          {category.name}
                          {category.trending && (
                            <Badge variant="secondary" className="text-xs">
                              Trending
                            </Badge>
                          )}
                          {category.featured && (
                            <Badge className="text-xs bg-yellow-100 text-yellow-800">
                              Featured
                            </Badge>
                          )}
                        </CardTitle>
                        <CardDescription>{category.description}</CardDescription>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Products:</span>
                      <span className="font-semibold">{category.productCount.toLocaleString()}</span>
                    </div>

                    {/* Platform Badges */}
                    <div className="flex flex-wrap gap-2">
                      {getPlatformBadges(category.platforms).map((badge) => (
                        <Badge key={badge.name} className={badge.color}>
                          {badge.name}
                        </Badge>
                      ))}
                    </div>

                    {/* Subcategories */}
                    <div>
                      <h4 className="text-sm font-medium mb-2">Subcategories:</h4>
                      <div className="flex flex-wrap gap-1">
                        {category.subcategories.slice(0, 4).map((sub) => (
                          <Badge key={sub} variant="outline" className="text-xs">
                            {sub}
                          </Badge>
                        ))}
                        {category.subcategories.length > 4 && (
                          <Badge variant="outline" className="text-xs">
                            +{category.subcategories.length - 4} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    <Button className="w-full" variant="outline">
                      Browse Category
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredCategories.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search className="h-12 w-12 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                No categories found
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Try adjusting your search terms or filters
              </p>
            </div>
          )}
        </div>
      </div>
    </MainEcommerceLayout>
  );
}