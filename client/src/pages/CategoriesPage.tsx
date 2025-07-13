import { useParams, useLocation, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useState, useEffect, useCallback, useRef } from "react";
import { ChevronDown, Grid, List, Filter, SortAsc, Search, Star, Heart, ShoppingCart, Eye, TrendingUp, Clock, CheckCircle, XCircle, Home, ChevronRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  stockCount?: number;
  discount?: number;
  isPopular?: boolean;
  isNew?: boolean;
  description?: string;
  specifications?: { [key: string]: string };
}

// Comprehensive product data with more details
const allProducts: Product[] = [
  // Electronics
  {
    id: "1",
    name: "Wireless Bluetooth Headphones Pro",
    price: 89.99,
    originalPrice: 129.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
    rating: 4.5,
    reviews: 234,
    badge: "Best Seller",
    category: "Electronics",
    brand: "TechSound",
    inStock: true,
    stockCount: 45,
    discount: 31,
    isPopular: true,
    description: "Premium wireless headphones with active noise cancellation and 40-hour battery life.",
    specifications: {
      "Battery Life": "40 hours",
      "Driver Size": "40mm",
      "Connectivity": "Bluetooth 5.0",
      "Weight": "250g"
    }
  },
  {
    id: "2",
    name: "Smart Fitness Watch Series 5",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
    rating: 4.3,
    reviews: 156,
    badge: "New",
    category: "Electronics",
    brand: "FitTech",
    inStock: true,
    stockCount: 23,
    isNew: true,
    description: "Advanced fitness tracking with heart rate monitoring and GPS capabilities.",
    specifications: {
      "Display": "1.4 inch OLED",
      "Battery": "7 days",
      "Water Resistance": "5ATM",
      "Sensors": "Heart Rate, GPS, Accelerometer"
    }
  },
  {
    id: "3",
    name: "Smartphone 5G 128GB",
    price: 699.99,
    originalPrice: 799.99,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
    rating: 4.6,
    reviews: 892,
    badge: "Sale",
    category: "Electronics",
    brand: "TechPhone",
    inStock: true,
    stockCount: 12,
    discount: 13,
    isPopular: true,
    description: "Latest 5G smartphone with triple camera system and all-day battery life.",
    specifications: {
      "Display": "6.1 inch Super Retina",
      "Storage": "128GB",
      "Camera": "Triple 12MP",
      "Battery": "3000mAh"
    }
  },
  {
    id: "4",
    name: "Wireless Gaming Mouse RGB",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop",
    rating: 4.4,
    reviews: 167,
    category: "Electronics",
    brand: "GameGear",
    inStock: true,
    stockCount: 67,
    description: "High-performance gaming mouse with customizable RGB lighting and 16000 DPI sensor.",
    specifications: {
      "DPI": "16000",
      "Buttons": "8 programmable",
      "Battery": "70 hours",
      "Connectivity": "2.4GHz wireless"
    }
  },
  {
    id: "5",
    name: "4K Webcam with Auto Focus",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=300&fit=crop",
    rating: 4.2,
    reviews: 89,
    badge: "New",
    category: "Electronics",
    brand: "ClearView",
    inStock: true,
    stockCount: 34,
    isNew: true,
    description: "Professional 4K webcam with auto-focus and built-in noise reduction microphone.",
    specifications: {
      "Resolution": "4K 30fps",
      "Field of View": "90°",
      "Focus": "Auto-focus",
      "Microphone": "Stereo with noise reduction"
    }
  },
  {
    id: "6",
    name: "Mechanical Keyboard Cherry MX",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=300&fit=crop",
    rating: 4.7,
    reviews: 234,
    category: "Electronics",
    brand: "KeyMaster",
    inStock: false,
    stockCount: 0,
    isPopular: true,
    description: "Premium mechanical keyboard with Cherry MX switches and RGB backlighting.",
    specifications: {
      "Switch Type": "Cherry MX Blue",
      "Backlighting": "RGB",
      "Key Layout": "Full size 104 keys",
      "Build": "Aluminum frame"
    }
  },

  // Furniture
  {
    id: "7",
    name: "Ergonomic Office Chair Executive",
    price: 299.99,
    originalPrice: 399.99,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
    rating: 4.7,
    reviews: 89,
    badge: "Sale",
    category: "Furniture",
    brand: "ComfortSeating",
    inStock: true,
    stockCount: 15,
    discount: 25,
    description: "Premium ergonomic office chair with lumbar support and adjustable armrests.",
    specifications: {
      "Material": "Mesh and leather",
      "Weight Capacity": "300 lbs",
      "Adjustable": "Height, armrests, lumbar",
      "Warranty": "5 years"
    }
  },
  {
    id: "8",
    name: "Modern Dining Table Oak",
    price: 549.99,
    image: "https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=300&fit=crop",
    rating: 4.5,
    reviews: 67,
    category: "Furniture",
    brand: "HomeStyle",
    inStock: true,
    stockCount: 8,
    description: "Solid oak dining table with modern minimalist design, seats 6 people.",
    specifications: {
      "Material": "Solid oak wood",
      "Dimensions": "72\" x 36\" x 30\"",
      "Seating": "6 people",
      "Finish": "Natural oak stain"
    }
  },
  {
    id: "9",
    name: "Leather Sofa Set 3-Piece",
    price: 899.99,
    originalPrice: 1199.99,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop",
    rating: 4.8,
    reviews: 142,
    badge: "Best Seller",
    category: "Furniture",
    brand: "LuxSeating",
    inStock: true,
    stockCount: 5,
    discount: 25,
    isPopular: true,
    description: "Luxurious 3-piece leather sofa set with premium Italian leather construction.",
    specifications: {
      "Material": "Italian leather",
      "Pieces": "3-seater, 2-seater, chair",
      "Frame": "Hardwood",
      "Cushions": "High-density foam"
    }
  },
  {
    id: "10",
    name: "Wooden Bookshelf 5-Tier",
    price: 189.99,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
    rating: 4.3,
    reviews: 56,
    category: "Furniture",
    brand: "WoodCraft",
    inStock: true,
    stockCount: 22,
    description: "Solid wood 5-tier bookshelf with adjustable shelves and classic design.",
    specifications: {
      "Material": "Solid pine wood",
      "Shelves": "5 adjustable",
      "Dimensions": "72\" H x 30\" W x 12\" D",
      "Finish": "Walnut stain"
    }
  },

  // Kitchen
  {
    id: "11",
    name: "Premium Coffee Maker Deluxe",
    price: 159.99,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop",
    rating: 4.6,
    reviews: 312,
    badge: "Best Seller",
    category: "Kitchen",
    brand: "BrewMaster",
    inStock: true,
    stockCount: 28,
    isPopular: true,
    description: "Professional-grade coffee maker with programmable settings and thermal carafe.",
    specifications: {
      "Capacity": "12 cups",
      "Carafe": "Thermal stainless steel",
      "Features": "Programmable, auto-shutoff",
      "Warranty": "2 years"
    }
  },
  {
    id: "12",
    name: "Stainless Steel Cookware Set 10-Piece",
    price: 249.99,
    originalPrice: 329.99,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
    rating: 4.4,
    reviews: 178,
    badge: "Sale",
    category: "Kitchen",
    brand: "ChefPro",
    inStock: true,
    stockCount: 18,
    discount: 24,
    description: "Professional 10-piece stainless steel cookware set with tri-ply construction.",
    specifications: {
      "Material": "Tri-ply stainless steel",
      "Pieces": "10 pieces",
      "Compatibility": "All cooktops",
      "Dishwasher": "Safe"
    }
  },
  {
    id: "13",
    name: "Smart Air Fryer 6-Quart",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1574781330855-d0db8cc6a79c?w=400&h=300&fit=crop",
    rating: 4.7,
    reviews: 234,
    badge: "New",
    category: "Kitchen",
    brand: "SmartCook",
    inStock: true,
    stockCount: 31,
    isNew: true,
    description: "Smart air fryer with app control and 8 preset cooking programs.",
    specifications: {
      "Capacity": "6 quarts",
      "Features": "App control, 8 presets",
      "Temperature": "180°F - 400°F",
      "Power": "1500W"
    }
  },
  {
    id: "14",
    name: "Knife Set Professional 8-Piece",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1594736797933-d0ca8ba8e2b4?w=400&h=300&fit=crop",
    rating: 4.5,
    reviews: 156,
    category: "Kitchen",
    brand: "SharpEdge",
    inStock: true,
    stockCount: 42,
    description: "Professional 8-piece knife set with German stainless steel blades.",
    specifications: {
      "Material": "German stainless steel",
      "Pieces": "8 knives + block",
      "Edge": "Full tang construction",
      "Maintenance": "Hand wash recommended"
    }
  },

  // Clothing
  {
    id: "15",
    name: "Premium Cotton T-Shirt Organic",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop",
    rating: 4.3,
    reviews: 89,
    category: "Clothing",
    brand: "CottonCraft",
    inStock: true,
    stockCount: 156,
    description: "100% organic cotton t-shirt with sustainable manufacturing and comfortable fit.",
    specifications: {
      "Material": "100% organic cotton",
      "Sizes": "XS to XXL",
      "Care": "Machine washable",
      "Certification": "GOTS certified"
    }
  },
  {
    id: "16",
    name: "Denim Jeans Classic Fit",
    price: 79.99,
    originalPrice: 99.99,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=300&fit=crop",
    rating: 4.4,
    reviews: 234,
    badge: "Sale",
    category: "Clothing",
    brand: "DenimWorks",
    inStock: true,
    stockCount: 78,
    discount: 20,
    description: "Classic fit denim jeans with premium cotton blend and reinforced seams.",
    specifications: {
      "Material": "98% cotton, 2% elastane",
      "Fit": "Classic straight leg",
      "Rise": "Mid-rise",
      "Sizes": "28-44 waist"
    }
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
    inStock: true,
    stockCount: 34,
    isNew: true,
    description: "Waterproof winter jacket with insulation and breathable membrane.",
    specifications: {
      "Waterproof": "10,000mm",
      "Insulation": "Synthetic down",
      "Features": "Adjustable hood, multiple pockets",
      "Sizes": "XS to XXL"
    }
  },
  {
    id: "18",
    name: "Running Sneakers Performance",
    price: 119.99,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop",
    rating: 4.5,
    reviews: 312,
    badge: "Best Seller",
    category: "Clothing",
    brand: "SportStep",
    inStock: true,
    stockCount: 89,
    isPopular: true,
    description: "High-performance running sneakers with advanced cushioning and breathable mesh.",
    specifications: {
      "Cushioning": "Air-sole technology",
      "Upper": "Breathable mesh",
      "Sole": "Rubber outsole",
      "Sizes": "6-13 (men), 5-11 (women)"
    }
  },

  // Sports
  {
    id: "19",
    name: "Yoga Mat Premium Non-Slip",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1588286840104-8957b019727f?w=400&h=300&fit=crop",
    rating: 4.4,
    reviews: 178,
    category: "Sports",
    brand: "YogaLife",
    inStock: true,
    stockCount: 67,
    description: "Premium non-slip yoga mat with superior grip and cushioning for all practice levels.",
    specifications: {
      "Material": "Natural rubber",
      "Thickness": "6mm",
      "Dimensions": "72\" x 24\"",
      "Features": "Non-slip, eco-friendly"
    }
  },
  {
    id: "20",
    name: "Dumbbell Set Adjustable 50lbs",
    price: 199.99,
    originalPrice: 249.99,
    image: "https://images.unsplash.com/photo-1571019613914-85e90c41d53e?w=400&h=300&fit=crop",
    rating: 4.7,
    reviews: 89,
    badge: "Sale",
    category: "Sports",
    brand: "FitStrong",
    inStock: true,
    stockCount: 15,
    discount: 20,
    description: "Adjustable dumbbell set with quick-change weight system, 10-50lbs per dumbbell.",
    specifications: {
      "Weight Range": "10-50lbs each",
      "Adjustment": "Quick-change system",
      "Material": "Cast iron with rubber coating",
      "Included": "Storage tray"
    }
  }
];

const categories = [
  { id: "all", name: "All Categories", count: allProducts.length, icon: "🏪" },
  { id: "electronics", name: "Electronics", count: allProducts.filter(p => p.category === "Electronics").length, icon: "💻" },
  { id: "furniture", name: "Furniture", count: allProducts.filter(p => p.category === "Furniture").length, icon: "🪑" },
  { id: "kitchen", name: "Kitchen", count: allProducts.filter(p => p.category === "Kitchen").length, icon: "🍳" },
  { id: "clothing", name: "Clothing", count: allProducts.filter(p => p.category === "Clothing").length, icon: "👕" },
  { id: "sports", name: "Sports", count: allProducts.filter(p => p.category === "Sports").length, icon: "⚽" },
  { id: "books", name: "Books", count: 0, icon: "📚" },
  { id: "beauty", name: "Beauty", count: 0, icon: "💄" },
  { id: "toys", name: "Toys", count: 0, icon: "🧸" },
  { id: "health", name: "Health", count: 0, icon: "🏥" }
];

const brands = [
  { id: "all", name: "All Brands", count: allProducts.length },
  { id: "techsound", name: "TechSound", count: allProducts.filter(p => p.brand === "TechSound").length },
  { id: "fittech", name: "FitTech", count: allProducts.filter(p => p.brand === "FitTech").length },
  { id: "comfortseating", name: "ComfortSeating", count: allProducts.filter(p => p.brand === "ComfortSeating").length },
  { id: "brewmaster", name: "BrewMaster", count: allProducts.filter(p => p.brand === "BrewMaster").length },
  { id: "chefpro", name: "ChefPro", count: allProducts.filter(p => p.brand === "ChefPro").length },
  { id: "cottoncraft", name: "CottonCraft", count: allProducts.filter(p => p.brand === "CottonCraft").length },
  { id: "yogalife", name: "YogaLife", count: allProducts.filter(p => p.brand === "YogaLife").length }
];

export default function CategoriesPage() {
  const params = useParams();
  const [location, setLocation] = useLocation();
  const categoryParam = params.category || "all";
  
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("featured");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [showOnlyInStock, setShowOnlyInStock] = useState(false);
  const [showOnlyOnSale, setShowOnlyOnSale] = useState(false);
  const [showOnlyNew, setShowOnlyNew] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  
  // Lazy loading and infinite scroll states
  const [displayedProducts, setDisplayedProducts] = useState<Product[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const PRODUCTS_PER_PAGE = 12;

  // Comparison feature states
  const [comparisonProducts, setComparisonProducts] = useState<Product[]>([]);
  const [showComparison, setShowComparison] = useState(false);

  const currentCategory = categories.find(cat => cat.id === categoryParam);
  const categoryName = currentCategory?.name || "All Categories";

  // Filter products based on all criteria
  const filteredProducts = allProducts.filter(product => {
    // Category filter
    if (categoryParam !== "all" && product.category.toLowerCase() !== categoryParam.toLowerCase()) {
      return false;
    }
    
    // Brand filter
    if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand.toLowerCase())) {
      return false;
    }
    
    // Price range filter
    if (product.price < priceRange[0] || product.price > priceRange[1]) {
      return false;
    }
    
    // Stock filter
    if (showOnlyInStock && !product.inStock) {
      return false;
    }
    
    // Sale filter
    if (showOnlyOnSale && !product.originalPrice) {
      return false;
    }
    
    // New filter
    if (showOnlyNew && !product.isNew) {
      return false;
    }
    
    // Search filter
    if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    
    // Rating filter
    if (selectedRating && product.rating < selectedRating) {
      return false;
    }
    
    return true;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      case "reviews":
        return b.reviews - a.reviews;
      case "newest":
        return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      case "popular":
        return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
      case "name":
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  // Lazy loading function
  const loadMoreProducts = useCallback(() => {
    if (isLoading || !hasMore) return;

    setIsLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      const startIndex = displayedProducts.length;
      const endIndex = startIndex + PRODUCTS_PER_PAGE;
      const newProducts = sortedProducts.slice(startIndex, endIndex);
      
      if (newProducts.length === 0) {
        setHasMore(false);
      } else {
        setDisplayedProducts(prev => [...prev, ...newProducts]);
        // Check if there are more products to load
        setHasMore(endIndex < sortedProducts.length);
      }
      
      setIsLoading(false);
    }, 500);
  }, [isLoading, hasMore, displayedProducts.length, sortedProducts]);

  // Reset displayed products when filters change
  useEffect(() => {
    setDisplayedProducts([]);
    setCurrentPage(1);
    setHasMore(true);
    
    // Load initial products
    const initialProducts = sortedProducts.slice(0, PRODUCTS_PER_PAGE);
    setDisplayedProducts(initialProducts);
    setCurrentPage(2);
    setHasMore(sortedProducts.length > PRODUCTS_PER_PAGE);
  }, [sortedProducts]);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    if (!hasMore || isLoading) return;

    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          loadMoreProducts();
        }
      },
      { threshold: 0.1 }
    );

    if (loadMoreRef.current) {
      observerRef.current.observe(loadMoreRef.current);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [hasMore, isLoading]);

  // Comparison functionality
  const toggleComparison = (product: Product) => {
    setComparisonProducts(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) {
        return prev.filter(p => p.id !== product.id);
      } else if (prev.length < 4) {
        return [...prev, product];
      }
      return prev;
    });
  };

  const clearAllFilters = () => {
    setSelectedBrands([]);
    setPriceRange([0, 1000]);
    setShowOnlyInStock(false);
    setShowOnlyOnSale(false);
    setShowOnlyNew(false);
    setSearchQuery("");
    setSelectedRating(null);
  };

  const ProductCard = ({ product }: { product: Product }) => {
    const handleCardClick = (e: React.MouseEvent) => {
      // Only navigate if clicked area is not a button
      if (!(e.target as HTMLElement).closest('button')) {
        setLocation(`/product/${product.id}`);
      }
    };

    return (
      <Card 
        className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden cursor-pointer"
        onClick={handleCardClick}
      >
        <CardContent className="p-0">
          <div className="relative overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
            />
            
            {/* Badges */}
            <div className="absolute top-2 left-2 space-y-1">
              {product.badge && (
                <Badge className={`text-xs font-medium ${
                  product.badge === "Best Seller" ? "bg-yellow-500 text-black" :
                  product.badge === "Sale" ? "bg-red-500 text-white" :
                  product.badge === "New" ? "bg-green-500 text-white" :
                  "bg-blue-500 text-white"
                }`}>
                  {product.badge}
                </Badge>
              )}
              {product.discount && (
                <Badge className="bg-red-500 text-white text-xs">
                  -{product.discount}%
                </Badge>
              )}
            </div>

            {/* Stock Status */}
            <div className="absolute top-2 right-2">
              {product.inStock ? (
                <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  In Stock ({product.stockCount})
                </Badge>
              ) : (
                <Badge variant="secondary" className="bg-red-100 text-red-800 text-xs">
                  <XCircle className="w-3 h-3 mr-1" />
                  Out of Stock
                </Badge>
              )}
            </div>

            {/* Quick Actions */}
            <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="flex flex-col space-y-1">
                <Button 
                  size="sm" 
                  variant="secondary" 
                  className="w-8 h-8 p-0"
                  onClick={(e) => {
                    e.stopPropagation();
                    // Handle wishlist
                  }}
                >
                  <Heart className="w-4 h-4" />
                </Button>
                <Button 
                  size="sm" 
                  variant="secondary" 
                  className={`w-8 h-8 p-0 ${comparisonProducts.find(p => p.id === product.id) ? 'bg-blue-500 text-white' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleComparison(product);
                  }}
                >
                  <TrendingUp className="w-4 h-4" />
                </Button>
                <Button 
                  size="sm" 
                  variant="secondary" 
                  className="w-8 h-8 p-0"
                  onClick={(e) => {
                    e.stopPropagation();
                    // Handle quick view
                  }}
                >
                  <Eye className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
          
          <div className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-500 font-medium">{product.brand}</span>
              <div className="flex items-center space-x-1">
                {product.isPopular && (
                  <TrendingUp className="w-3 h-3 text-orange-500" />
                )}
                {product.isNew && (
                  <Clock className="w-3 h-3 text-green-500" />
                )}
              </div>
            </div>
            
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 text-sm hover:text-yellow-600 transition-colors">
              {product.name}
            </h3>
            
            {/* Rating */}
            <div className="flex items-center mb-2">
              <div className="flex items-center mr-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3 h-3 ${
                      i < Math.floor(product.rating) 
                        ? "text-yellow-400 fill-current" 
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-gray-500">
                {product.rating} ({product.reviews})
              </span>
            </div>
            
            {/* Price */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <span className="text-lg font-bold text-gray-900 dark:text-white">
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-gray-500 line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
            </div>
            
            {/* Description */}
            {product.description && (
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                {product.description}
              </p>
            )}
            
            {/* Add to Cart Button */}
            <Button 
              size="sm" 
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-medium"
              disabled={!product.inStock}
              onClick={(e) => {
                e.stopPropagation();
                // Handle add to cart
              }}
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              {product.inStock ? "Add to Cart" : "Out of Stock"}
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <MainEcommerceLayout>
      <div className="min-h-screen bg-white dark:bg-gray-800">
        {/* Breadcrumb Navigation */}
        <div className="bg-white dark:bg-gray-800 border-b">
          <div className="max-w-full md:max-w-[1500px] mx-auto px-4 py-3">
            <nav className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
              <Link href="/" className="hover:text-yellow-500 flex items-center">
                <Home className="w-4 h-4 mr-1" />
                Home
              </Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/shop" className="hover:text-yellow-500">
                Shop
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 dark:text-white font-medium">
                {categoryName}
              </span>
            </nav>
          </div>
        </div>

        {/* Header */}
        <div className="bg-white dark:bg-gray-800 border-b shadow-sm">
          <div className="max-w-full md:max-w-[1500px] mx-auto px-4 py-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
                  <span className="text-2xl mr-2">{currentCategory?.icon}</span>
                  {categoryName}
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  {displayedProducts.length} of {sortedProducts.length} products displayed
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 w-64"
                  />
                </div>
                
                {/* Sort */}
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-56">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="popular">Most Popular</SelectItem>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="reviews">Most Reviews</SelectItem>
                    <SelectItem value="name">Name A-Z</SelectItem>
                  </SelectContent>
                </Select>
                
                {/* View Mode */}
                <div className="flex border rounded-lg">
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className="rounded-r-none"
                  >
                    <Grid className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className="rounded-l-none"
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
                
                {/* Filters Toggle */}
                <Button
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden"
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </Button>
              </div>
            </div>

            {/* Category Navigation */}
            <div className="flex flex-wrap gap-2 mb-4">
              {categories.map(category => (
                <Button
                  key={category.id}
                  variant={categoryParam === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setLocation(`/categories/${category.id}`)}
                  className="flex items-center space-x-2"
                >
                  <span>{category.icon}</span>
                  <span>{category.name}</span>
                  <Badge variant="secondary" className="ml-2 text-xs">
                    {category.count}
                  </Badge>
                </Button>
              ))}
            </div>

            {/* Quick Filter Chips */}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center mr-2">
                Quick Filters:
              </span>
              <Button
                variant={showOnlyInStock ? "default" : "outline"}
                size="sm"
                onClick={() => setShowOnlyInStock(!showOnlyInStock)}
                className="text-xs"
              >
                <CheckCircle className="w-3 h-3 mr-1" />
                In Stock
              </Button>
              <Button
                variant={showOnlyOnSale ? "default" : "outline"}
                size="sm"
                onClick={() => setShowOnlyOnSale(!showOnlyOnSale)}
                className="text-xs"
              >
                <Badge className="w-3 h-3 mr-1" />
                On Sale
              </Button>
              <Button
                variant={showOnlyNew ? "default" : "outline"}
                size="sm"
                onClick={() => setShowOnlyNew(!showOnlyNew)}
                className="text-xs"
              >
                <Clock className="w-3 h-3 mr-1" />
                New
              </Button>
              <Button
                variant={selectedRating === 4 ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedRating(selectedRating === 4 ? null : 4)}
                className="text-xs"
              >
                <Star className="w-3 h-3 mr-1" />
                4+ Stars
              </Button>
              {(showOnlyInStock || showOnlyOnSale || showOnlyNew || selectedRating || selectedBrands.length > 0) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearAllFilters}
                  className="text-red-600 hover:text-red-700 text-xs"
                >
                  <XCircle className="w-3 h-3 mr-1" />
                  Clear All
                </Button>
              )}
            </div>
          </div>
        </div>

        <div className="max-w-full md:max-w-[1500px] mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Enhanced Filters Sidebar */}
            <div className={`lg:w-80 ${showFilters ? 'block' : 'hidden lg:block'}`}>
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 sticky top-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold flex items-center">
                    <Filter className="w-5 h-5 mr-2" />
                    Filters
                  </h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearAllFilters}
                    className="text-xs"
                  >
                    Clear All
                  </Button>
                </div>

                <Tabs defaultValue="main" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="main">Main</TabsTrigger>
                    <TabsTrigger value="advanced">Advanced</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="main" className="space-y-6">
                    {/* Price Range */}
                    <div>
                      <h4 className="font-medium mb-3">Price Range</h4>
                      <div className="px-2">
                        <Slider
                          value={priceRange}
                          onValueChange={setPriceRange}
                          max={1000}
                          min={0}
                          step={10}
                          className="w-full"
                        />
                        <div className="flex justify-between text-sm text-gray-500 mt-2">
                          <span>${priceRange[0]}</span>
                          <span>${priceRange[1]}</span>
                        </div>
                      </div>
                    </div>

                    <Separator />

                    {/* Brands */}
                    <div>
                      <h4 className="font-medium mb-3">Brands</h4>
                      <div className="space-y-2 max-h-48 overflow-y-auto">
                        {brands.filter(brand => brand.count > 0).map(brand => (
                          <div key={brand.id} className="flex items-center space-x-2">
                            <Checkbox
                              id={brand.id}
                              checked={selectedBrands.includes(brand.id)}
                              onCheckedChange={(checked) => {
                                if (checked) {
                                  setSelectedBrands([...selectedBrands, brand.id]);
                                } else {
                                  setSelectedBrands(selectedBrands.filter(b => b !== brand.id));
                                }
                              }}
                            />
                            <Label
                              htmlFor={brand.id}
                              className="text-sm flex-1 cursor-pointer"
                            >
                              {brand.name}
                            </Label>
                            <Badge variant="outline" className="text-xs">
                              {brand.count}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="advanced" className="space-y-6">
                    {/* Rating Filter */}
                    <div>
                      <h4 className="font-medium mb-3">Minimum Rating</h4>
                      <div className="space-y-2">
                        {[4, 3, 2, 1].map(rating => (
                          <div key={rating} className="flex items-center space-x-2">
                            <Checkbox
                              id={`rating-${rating}`}
                              checked={selectedRating === rating}
                              onCheckedChange={(checked) => {
                                setSelectedRating(checked ? rating : null);
                              }}
                            />
                            <Label
                              htmlFor={`rating-${rating}`}
                              className="text-sm flex-1 cursor-pointer flex items-center"
                            >
                              <div className="flex items-center mr-2">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-3 h-3 ${
                                      i < rating ? "text-yellow-400 fill-current" : "text-gray-300"
                                    }`}
                                  />
                                ))}
                              </div>
                              & up
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Separator />

                    {/* Quick Filters */}
                    <div>
                      <h4 className="font-medium mb-3">Quick Filters</h4>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="in-stock"
                            checked={showOnlyInStock}
                            onCheckedChange={(checked) => setShowOnlyInStock(checked as boolean)}
                          />
                          <Label htmlFor="in-stock" className="text-sm cursor-pointer">
                            In Stock Only
                          </Label>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="on-sale"
                            checked={showOnlyOnSale}
                            onCheckedChange={(checked) => setShowOnlyOnSale(checked as boolean)}
                          />
                          <Label htmlFor="on-sale" className="text-sm cursor-pointer">
                            On Sale
                          </Label>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="new-products"
                            checked={showOnlyNew}
                            onCheckedChange={(checked) => setShowOnlyNew(checked as boolean)}
                          />
                          <Label htmlFor="new-products" className="text-sm cursor-pointer">
                            New Products
                          </Label>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </div>
            
            {/* Products Grid */}
            <div className="flex-1">
              {displayedProducts.length === 0 ? (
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
                  <Button variant="outline" onClick={clearAllFilters}>
                    Clear All Filters
                  </Button>
                </div>
              ) : (
                <>
                  <div className={`grid gap-4 ${
                    viewMode === "grid" 
                      ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6"
                      : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                  }`}>
                    {displayedProducts.map(product => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                  
                  {/* Infinite Scroll Loading */}
                  {hasMore && (
                    <div ref={loadMoreRef} className="flex justify-center mt-8">
                      {isLoading ? (
                        <div className="flex items-center space-x-2">
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span className="text-gray-600 dark:text-gray-400">Loading more products...</span>
                        </div>
                      ) : (
                        <Button 
                          variant="outline" 
                          onClick={loadMoreProducts}
                          className="px-6 py-3"
                          disabled={isLoading}
                        >
                          Load More Products
                        </Button>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {/* Comparison Bar */}
        {comparisonProducts.length > 0 && (
          <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t shadow-lg z-50">
            <div className="max-w-full md:max-w-[1500px] mx-auto px-4 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5 text-blue-500" />
                    <span className="font-medium text-gray-900 dark:text-white">
                      Compare ({comparisonProducts.length}/4)
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {comparisonProducts.map((product) => (
                      <div key={product.id} className="relative">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                        <Button
                          size="sm"
                          variant="ghost"
                          className="absolute -top-2 -right-2 w-5 h-5 p-0 bg-red-500 text-white hover:bg-red-600 rounded-full"
                          onClick={() => toggleComparison(product)}
                        >
                          ×
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setComparisonProducts([])}
                  >
                    Clear All
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => setShowComparison(true)}
                    disabled={comparisonProducts.length < 2}
                  >
                    Compare Now
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Comparison Modal */}
        {showComparison && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Product Comparison
                  </h2>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowComparison(false)}
                  >
                    ×
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {comparisonProducts.map((product) => (
                    <div key={product.id} className="border rounded-lg p-4">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-48 object-cover rounded-lg mb-4"
                      />
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                        {product.name}
                      </h3>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">Price:</span>
                          <span className="font-medium">${product.price}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">Rating:</span>
                          <div className="flex items-center">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                            <span>{product.rating}</span>
                          </div>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">Reviews:</span>
                          <span>{product.reviews}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">Brand:</span>
                          <span>{product.brand}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">Stock:</span>
                          <span className={product.inStock ? "text-green-600" : "text-red-600"}>
                            {product.inStock ? "In Stock" : "Out of Stock"}
                          </span>
                        </div>
                        
                        {/* Specifications */}
                        {product.specifications && (
                          <div className="mt-4 pt-2 border-t">
                            <h4 className="font-medium mb-2">Specifications:</h4>
                            <div className="space-y-1">
                              {Object.entries(product.specifications).map(([key, value]) => (
                                <div key={key} className="flex justify-between text-xs">
                                  <span className="text-gray-600 dark:text-gray-400">{key}:</span>
                                  <span className="font-medium">{value}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                      
                      <Button className="w-full mt-4 bg-yellow-500 hover:bg-yellow-600 text-black">
                        Add to Cart
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </MainEcommerceLayout>
  );
}