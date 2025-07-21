import { useQuery } from "@tanstack/react-query";
import { useState, useEffect, useMemo } from "react";
import { ChevronDown, Grid, List, Filter, SortAsc, Search, Clock, Flame, Star, TrendingUp, Users, Zap, Eye, ShoppingBag, Timer, Percent } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Link } from "wouter";
import MainEcommerceLayout from "@/components/layout/MainEcommerceLayout";

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  badge?: string;
  category: string;
  brand: string;
  inStock: boolean;
}

// Comprehensive product data for all categories
const allProducts: Product[] = [
  // Electronics
  {
    id: "1",
    name: "Wireless Bluetooth Headphones",
    price: 89.99,
    originalPrice: 129.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
    rating: 4.5,
    reviews: 234,
    badge: "Best Seller",
    category: "Electronics",
    brand: "TechSound",
    inStock: true
  },
  {
    id: "2",
    name: "Smart Fitness Watch",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
    rating: 4.3,
    reviews: 156,
    badge: "New",
    category: "Electronics",
    brand: "FitTech",
    inStock: true
  },
  {
    id: "3",
    name: "Smartphone 128GB",
    price: 699.99,
    originalPrice: 799.99,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
    rating: 4.6,
    reviews: 892,
    badge: "Sale",
    category: "Electronics",
    brand: "TechPhone",
    inStock: true
  },
  {
    id: "4",
    name: "Wireless Gaming Mouse",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop",
    rating: 4.4,
    reviews: 167,
    category: "Electronics",
    brand: "GameGear",
    inStock: true
  },
  {
    id: "5",
    name: "4K Webcam",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=300&fit=crop",
    rating: 4.2,
    reviews: 89,
    badge: "New",
    category: "Electronics",
    brand: "ClearView",
    inStock: true
  },
  {
    id: "6",
    name: "Mechanical Keyboard",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=300&fit=crop",
    rating: 4.7,
    reviews: 234,
    category: "Electronics",
    brand: "KeyMaster",
    inStock: false
  },

  // Furniture
  {
    id: "7",
    name: "Ergonomic Office Chair",
    price: 299.99,
    originalPrice: 399.99,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
    rating: 4.7,
    reviews: 89,
    badge: "Sale",
    category: "Furniture",
    brand: "ComfortSeating",
    inStock: true
  },
  {
    id: "8",
    name: "Modern Dining Table",
    price: 549.99,
    image: "https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=300&fit=crop",
    rating: 4.5,
    reviews: 67,
    category: "Furniture",
    brand: "HomeStyle",
    inStock: true
  },
  {
    id: "9",
    name: "Leather Sofa Set",
    price: 899.99,
    originalPrice: 1199.99,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop",
    rating: 4.8,
    reviews: 142,
    badge: "Best Seller",
    category: "Furniture",
    brand: "LuxSeating",
    inStock: true
  },
  {
    id: "10",
    name: "Wooden Bookshelf",
    price: 189.99,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
    rating: 4.3,
    reviews: 56,
    category: "Furniture",
    brand: "WoodCraft",
    inStock: true
  },

  // Kitchen
  {
    id: "11",
    name: "Premium Coffee Maker",
    price: 159.99,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop",
    rating: 4.6,
    reviews: 312,
    badge: "Best Seller",
    category: "Kitchen",
    brand: "BrewMaster",
    inStock: true
  },
  {
    id: "12",
    name: "Stainless Steel Cookware Set",
    price: 249.99,
    originalPrice: 329.99,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
    rating: 4.4,
    reviews: 178,
    badge: "Sale",
    category: "Kitchen",
    brand: "ChefPro",
    inStock: true
  },
  {
    id: "13",
    name: "Smart Air Fryer",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1574781330855-d0db8cc6a79c?w=400&h=300&fit=crop",
    rating: 4.7,
    reviews: 234,
    badge: "New",
    category: "Kitchen",
    brand: "SmartCook",
    inStock: true
  },
  {
    id: "14",
    name: "Knife Set Professional",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1594736797933-d0ca8ba8e2b4?w=400&h=300&fit=crop",
    rating: 4.5,
    reviews: 156,
    category: "Kitchen",
    brand: "SharpEdge",
    inStock: true
  },

  // Clothing
  {
    id: "15",
    name: "Premium Cotton T-Shirt",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop",
    rating: 4.3,
    reviews: 89,
    category: "Clothing",
    brand: "CottonCraft",
    inStock: true
  },
  {
    id: "16",
    name: "Denim Jeans Classic",
    price: 79.99,
    originalPrice: 99.99,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=300&fit=crop",
    rating: 4.4,
    reviews: 234,
    badge: "Sale",
    category: "Clothing",
    brand: "DenimWorks",
    inStock: true
  },
  {
    id: "17",
    name: "Winter Jacket Waterproof",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop",
    rating: 4.6,
    reviews: 167,
    badge: "New",
    category: "Clothing",
    brand: "OutdoorGear",
    inStock: true
  },
  {
    id: "18",
    name: "Running Sneakers",
    price: 119.99,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop",
    rating: 4.5,
    reviews: 312,
    badge: "Best Seller",
    category: "Clothing",
    brand: "SportStep",
    inStock: true
  },

  // Sports
  {
    id: "19",
    name: "Yoga Mat Premium",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1588286840104-8957b019727f?w=400&h=300&fit=crop",
    rating: 4.4,
    reviews: 178,
    category: "Sports",
    brand: "YogaLife",
    inStock: true
  },
  {
    id: "20",
    name: "Dumbbell Set Adjustable",
    price: 199.99,
    originalPrice: 249.99,
    image: "https://images.unsplash.com/photo-1571019613914-85e90c41d53e?w=400&h=300&fit=crop",
    rating: 4.7,
    reviews: 89,
    badge: "Sale",
    category: "Sports",
    brand: "FitStrong",
    inStock: true
  },
  {
    id: "21",
    name: "Tennis Racket Pro",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=400&h=300&fit=crop",
    rating: 4.6,
    reviews: 134,
    badge: "New",
    category: "Sports",
    brand: "TennisAce",
    inStock: true
  },
  {
    id: "22",
    name: "Basketball Official Size",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=400&h=300&fit=crop",
    rating: 4.3,
    reviews: 67,
    category: "Sports",
    brand: "CourtKing",
    inStock: true
  },

  // Books
  {
    id: "23",
    name: "Web Development Complete Guide",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=300&fit=crop",
    rating: 4.8,
    reviews: 456,
    badge: "Best Seller",
    category: "Books",
    brand: "TechBooks",
    inStock: true
  },
  {
    id: "24",
    name: "Cooking Masterclass",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop",
    rating: 4.5,
    reviews: 289,
    category: "Books",
    brand: "CulinaryPress",
    inStock: true
  }
];

// This will be replaced with API data - keeping as fallback
const fallbackCategories = [
  "All Categories",
  "Electronics",
  "Furniture", 
  "Kitchen",
  "Clothing",
  "Sports",
  "Books",
  "Beauty",
  "Toys",
  "Health"
];

const brands = [
  "All Brands",
  "TechSound",
  "FitTech",
  "ComfortSeating",
  "BrewMaster",
  "ChefPro",
  "CottonCraft",
  "YogaLife",
  "TechBooks"
];

// Promotional Data
const dailyDeals = allProducts.filter(p => p.badge === "Sale").slice(0, 6);
const trendingProducts = allProducts.filter(p => p.reviews > 150).slice(0, 8);
const bestSellers = allProducts.filter(p => p.badge === "Best Seller").slice(0, 6);
const newArrivals = allProducts.filter(p => p.badge === "New").slice(0, 8);

// Flash Sale Data with countdown
const flashSaleEnd = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours from now
const flashSaleProducts = allProducts.filter(p => p.originalPrice).slice(0, 4);

// Featured Brands Data
const featuredBrands = [
  { name: "TechSound", logo: "🎧", products: 5, rating: 4.8, description: "Premium Audio Equipment" },
  { name: "FitTech", logo: "⌚", products: 3, rating: 4.6, description: "Smart Fitness Technology" },
  { name: "ComfortSeating", logo: "🪑", products: 4, rating: 4.7, description: "Ergonomic Furniture" },
  { name: "ChefPro", logo: "🍳", products: 6, rating: 4.5, description: "Professional Kitchen Tools" }
];

export default function ShopPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedBrand, setSelectedBrand] = useState("All Brands");
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });
  const [showInStockOnly, setShowInStockOnly] = useState(false);
  const [selectedDealType, setSelectedDealType] = useState("All Deals");
  const [selectedDiscountRange, setSelectedDiscountRange] = useState("All Discounts");
  
  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  // Fetch categories from API to sync with Categories page
  const { data: apiCategories = [], isLoading: categoriesLoading } = useQuery({
    queryKey: ['/api/categories'],
    queryFn: async () => {
      const response = await fetch('/api/categories');
      if (!response.ok) throw new Error('Failed to fetch categories');
      return response.json();
    },
  });
  
  // Create synchronized categories list with deduplication
  const categories = useMemo(() => {
    if (categoriesLoading) return fallbackCategories;
    
    // Extract unique category names from API response
    const uniqueCategoryNames = Array.from(
      new Set(apiCategories.map((cat: any) => cat.name))
    );
    
    return ["All Categories", ...uniqueCategoryNames];
  }, [apiCategories, categoriesLoading]);

  // Update countdown timer
  useEffect(() => {
    const updateTimer = () => {
      const now = new Date().getTime();
      const end = flashSaleEnd.getTime();
      const difference = end - now;

      if (difference > 0) {
        setTimeLeft({
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  // Filter products based on all criteria
  const filteredProducts = allProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === "All Categories" || product.category === selectedCategory;
    const matchesBrand = selectedBrand === "All Brands" || product.brand === selectedBrand;
    const matchesPrice = product.price >= priceRange.min && product.price <= priceRange.max;
    const matchesStock = !showInStockOnly || product.inStock;

    return matchesSearch && matchesCategory && matchesBrand && matchesPrice && matchesStock;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "name":
        return a.name.localeCompare(b.name);
      case "rating":
        return b.rating - a.rating;
      case "newest":
        return a.badge === "New" ? -1 : b.badge === "New" ? 1 : 0;
      default:
        return 0;
    }
  });

  const EnhancedProductCard = ({ product }: { product: Product }) => {
    const discountPercentage = product.originalPrice 
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
      : 0;
    const isHighDemand = product.reviews > 200;
    const viewingCount = Math.floor(Math.random() * 30) + 5;

    return (
      <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
        <div className="relative">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-200"
          />
          
          {/* Badge Priority System */}
          {product.badge && (
            <Badge 
              className={`absolute top-2 left-2 ${
                product.badge === "Sale" ? "bg-red-500 text-white animate-pulse" :
                product.badge === "New" ? "bg-green-500 text-white" :
                product.badge === "Best Seller" ? "bg-yellow-500 text-black" :
                "bg-blue-500 text-white"
              }`}
            >
              {product.badge === "Sale" && <Percent className="w-3 h-3 mr-1" />}
              {product.badge === "New" && <Zap className="w-3 h-3 mr-1" />}
              {product.badge === "Best Seller" && <Star className="w-3 h-3 mr-1" />}
              {product.badge}
            </Badge>
          )}

          {/* Discount Badge */}
          {discountPercentage > 0 && (
            <Badge className="absolute top-2 right-2 bg-orange-500 text-white font-bold">
              {discountPercentage}% OFF
            </Badge>
          )}

          {/* Stock Status */}
          {!product.inStock && (
            <Badge variant="destructive" className="absolute bottom-2 left-2">
              Out of Stock
            </Badge>
          )}

          {/* Social Proof */}
          {isHighDemand && (
            <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded flex items-center">
              <Eye className="w-3 h-3 mr-1" />
              {viewingCount} viewing
            </div>
          )}
        </div>
        
        <CardContent className="p-4">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-sm group-hover:text-blue-600 transition-colors line-clamp-2">
              <Link href={`/product/${product.id}`}>
                {product.name}
              </Link>
            </h3>
          </div>
          
          <div className="flex items-center mb-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-4 h-4 ${
                    i < Math.floor(product.rating) 
                      ? 'text-yellow-400 fill-current' 
                      : 'text-gray-300'
                  }`} 
                />
              ))}
            </div>
            <span className="text-xs text-gray-500 ml-2">({product.reviews})</span>
            {product.reviews > 100 && (
              <Badge variant="outline" className="ml-2 text-xs px-1">
                Popular
              </Badge>
            )}
          </div>
          
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <span className="font-bold text-lg text-green-600">${product.price}</span>
              {product.originalPrice && (
                <span className="text-gray-500 line-through text-sm">${product.originalPrice}</span>
              )}
            </div>
            <span className="text-xs text-gray-500">{product.brand}</span>
          </div>

          {/* Recent Purchase Indicator */}
          {Math.random() > 0.7 && (
            <div className="text-xs text-orange-600 dark:text-orange-400 mb-2 flex items-center">
              <Users className="w-3 h-3 mr-1" />
              {Math.floor(Math.random() * 10) + 2} bought in last 24hrs
            </div>
          )}
          
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500">{product.category}</span>
            <Button 
              size="sm" 
              variant={product.inStock ? "default" : "outline"}
              className="h-8 px-3 text-xs"
              disabled={!product.inStock}
            >
              {product.inStock ? (
                <>
                  <ShoppingBag className="w-3 h-3 mr-1" />
                  Add to Cart
                </>
              ) : (
                "Out of Stock"
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <MainEcommerceLayout>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        
        {/* Hero Banner - Flash Sale */}
        <div className="bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 text-white py-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-20"></div>
          <div className="relative max-w-[1500px] mx-auto px-4 text-center">
            <div className="flex items-center justify-center mb-4">
              <Flame className="w-8 h-8 mr-2" />
              <h1 className="text-4xl font-bold">Flash Sale</h1>
              <Flame className="w-8 h-8 ml-2" />
            </div>
            <p className="text-xl mb-6">Up to 60% Off - Limited Time Only!</p>
            
            {/* Countdown Timer */}
            <div className="flex items-center justify-center space-x-4 mb-6">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 min-w-[80px]">
                <div className="text-2xl font-bold">{timeLeft.hours.toString().padStart(2, '0')}</div>
                <div className="text-sm">Hours</div>
              </div>
              <div className="text-2xl">:</div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 min-w-[80px]">
                <div className="text-2xl font-bold">{timeLeft.minutes.toString().padStart(2, '0')}</div>
                <div className="text-sm">Minutes</div>
              </div>
              <div className="text-2xl">:</div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 min-w-[80px]">
                <div className="text-2xl font-bold">{timeLeft.seconds.toString().padStart(2, '0')}</div>
                <div className="text-sm">Seconds</div>
              </div>
            </div>
            
            <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 font-bold">
              <Zap className="w-5 h-5 mr-2" />
              Shop Flash Sale
            </Button>
          </div>
        </div>

        {/* Search and Filters Section */}
        <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
          <div className="max-w-[1500px] mx-auto px-4 py-6">
            {/* Enhanced Filters */}
            <div className="flex flex-col gap-4 mb-6">
              {/* Filter Row 1 */}
              <div className="flex flex-wrap gap-3">
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-44">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(category => (
                      <SelectItem key={category} value={category}>{category}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                  <SelectTrigger className="w-44">
                    <SelectValue placeholder="All Brands" />
                  </SelectTrigger>
                  <SelectContent>
                    {brands.map(brand => (
                      <SelectItem key={brand} value={brand}>{brand}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedDealType} onValueChange={setSelectedDealType}>
                  <SelectTrigger className="w-44">
                    <SelectValue placeholder="All Deals" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All Deals">All Deals</SelectItem>
                    <SelectItem value="Flash Sale">Flash Sale</SelectItem>
                    <SelectItem value="Daily Deal">Daily Deal</SelectItem>
                    <SelectItem value="Clearance">Clearance</SelectItem>
                    <SelectItem value="Best Seller">Best Seller</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedDiscountRange} onValueChange={setSelectedDiscountRange}>
                  <SelectTrigger className="w-44">
                    <SelectValue placeholder="All Discounts" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All Discounts">All Discounts</SelectItem>
                    <SelectItem value="10-25%">10-25% Off</SelectItem>
                    <SelectItem value="25-50%">25-50% Off</SelectItem>
                    <SelectItem value="50%+">50%+ Off</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-44">
                    <SelectValue placeholder="Featured" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="name">Name A-Z</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="trending">Trending</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Filter Row 2 - Quick Filters */}
              <div className="flex flex-wrap gap-3 items-center">
                <div className="flex items-center space-x-2">
                  <Checkbox id="inStock" checked={showInStockOnly} onCheckedChange={setShowInStockOnly} />
                  <Label htmlFor="inStock" className="text-sm">In Stock Only</Label>
                </div>
                
                <Button variant="outline" size="sm" className="h-8">
                  <Percent className="w-4 h-4 mr-2" />
                  On Sale
                </Button>
                
                <Button variant="outline" size="sm" className="h-8">
                  <Star className="w-4 h-4 mr-2" />
                  Highly Rated
                </Button>
                
                <Button variant="outline" size="sm" className="h-8">
                  <Clock className="w-4 h-4 mr-2" />
                  Ending Soon
                </Button>
                
                <Separator orientation="vertical" className="h-6" />
                
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Price:</span>
                  <span className="text-sm font-medium">${priceRange.min} - ${priceRange.max}</span>
                </div>

                {/* Clear Filters */}
                {(searchTerm || selectedCategory !== "All Categories" || selectedBrand !== "All Brands" || selectedDealType !== "All Deals") && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSearchTerm("");
                      setSelectedCategory("All Categories");
                      setSelectedBrand("All Brands");
                      setSelectedDealType("All Deals");
                      setSelectedDiscountRange("All Discounts");
                      setShowInStockOnly(false);
                    }}
                    className="h-8 px-3 text-xs"
                  >
                    Clear All Filters
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Flash Sale Products */}
        <div className="bg-red-50 dark:bg-red-950/20 py-8">
          <div className="max-w-[1500px] mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {flashSaleProducts.map((product) => (
                <Card key={product.id} className="group hover:shadow-xl transition-all duration-300 border-2 border-red-200 dark:border-red-800">
                  <div className="relative">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                    <Badge className="absolute top-2 left-2 bg-red-500 text-white animate-pulse">
                      <Timer className="w-3 h-3 mr-1" />
                      Flash Sale
                    </Badge>
                    {product.originalPrice && (
                      <Badge className="absolute top-2 right-2 bg-green-500 text-white">
                        {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-sm mb-2 line-clamp-2">{product.name}</h3>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-lg text-red-600">${product.price}</span>
                        {product.originalPrice && (
                          <span className="text-gray-500 line-through text-sm">${product.originalPrice}</span>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Featured Brands */}
        <div className="bg-white dark:bg-gray-800 py-12">
          <div className="max-w-[1500px] mx-auto px-4">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Featured Brands</h2>
              <p className="text-gray-600 dark:text-gray-300">Shop from our trusted brand partners</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredBrands.map((brand) => (
                <Card key={brand.name} className="group hover:shadow-lg transition-shadow p-6 text-center">
                  <div className="text-4xl mb-4">{brand.logo}</div>
                  <h3 className="font-bold text-lg mb-2">{brand.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{brand.description}</p>
                  <div className="flex items-center justify-center space-x-4 text-sm">
                    <span className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 mr-1" />
                      {brand.rating}
                    </span>
                    <span className="text-gray-500">{brand.products} products</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Trending Now */}
        <div className="bg-gray-50 dark:bg-gray-900 py-12">
          <div className="max-w-[1500px] mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center">
                <TrendingUp className="w-8 h-8 mr-3" style={{ color: 'var(--primary-color)' }} />
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Trending Now</h2>
                  <p className="text-gray-600 dark:text-gray-300">What everyone's talking about</p>
                </div>
              </div>
              <Button variant="outline" size="sm">View All Trending</Button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {trendingProducts.map((product) => (
                <Card key={product.id} className="group hover:shadow-lg transition-all duration-200">
                  <div className="relative">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                    <Badge className="absolute top-2 left-2" style={{ backgroundColor: 'var(--primary-color)', color: 'white' }}>
                      <Flame className="w-3 h-3 mr-1" />
                      Trending
                    </Badge>
                    <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded flex items-center">
                      <Eye className="w-3 h-3 mr-1" />
                      {Math.floor(Math.random() * 50) + 10} viewing
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-sm mb-2 line-clamp-2">{product.name}</h3>
                    <div className="flex items-center mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                      ))}
                      <span className="text-xs text-gray-500 ml-2">({product.reviews})</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-lg">${product.price}</span>
                      <Button size="sm" variant="outline" className="h-8 px-3 text-xs">
                        <ShoppingBag className="w-3 h-3 mr-1" />
                        Add to Cart
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="max-w-full md:max-w-[1500px] mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Showing {sortedProducts.length} of {allProducts.length} products
              </span>
              {(searchTerm || selectedCategory !== "All Categories" || selectedBrand !== "All Brands") && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("All Categories");
                    setSelectedBrand("All Brands");
                    setShowInStockOnly(false);
                  }}
                  className="h-8 px-3 text-xs"
                >
                  Clear Filters
                </Button>
              )}
            </div>
          </div>

          {/* Daily Deals Section */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <Clock className="w-8 h-8 mr-3 text-orange-500" />
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Daily Deals</h2>
                  <p className="text-gray-600 dark:text-gray-300">Limited time offers - don't miss out!</p>
                </div>
              </div>
              <Button variant="outline" size="sm">View All Deals</Button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
              {dailyDeals.map((product) => (
                <EnhancedProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>

          {/* Best Sellers Section */}
          <div className="mb-12 bg-gradient-to-r from-yellow-50 via-amber-50 to-orange-50 dark:from-yellow-950/20 dark:via-amber-950/20 dark:to-orange-950/20 p-8 rounded-xl">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <Star className="w-8 h-8 mr-3" style={{ color: 'var(--primary-color)' }} />
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Best Sellers</h2>
                  <p className="text-gray-600 dark:text-gray-300">Customer favorites that keep selling out</p>
                </div>
              </div>
              <Button variant="outline" size="sm">View All Best Sellers</Button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
              {bestSellers.map((product) => (
                <EnhancedProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>

          {/* New Arrivals Section */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <Zap className="w-8 h-8 mr-3 text-green-500" />
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">New Arrivals</h2>
                  <p className="text-gray-600 dark:text-gray-300">Fresh products just added to our store</p>
                </div>
              </div>
              <Button variant="outline" size="sm">View All New</Button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-8 gap-6">
              {newArrivals.map((product) => (
                <EnhancedProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>

          {/* Products Grid */}
          {sortedProducts.length > 0 ? (
            <>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">All Products</h2>
                <div className="text-sm text-gray-500">
                  {sortedProducts.length} products found
                </div>
              </div>
              <div className={`grid gap-6 ${
                viewMode === "grid" 
                  ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6"
                  : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              }`}>
                {sortedProducts.map((product) => (
                  <EnhancedProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                No products found
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Try adjusting your search terms or filters
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All Categories");
                  setSelectedBrand("All Brands");
                  setShowInStockOnly(false);
                }}
              >
                Clear All Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </MainEcommerceLayout>
  );
}