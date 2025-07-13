import { useParams, useLocation, Link } from "wouter";
import { useState, useEffect } from "react";
import { Star, Heart, ShoppingCart, Eye, Share2, Shield, Truck, RotateCcw, Home, ChevronRight, Plus, Minus, Check, X, ChevronLeft, ChevronRight as ChevronRightIcon, Loader2, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import MainEcommerceLayout from "@/components/layout/MainEcommerceLayout";

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  images: string[];
  rating: number;
  reviews: number;
  badge?: string;
  category: string;
  brand: string;
  inStock: boolean;
  stockCount: number;
  discount?: number;
  isPopular?: boolean;
  isNew?: boolean;
  description: string;
  shortDescription: string;
  specifications: { [key: string]: string };
  features: string[];
  dimensions?: string;
  weight?: string;
  warranty?: string;
  sku: string;
}

interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
  helpful: number;
}

// Mock product data - in real app, this would come from API
const mockProduct: Product = {
  id: "1",
  name: "Wireless Bluetooth Headphones Pro",
  price: 89.99,
  originalPrice: 129.99,
  images: [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=600&h=600&fit=crop"
  ],
  rating: 4.5,
  reviews: 234,
  badge: "Best Seller",
  category: "Electronics",
  brand: "TechSound",
  inStock: true,
  stockCount: 45,
  discount: 31,
  isPopular: true,
  shortDescription: "Premium wireless headphones with active noise cancellation and 40-hour battery life.",
  description: "Experience premium audio quality with these professional-grade wireless headphones. Featuring advanced active noise cancellation technology, these headphones deliver crystal-clear sound while blocking out unwanted ambient noise. The 40-hour battery life ensures you can enjoy your music all day long, while the comfortable over-ear design makes them perfect for extended listening sessions. Whether you're commuting, working, or relaxing at home, these headphones provide an exceptional audio experience.",
  specifications: {
    "Battery Life": "40 hours",
    "Driver Size": "40mm",
    "Connectivity": "Bluetooth 5.0",
    "Weight": "250g",
    "Frequency Response": "20Hz - 20kHz",
    "Impedance": "32 ohms",
    "Charging Time": "2 hours",
    "Noise Cancellation": "Active ANC"
  },
  features: [
    "Active Noise Cancellation",
    "40-hour battery life",
    "Bluetooth 5.0 connectivity",
    "Quick charge (15 min = 3 hours)",
    "Comfortable over-ear design",
    "Built-in microphone",
    "Foldable for portability",
    "Voice assistant compatible"
  ],
  dimensions: "18 x 16 x 8 cm",
  weight: "250g",
  warranty: "2 years international warranty",
  sku: "TS-WBH-001"
};

// Mock reviews data
const mockReviews: Review[] = [
  {
    id: "1",
    userId: "user1",
    userName: "John D.",
    rating: 5,
    title: "Excellent sound quality!",
    comment: "These headphones exceeded my expectations. The sound quality is incredible and the noise cancellation works perfectly. Battery life is exactly as advertised.",
    date: "2024-01-15",
    verified: true,
    helpful: 12
  },
  {
    id: "2",
    userId: "user2",
    userName: "Sarah M.",
    rating: 4,
    title: "Great value for money",
    comment: "Really impressed with the build quality and comfort. The only minor issue is that they can get a bit warm during long sessions, but overall fantastic headphones.",
    date: "2024-01-10",
    verified: true,
    helpful: 8
  },
  {
    id: "3",
    userId: "user3",
    userName: "Mike R.",
    rating: 5,
    title: "Perfect for work from home",
    comment: "The noise cancellation is a game-changer for video calls. Crystal clear audio and the battery lasts all day. Highly recommend!",
    date: "2024-01-08",
    verified: true,
    helpful: 15
  }
];

// Mock related products
const relatedProducts = [
  {
    id: "2",
    name: "Wireless Earbuds Pro",
    price: 59.99,
    originalPrice: 79.99,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=300&fit=crop",
    rating: 4.3,
    reviews: 156,
    badge: "Popular"
  },
  {
    id: "3",
    name: "Gaming Headset RGB",
    price: 119.99,
    image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=400&h=300&fit=crop",
    rating: 4.4,
    reviews: 89,
    badge: "Gaming"
  },
  {
    id: "4",
    name: "Studio Monitor Headphones",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1545127398-14699f92334b?w=400&h=300&fit=crop",
    rating: 4.7,
    reviews: 67,
    badge: "Pro"
  },
  {
    id: "5",
    name: "Bluetooth Speaker Portable",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop",
    rating: 4.2,
    reviews: 203,
    badge: "Compact"
  }
];

export default function ProductDetailPage() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState("description");
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isBuyingNow, setIsBuyingNow] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleAddToCart = async () => {
    setIsAddingToCart(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsAddingToCart(false);
    // Here you would add the item to cart
  };

  const handleBuyNow = async () => {
    setIsBuyingNow(true);
    // Simulate adding to cart first
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsBuyingNow(false);
    // Add item to cart and immediately redirect to checkout
    setLocation("/checkout");
  };

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= mockProduct.stockCount) {
      setQuantity(newQuantity);
    }
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === mockProduct.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? mockProduct.images.length - 1 : prev - 1
    );
  };

  const getRatingBreakdown = () => {
    // Mock rating distribution
    return {
      5: 60,
      4: 25,
      3: 10,
      2: 3,
      1: 2
    };
  };

  if (isLoading) {
    return (
      <MainEcommerceLayout>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-yellow-500" />
            <p className="text-gray-600 dark:text-gray-400">Loading product details...</p>
          </div>
        </div>
      </MainEcommerceLayout>
    );
  }

  return (
    <MainEcommerceLayout>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Breadcrumb */}
        <div className="bg-white dark:bg-gray-800 border-b">
          <div className="max-w-[1500px] mx-auto px-4 py-3">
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
              <Link href={`/categories/${mockProduct.category.toLowerCase()}`} className="hover:text-yellow-500">
                {mockProduct.category}
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 dark:text-white font-medium">
                {mockProduct.name}
              </span>
            </nav>
          </div>
        </div>

        <div className="max-w-[1500px] mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative group">
                <div className="aspect-square bg-white dark:bg-gray-800 rounded-lg overflow-hidden">
                  <img
                    src={mockProduct.images[currentImageIndex]}
                    alt={mockProduct.name}
                    className="w-full h-full object-cover cursor-zoom-in"
                    onClick={() => setShowImageModal(true)}
                  />
                  
                  {/* Image Navigation */}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={prevImage}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={nextImage}
                  >
                    <ChevronRightIcon className="w-4 h-4" />
                  </Button>
                </div>
                
                {/* Badges */}
                <div className="absolute top-4 left-4 space-y-2">
                  {mockProduct.badge && (
                    <Badge className={`${
                      mockProduct.badge === "Best Seller" ? "bg-yellow-500 text-black" :
                      mockProduct.badge === "Sale" ? "bg-red-500 text-white" :
                      mockProduct.badge === "New" ? "bg-green-500 text-white" :
                      "bg-blue-500 text-white"
                    }`}>
                      {mockProduct.badge}
                    </Badge>
                  )}
                  {mockProduct.discount && (
                    <Badge className="bg-red-500 text-white">
                      -{mockProduct.discount}%
                    </Badge>
                  )}
                </div>
              </div>

              {/* Image Thumbnails */}
              <div className="flex space-x-2 overflow-x-auto">
                {mockProduct.images.map((image, index) => (
                  <button
                    key={index}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                      index === currentImageIndex 
                        ? 'border-yellow-500' 
                        : 'border-gray-200 dark:border-gray-700'
                    }`}
                    onClick={() => setCurrentImageIndex(index)}
                  >
                    <img
                      src={image}
                      alt={`${mockProduct.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              {/* Header */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="text-xs">
                    {mockProduct.brand}
                  </Badge>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsWishlisted(!isWishlisted)}
                    >
                      <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Share2 className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
                
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {mockProduct.name}
                </h1>
                
                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center space-x-1">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(mockProduct.rating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {mockProduct.rating} ({mockProduct.reviews} reviews)
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">SKU: {mockProduct.sku}</span>
                </div>
              </div>

              {/* Price */}
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <span className="text-3xl font-bold text-gray-900 dark:text-white">
                    ${mockProduct.price}
                  </span>
                  {mockProduct.originalPrice && (
                    <span className="text-xl text-gray-500 line-through">
                      ${mockProduct.originalPrice}
                    </span>
                  )}
                  {mockProduct.discount && (
                    <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                      Save ${(mockProduct.originalPrice! - mockProduct.price).toFixed(2)}
                    </Badge>
                  )}
                </div>
                <p className="text-gray-600 dark:text-gray-400">
                  {mockProduct.shortDescription}
                </p>
              </div>

              {/* Stock Status */}
              <div className="flex items-center space-x-2">
                {mockProduct.inStock ? (
                  <>
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="text-green-600 dark:text-green-400 font-medium">
                      In Stock ({mockProduct.stockCount} available)
                    </span>
                  </>
                ) : (
                  <>
                    <X className="w-5 h-5 text-red-500" />
                    <span className="text-red-600 dark:text-red-400 font-medium">
                      Out of Stock
                    </span>
                  </>
                )}
              </div>

              {/* Quantity Selector */}
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Label htmlFor="quantity" className="font-medium">
                    Quantity:
                  </Label>
                  <div className="flex items-center border rounded-lg">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= 1}
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <Input
                      id="quantity"
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-20 text-center border-0 focus:ring-0"
                      min="1"
                      max={mockProduct.stockCount}
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleQuantityChange(1)}
                      disabled={quantity >= mockProduct.stockCount}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Add to Cart */}
              <div className="space-y-3">
                <Button
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-medium py-3"
                  onClick={handleAddToCart}
                  disabled={!mockProduct.inStock || isAddingToCart}
                >
                  {isAddingToCart ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Adding to Cart...
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart - ${(mockProduct.price * quantity).toFixed(2)}
                    </>
                  )}
                </Button>
                
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={handleBuyNow}
                  disabled={!mockProduct.inStock || isBuyingNow}
                >
                  {isBuyingNow ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-4 h-4 mr-2" />
                      Buy Now - ${(mockProduct.price * quantity).toFixed(2)}
                    </>
                  )}
                </Button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Secure Payment
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Truck className="w-5 h-5 text-blue-500" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Free Shipping
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <RotateCcw className="w-5 h-5 text-purple-500" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    30-Day Returns
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Product Details Tabs */}
          <div className="mt-16">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid grid-cols-4 w-full max-w-2xl">
                <TabsTrigger value="description">Description</TabsTrigger>
                <TabsTrigger value="specifications">Specifications</TabsTrigger>
                <TabsTrigger value="reviews">Reviews ({mockProduct.reviews})</TabsTrigger>
                <TabsTrigger value="shipping">Shipping</TabsTrigger>
              </TabsList>

              <TabsContent value="description" className="mt-8">
                <div className="max-w-4xl space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Product Description</h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {mockProduct.description}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold mb-3">Key Features</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {mockProduct.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span className="text-gray-600 dark:text-gray-400">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                    <div>
                      <h4 className="font-semibold mb-2">Dimensions</h4>
                      <p className="text-gray-600 dark:text-gray-400">{mockProduct.dimensions}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Weight</h4>
                      <p className="text-gray-600 dark:text-gray-400">{mockProduct.weight}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Warranty</h4>
                      <p className="text-gray-600 dark:text-gray-400">{mockProduct.warranty}</p>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="specifications" className="mt-8">
                <div className="max-w-4xl">
                  <h3 className="text-xl font-semibold mb-6">Technical Specifications</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {Object.entries(mockProduct.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between items-center py-3 border-b border-gray-200 dark:border-gray-700">
                        <span className="font-medium text-gray-900 dark:text-white">{key}</span>
                        <span className="text-gray-600 dark:text-gray-400">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="mt-8">
                <div className="max-w-4xl space-y-8">
                  {/* Rating Overview */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-gray-900 dark:text-white">
                        {mockProduct.rating}
                      </div>
                      <div className="flex justify-center mt-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-5 h-5 ${
                              i < Math.floor(mockProduct.rating)
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        Based on {mockProduct.reviews} reviews
                      </p>
                    </div>
                    
                    <div className="md:col-span-2">
                      <h4 className="font-semibold mb-4">Rating Breakdown</h4>
                      {Object.entries(getRatingBreakdown())
                        .reverse()
                        .map(([rating, percentage]) => (
                          <div key={rating} className="flex items-center space-x-2 mb-2">
                            <span className="text-sm w-6">{rating}★</span>
                            <Progress value={percentage} className="flex-1" />
                            <span className="text-sm text-gray-600 dark:text-gray-400 w-12">
                              {percentage}%
                            </span>
                          </div>
                        ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Individual Reviews */}
                  <div className="space-y-6">
                    <h4 className="text-lg font-semibold">Customer Reviews</h4>
                    {mockReviews.map((review) => (
                      <div key={review.id} className="border-b border-gray-200 dark:border-gray-700 pb-6">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="font-medium">{review.userName}</span>
                              {review.verified && (
                                <Badge variant="secondary" className="text-xs">
                                  Verified Purchase
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center space-x-2">
                              <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-4 h-4 ${
                                      i < review.rating
                                        ? 'fill-yellow-400 text-yellow-400'
                                        : 'text-gray-300'
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="text-sm text-gray-500">{review.date}</span>
                            </div>
                          </div>
                        </div>
                        
                        <h5 className="font-medium mb-2">{review.title}</h5>
                        <p className="text-gray-600 dark:text-gray-400 mb-3">{review.comment}</p>
                        
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <Button variant="ghost" size="sm">
                            Helpful ({review.helpful})
                          </Button>
                          <Button variant="ghost" size="sm">
                            Report
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="shipping" className="mt-8">
                <div className="max-w-4xl space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Shipping Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                          <Truck className="w-5 h-5 text-blue-500" />
                          <div>
                            <h4 className="font-medium">Free Standard Shipping</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              5-7 business days
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Truck className="w-5 h-5 text-green-500" />
                          <div>
                            <h4 className="font-medium">Express Shipping - $9.99</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              2-3 business days
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Truck className="w-5 h-5 text-purple-500" />
                          <div>
                            <h4 className="font-medium">Overnight Shipping - $19.99</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Next business day
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                          <RotateCcw className="w-5 h-5 text-purple-500" />
                          <div>
                            <h4 className="font-medium">30-Day Returns</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Easy returns and exchanges
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Shield className="w-5 h-5 text-green-500" />
                          <div>
                            <h4 className="font-medium">Warranty Protection</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {mockProduct.warranty}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Related Products */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
              Related Products
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {relatedProducts.map((product) => (
                <Link key={product.id} href={`/product/${product.id}`}>
                  <Card className="group hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-0">
                      <div className="relative">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-48 object-cover rounded-t-lg group-hover:scale-105 transition-transform duration-300"
                        />
                        {product.badge && (
                          <Badge className="absolute top-2 left-2 bg-yellow-500 text-black">
                            {product.badge}
                          </Badge>
                        )}
                      </div>
                      <div className="p-4">
                        <h4 className="font-medium text-gray-900 dark:text-white mb-2 line-clamp-2">
                          {product.name}
                        </h4>
                        <div className="flex items-center space-x-1 mb-2">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3 h-3 ${
                                  i < Math.floor(product.rating)
                                    ? 'fill-yellow-400 text-yellow-400'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-gray-500">
                            ({product.reviews})
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-gray-900 dark:text-white">
                            ${product.price}
                          </span>
                          {product.originalPrice && (
                            <span className="text-sm text-gray-500 line-through">
                              ${product.originalPrice}
                            </span>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Image Modal */}
        {showImageModal && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="relative max-w-4xl max-h-[90vh] w-full">
              <Button
                variant="ghost"
                size="sm"
                className="absolute top-4 right-4 text-white hover:bg-white/20 z-10"
                onClick={() => setShowImageModal(false)}
              >
                <X className="w-6 h-6" />
              </Button>
              
              <img
                src={mockProduct.images[currentImageIndex]}
                alt={mockProduct.name}
                className="w-full h-auto max-h-full object-contain"
                style={{ transform: `scale(${zoomLevel})` }}
              />
              
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {mockProduct.images.map((_, index) => (
                  <button
                    key={index}
                    className={`w-3 h-3 rounded-full ${
                      index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                    }`}
                    onClick={() => setCurrentImageIndex(index)}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </MainEcommerceLayout>
  );
}