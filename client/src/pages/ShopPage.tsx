import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ChevronDown, Grid, List, Filter, SortAsc, Search } from "lucide-react";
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

const categories = [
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

export default function ShopPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedBrand, setSelectedBrand] = useState("All Brands");
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });
  const [showInStockOnly, setShowInStockOnly] = useState(false);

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

  const ProductCard = ({ product }: { product: Product }) => (
    <Card className="group hover:shadow-lg transition-shadow duration-200 overflow-hidden">
      <div className="relative">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-200"
        />
        {product.badge && (
          <Badge 
            variant="secondary" 
            className={`absolute top-2 left-2 ${
              product.badge === "Sale" ? "bg-red-500 text-white" :
              product.badge === "New" ? "bg-green-500 text-white" :
              "bg-yellow-500 text-black"
            }`}
          >
            {product.badge}
          </Badge>
        )}
        {!product.inStock && (
          <Badge variant="destructive" className="absolute top-2 right-2">
            Out of Stock
          </Badge>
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
              <span key={i} className={`text-sm ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}>
                ★
              </span>
            ))}
          </div>
          <span className="text-xs text-gray-500 ml-2">({product.reviews})</span>
        </div>
        
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-lg">${product.price}</span>
            {product.originalPrice && (
              <span className="text-gray-500 line-through text-sm">${product.originalPrice}</span>
            )}
          </div>
          <span className="text-xs text-gray-500">{product.brand}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500">{product.category}</span>
          <Button 
            size="sm" 
            variant="outline" 
            className="h-8 px-3 text-xs"
            disabled={!product.inStock}
          >
            {product.inStock ? "Add to Cart" : "Out of Stock"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <MainEcommerceLayout>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 shadow-sm">
          <div className="max-w-full md:max-w-[1500px] mx-auto px-4 py-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Shop All Products</h1>
                <p className="text-gray-600 dark:text-gray-300 mt-1">
                  Discover our complete collection of {allProducts.length} products
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className="h-9 px-3"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className="h-9 px-3"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search products, brands, or categories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <div className="flex gap-2">
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(category => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Brand" />
                  </SelectTrigger>
                  <SelectContent>
                    {brands.map(brand => (
                      <SelectItem key={brand} value={brand}>
                        {brand}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="name">Name A-Z</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="newest">Newest First</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Additional Filters */}
            <div className="flex flex-wrap gap-4 items-center">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="inStock"
                  checked={showInStockOnly}
                  onCheckedChange={setShowInStockOnly}
                />
                <Label htmlFor="inStock" className="text-sm">In Stock Only</Label>
              </div>
              
              <Separator orientation="vertical" className="h-6" />
              
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">Price Range:</span>
                <span className="text-sm font-medium">${priceRange.min} - ${priceRange.max}</span>
              </div>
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

          {/* Products Grid */}
          {sortedProducts.length > 0 ? (
            <div className={`grid gap-6 ${
              viewMode === "grid" 
                ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6"
                : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            }`}>
              {sortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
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