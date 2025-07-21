import { useParams, useLocation, Link } from "wouter";
import { useState, useEffect } from "react";
import { Star, Heart, ShoppingCart, Eye, Share2, Shield, Truck, RotateCcw, Home, ChevronRight, Plus, Minus, Check, X, ChevronLeft, ChevronRight as ChevronRightIcon, Loader2, CreditCard, MapPin, Clock, Package, Zap, MessageCircle, Camera, Video, Users, Award, TrendingUp, Palette, Ruler, Package2, Gift, ArrowRight, ExternalLink, ZoomIn, RotateCw, Play, Volume2, Share, Copy, Facebook, Twitter, Instagram, Mail, Phone, HelpCircle, ThumbsUp, ThumbsDown, AlertTriangle, CheckCircle, Monitor, Cable, BookOpen, Edit, Box, Smartphone, Hand, Watch, Headphones, TrendingDown, Activity, Linkedin, Youtube, Bell, Scale } from "lucide-react";
import { FaPinterest, FaTiktok } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import MainEcommerceLayout from "@/components/layout/MainEcommerceLayout";

interface ProductVariant {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  stockCount: number;
  images: string[];
  attributes: { [key: string]: string };
}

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
  variants?: ProductVariant[];
  colors?: Array<{name: string, value: string, images: string[]}>;
  sizes?: Array<{name: string, available: boolean, price?: number}>;
  bulkPricing?: Array<{minQty: number, price: number, savings: string}>;
  shippingInfo?: {
    freeShipping: boolean;
    estimatedDays: number;
    cost?: number;
  };
  trustBadges?: Array<{name: string, icon: string}>;
  videoUrl?: string;
  ar360Images?: string[];
  frequentlyBought?: Array<{id: string, name: string, price: number, image: string}>;
  customerReviews?: Array<{name: string, rating: number, comment: string, date: string, verified: boolean, helpful: number}>;
  qa?: Array<{question: string, answer: string, askedBy: string, answeredBy: string, questionDate: string, answerDate: string}>;
  recentlyViewed?: Array<{id: string, name: string, price: number, image: string, rating: number}>;
  bundleProducts?: Array<{name: string, price: number, image: string}>;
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
  images?: string[];
  videoUrl?: string;
  purchaseType?: 'verified' | 'gift' | 'sample';
  response?: {
    author: string;
    date: string;
    message: string;
  };
}

interface QAItem {
  id: string;
  question: string;
  answer?: string;
  askDate: string;
  answerDate?: string;
  helpful: number;
  userName: string;
  answeredBy?: string;
  category: 'product' | 'shipping' | 'technical' | 'compatibility';
}

const mockProduct: Product = {
  id: "1",
  name: "Premium Wireless Headphones",
  price: 299.99,
  originalPrice: 399.99,
  images: [
    "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&h=800&fit=crop",
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&h=800&fit=crop",
    "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop",
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop"
  ],
  rating: 4.5,
  reviews: 324,
  badge: "Best Seller",
  category: "Electronics",
  brand: "AudioTech",
  inStock: true,
  stockCount: 15,
  discount: 25,
  isPopular: true,
  isNew: false,
  description: "Experience premium sound quality with our latest wireless headphones. Featuring advanced noise cancellation, 30-hour battery life, and superior comfort for all-day wear.",
  shortDescription: "Premium wireless headphones with noise cancellation and 30-hour battery life.",
  specifications: {
    "Driver Size": "40mm",
    "Frequency Response": "20Hz - 20kHz",
    "Battery Life": "30 hours",
    "Bluetooth Version": "5.0",
    "Weight": "250g",
    "Charging Time": "2 hours"
  },
  features: [
    "Active Noise Cancellation",
    "30-hour battery life",
    "Quick charge - 5 min for 3 hours",
    "Premium leather ear cups",
    "Foldable design",
    "Built-in microphone"
  ],
  dimensions: "7.5 x 8.5 x 3.5 inches",
  weight: "250g",
  warranty: "2 years",
  sku: "ATH-WH-001",
  colors: [
    { name: "Midnight Black", value: "#000000", images: ["https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&h=800&fit=crop"] },
    { name: "Silver", value: "#C0C0C0", images: ["https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&h=800&fit=crop"] },
    { name: "Rose Gold", value: "#E6B8A2", images: ["https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop"] }
  ],
  sizes: [
    { name: "Standard", available: true },
    { name: "Compact", available: true, price: 279.99 }
  ],
  bulkPricing: [
    { minQty: 1, price: 299.99, savings: "0%" },
    { minQty: 2, price: 284.99, savings: "5%" },
    { minQty: 5, price: 269.99, savings: "10%" },
    { minQty: 10, price: 254.99, savings: "15%" }
  ],
  shippingInfo: {
    freeShipping: true,
    estimatedDays: 2,
    cost: 0
  },
  trustBadges: [
    { name: "2-Year Warranty", icon: "shield" },
    { name: "30-Day Returns", icon: "rotate-ccw" },
    { name: "Fast Shipping", icon: "truck" },
    { name: "Secure Payment", icon: "credit-card" }
  ],
  videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  ar360Images: [
    "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&h=800&fit=crop",
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&h=800&fit=crop"
  ],
  frequentlyBought: [
    { id: "acc-1", name: "Carrying Case", price: 29.99, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop" },
    { id: "acc-2", name: "Audio Cable", price: 19.99, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop" }
  ],
  customerReviews: [
    { name: "Sarah M.", rating: 5, comment: "Outstanding quality and comfort. These headphones exceeded my expectations!", date: "Jan 15, 2024", verified: true, helpful: 23 },
    { name: "Mike R.", rating: 4, comment: "Great for work calls. Clear audio quality and comfortable for long meetings.", date: "Jan 12, 2024", verified: true, helpful: 18 },
    { name: "Lisa P.", rating: 5, comment: "Perfect sound quality and the battery lasts all day. Highly recommended!", date: "Jan 10, 2024", verified: true, helpful: 15 }
  ],
  qa: [
    { question: "Are these compatible with iPhone 15?", answer: "Yes, these headphones are fully compatible with iPhone 15 and all Bluetooth-enabled devices.", askedBy: "Alex K.", answeredBy: "AudioTech Expert", questionDate: "Jan 10, 2024", answerDate: "Jan 10, 2024" },
    { question: "How long does shipping take to New Zealand?", answer: "Standard shipping to New Zealand takes 2-3 business days, with free shipping on orders over $50.", askedBy: "Emma W.", answeredBy: "Customer Service", questionDate: "Jan 8, 2024", answerDate: "Jan 9, 2024" }
  ],
  recentlyViewed: [
    { id: "2", name: "Wireless Earbuds Pro", price: 199.99, image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400&h=400&fit=crop", rating: 4.3 },
    { id: "3", name: "Gaming Headset", price: 149.99, image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=400&h=400&fit=crop", rating: 4.7 },
    { id: "4", name: "Bluetooth Speaker", price: 79.99, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop", rating: 4.2 }
  ],
  bundleProducts: [
    { name: "Carrying Case", price: 29.99, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop" },
    { name: "Audio Cable", price: 19.99, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop" }
  ]
};

// Enhanced mock data with new features
const mockReviews: Review[] = [
  {
    id: "1",
    userId: "user1",
    userName: "Sarah M.",
    rating: 5,
    title: "Outstanding quality and comfort",
    comment: "These headphones exceeded my expectations. The noise cancellation is incredible and the battery life is as advertised.",
    date: "2024-01-15",
    verified: true,
    helpful: 23,
    images: ["https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=300&fit=crop"],
    purchaseType: "verified",
    response: {
      author: "AudioTech Support",
      date: "2024-01-16",
      message: "Thank you Sarah! We're thrilled you're enjoying your new headphones."
    }
  },
  {
    id: "2",
    userId: "user2",
    userName: "Mike R.",
    rating: 4,
    title: "Great for work calls",
    comment: "Perfect for my home office setup. Clear audio quality and comfortable for long meetings.",
    date: "2024-01-12",
    verified: true,
    helpful: 18,
    purchaseType: "verified"
  }
];

const mockQA: QAItem[] = [
  {
    id: "1",
    question: "Are these compatible with iPhone 15?",
    answer: "Yes, these headphones are fully compatible with iPhone 15 and all Bluetooth-enabled devices.",
    askDate: "2024-01-10",
    answerDate: "2024-01-10",
    helpful: 15,
    userName: "Alex K.",
    answeredBy: "AudioTech Expert",
    category: "compatibility"
  },
  {
    id: "2",
    question: "How long does shipping take to New Zealand?",
    answer: "Standard shipping to New Zealand takes 2-3 business days, with free shipping on orders over $50.",
    askDate: "2024-01-08",
    answerDate: "2024-01-09",
    helpful: 12,
    userName: "Emma W.",
    answeredBy: "Customer Service",
    category: "shipping"
  }
];

const relatedProducts = [
  {
    id: "2",
    name: "Wireless Earbuds Pro",
    price: 199.99,
    originalPrice: 249.99,
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400&h=400&fit=crop",
    rating: 4.3,
    reviews: 156,
    badge: "New"
  },
  {
    id: "3",
    name: "Gaming Headset",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=400&h=400&fit=crop",
    rating: 4.7,
    reviews: 89,
    badge: "Sale"
  },
  {
    id: "4",
    name: "Bluetooth Speaker",
    price: 79.99,
    originalPrice: 99.99,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
    rating: 4.2,
    reviews: 234
  },
  {
    id: "5",
    name: "Wireless Charging Pad",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1609592173031-0a5b8e6d6f2e?w=400&h=400&fit=crop",
    rating: 4.0,
    reviews: 78,
    badge: "Best Seller"
  }
];

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  // Product data state
  const [product, setProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState<any[]>([]);
  
  // Enhanced state management
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isBuyingNow, setIsBuyingNow] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  // Product variant states
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [currentPrice, setCurrentPrice] = useState(0);
  
  // Advanced features states
  const [show360View, setShow360View] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [showARView, setShowARView] = useState(false);
  const [deliveryDate, setDeliveryDate] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [showShippingCalculator, setShowShippingCalculator] = useState(false);
  
  // Social proof and urgency states
  const [currentViewers, setCurrentViewers] = useState(12);
  const [recentPurchases, setRecentPurchases] = useState<Array<{name: string, time: string, location: string}>>([]);
  const [showRecentPurchase, setShowRecentPurchase] = useState(false);
  
  // Mobile optimizations  
  const [showStickyCart, setShowStickyCart] = useState(false);
  const [showMobileGallery, setShowMobileGallery] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [showQAModal, setShowQAModal] = useState(false);

  // Fetch products data and find the specific product
  useEffect(() => {
    const fetchProductData = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('/api/products');
        const productsData = await response.json();
        setProducts(productsData);
        
        // Find the product based on the URL slug (id parameter)
        const productSlug = id;
        
        const foundProduct = productsData.find((p: any) => {
          const nameSlug = p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
          return nameSlug === productSlug;
        });
        
        if (foundProduct) {
          // Convert API product to our Product interface format
          const convertedProduct: Product = {
            id: foundProduct.id,
            name: foundProduct.name,
            price: parseFloat(foundProduct.price),
            originalPrice: foundProduct.originalPrice ? parseFloat(foundProduct.originalPrice) : parseFloat(foundProduct.price),
            images: foundProduct.images || [foundProduct.imageUrl],
            rating: parseFloat(foundProduct.rating),
            reviews: foundProduct.reviewCount || foundProduct.reviews || 0,
            badge: foundProduct.isNew ? 'New' : foundProduct.isBestseller ? 'Bestseller' : foundProduct.isOnSale ? 'Sale' : undefined,
            category: foundProduct.category,
            brand: foundProduct.brand,
            inStock: foundProduct.isInStock !== false,
            stockCount: foundProduct.stockQuantity || 10,
            discount: foundProduct.discountPercentage,
            isPopular: foundProduct.isBestseller,
            isNew: foundProduct.isNew,
            description: foundProduct.description || "Premium quality product with excellent features and performance.",
            shortDescription: foundProduct.shortDescription || foundProduct.description?.substring(0, 100) + "..." || "Quality product",
            specifications: foundProduct.specifications || mockProduct.specifications,
            features: foundProduct.features || mockProduct.features,
            dimensions: foundProduct.dimensions,
            weight: foundProduct.weight,
            warranty: foundProduct.warranty || "1 year",
            sku: foundProduct.sku || foundProduct.id,
            colors: foundProduct.colors || mockProduct.colors,
            sizes: foundProduct.sizes || mockProduct.sizes,
            shippingInfo: foundProduct.shippingInfo || mockProduct.shippingInfo,
            trustBadges: foundProduct.trustBadges || mockProduct.trustBadges
          };
          
          setProduct(convertedProduct);
          setSelectedColor(convertedProduct.colors?.[0]?.name || '');
          setSelectedSize(convertedProduct.sizes?.[0]?.name || '');
          setCurrentPrice(convertedProduct.price);
        } else {
          // Fallback to mock product if not found
          setProduct(mockProduct);
          setSelectedColor(mockProduct.colors?.[0]?.name || '');
          setSelectedSize(mockProduct.sizes?.[0]?.name || '');
          setCurrentPrice(mockProduct.price);
        }
        
        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching product:', error);
        // Fallback to mock product on error
        setProduct(mockProduct);
        setSelectedColor(mockProduct.colors?.[0]?.name || '');
        setSelectedSize(mockProduct.sizes?.[0]?.name || '');
        setCurrentPrice(mockProduct.price);
        setIsLoading(false);
      }
    };

    fetchProductData();
    
    // Social proof data simulation
    const purchases = [
      { name: "Sarah M.", time: "2 minutes ago", location: "Auckland" },
      { name: "James K.", time: "8 minutes ago", location: "Wellington" },
      { name: "Lisa P.", time: "15 minutes ago", location: "Christchurch" },
      { name: "Mike R.", time: "23 minutes ago", location: "Hamilton" },
      { name: "Emma W.", time: "31 minutes ago", location: "Tauranga" }
    ];
    setRecentPurchases(purchases);
    
    // Mobile sticky cart detection
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const shouldShow = scrolled > 400;
      setShowStickyCart(shouldShow);
    };
    
    window.addEventListener('scroll', handleScroll);
    
    // Simulate live viewer count changes
    const viewerInterval = setInterval(() => {
      setCurrentViewers(prev => {
        const change = Math.floor(Math.random() * 5) - 2; // -2 to +2 change
        const newCount = Math.max(8, Math.min(25, prev + change));
        return newCount;
      });
    }, 8000); // Update every 8 seconds
    
    // Show recent purchase notifications periodically
    const purchaseInterval = setInterval(() => {
      setShowRecentPurchase(true);
      setTimeout(() => setShowRecentPurchase(false), 4000);
    }, 12000); // Show every 12 seconds, hide after 4 seconds
    
    return () => {
      clearInterval(viewerInterval);
      clearInterval(purchaseInterval);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [id]);

  // Calculate delivery date when product changes
  useEffect(() => {
    if (product) {
      const today = new Date();
      const deliveryDays = product.shippingInfo?.estimatedDays || 2;
      const delivery = new Date(today);
      delivery.setDate(today.getDate() + deliveryDays);
      setDeliveryDate(delivery.toLocaleDateString('en-NZ', { 
        weekday: 'long', 
        month: 'long', 
        day: 'numeric' 
      }));
    }
  }, [product]);

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= mockProduct.stockCount) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = async () => {
    setIsAddingToCart(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsAddingToCart(false);
    toast({
      title: "Added to Cart",
      description: `${quantity} x ${mockProduct.name} added to your cart`,
    });
  };

  const handleBuyNow = async () => {
    setIsBuyingNow(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsBuyingNow(false);
    setLocation("/checkout");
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
  
  // Enhanced handler functions for new features
  const handleColorChange = (color: string) => {
    setSelectedColor(color);
    const colorData = mockProduct.colors?.find(c => c.name === color);
    if (colorData && colorData.images.length > 0) {
      setCurrentImageIndex(0);
      // Update images based on color selection
    }
  };
  
  const handleSizeChange = (size: string) => {
    setSelectedSize(size);
    const sizeData = mockProduct.sizes?.find(s => s.name === size);
    if (sizeData?.price) {
      setCurrentPrice(sizeData.price);
    } else {
      setCurrentPrice(mockProduct.price);
    }
  };
  
  const calculateShipping = () => {
    if (!zipCode) {
      toast({
        title: "Enter ZIP Code",
        description: "Please enter your ZIP code to calculate shipping",
        variant: "destructive"
      });
      return;
    }
    
    if (zipCode.length < 4) {
      toast({
        title: "Invalid ZIP Code",
        description: "Please enter a valid ZIP code (at least 4 digits)",
        variant: "destructive"
      });
      return;
    }
    
    // Simulate shipping calculation with realistic data
    setTimeout(() => {
      const isRemoteArea = ['9999', '8888', '7777'].includes(zipCode);
      const shippingCost = isRemoteArea ? 'NZ$15.99' : 'FREE';
      const deliveryTime = isRemoteArea ? '5-7 business days' : '2-3 business days';
      
      toast({
        title: "Shipping Calculated ✓",
        description: `Shipping to ${zipCode}: ${shippingCost} - Delivery in ${deliveryTime}`,
      });
    }, 800);
  };
  
  const shareProduct = async (platform: string) => {
    const url = window.location.href;
    const title = mockProduct.name;
    const description = `Check out ${title} - ${mockProduct.shortDescription}`;
    
    if (platform === 'copy') {
      navigator.clipboard.writeText(url);
      toast({
        title: "Link Copied",
        description: "Product link copied to clipboard",
      });
    } else if (platform === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
    } else if (platform === 'twitter') {
      window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`, '_blank');
    } else if (platform === 'instagram') {
      // Instagram doesn't support direct URL sharing, so copy link with toast message
      navigator.clipboard.writeText(url);
      toast({
        title: "Link Copied",
        description: "Paste this link in your Instagram story or bio",
      });
    } else if (platform === 'pinterest') {
      const imageUrl = mockProduct.images[0];
      window.open(`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&media=${encodeURIComponent(imageUrl)}&description=${encodeURIComponent(description)}`, '_blank');
    } else if (platform === 'share') {
      // Use Web Share API if available, otherwise fallback to copy
      if (navigator.share) {
        try {
          await navigator.share({
            title: title,
            text: description,
            url: url,
          });
        } catch (error) {
          // User cancelled or error occurred, copy as fallback
          navigator.clipboard.writeText(url);
          toast({
            title: "Link Copied",
            description: "Product link copied to clipboard",
          });
        }
      } else {
        navigator.clipboard.writeText(url);
        toast({
          title: "Link Copied",
          description: "Product link copied to clipboard",
        });
      }
    } else if (platform === 'email') {
      window.open(`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${description}\n\n${url}`)}`, '_blank');
    }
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

  if (!product) {
    return (
      <MainEcommerceLayout>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
          <div className="text-center">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-sm">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Product Not Found</h1>
              <p className="text-gray-600 dark:text-gray-400 mb-6">The product you're looking for doesn't exist or has been removed.</p>
              <div className="flex space-x-4 justify-center">
                <Button onClick={() => setLocation('/shop')} className="bg-yellow-500 hover:bg-yellow-600 text-black">
                  Browse All Products
                </Button>
                <Button onClick={() => setLocation('/')} variant="outline">
                  Go to Homepage
                </Button>
              </div>
            </div>
          </div>
        </div>
      </MainEcommerceLayout>
    );
  }

  return (
    <MainEcommerceLayout>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Breadcrumb */}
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
            <Link href={`/categories/${product?.category.toLowerCase()}`} className="hover:text-yellow-500">
              {product?.category}
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 dark:text-white font-medium">
              {product?.name}
            </span>
          </nav>
        </div>

        <div className="max-w-[1500px] mx-auto px-4 py-6">
          {/* Product Details Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-5 mb-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Product Images */}
              <div className="space-y-3">
                {/* Main Image */}
                <div className="relative group">
                  <div className="aspect-square bg-gray-50 dark:bg-gray-700 rounded-lg overflow-hidden border border-gray-100 dark:border-gray-600">
                    <img
                      src={product?.images?.[currentImageIndex] || product?.images?.[0]}
                      alt={product?.name}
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
                    {product?.badge && (
                      <Badge className={`${
                        product.badge === "Best Seller" ? "bg-yellow-500 text-black" :
                        product.badge === "Sale" ? "bg-red-500 text-white" :
                        product.badge === "New" ? "bg-green-500 text-white" :
                        "bg-blue-500 text-white"
                      }`}>
                        {product.badge}
                      </Badge>
                    )}
                    {product?.discount && (
                      <Badge className="bg-red-500 text-white">
                        -{product.discount}%
                      </Badge>
                    )}
                  </div>
                  
                  {/* Action Icons - Same format as Categories Page */}
                  <div className="absolute top-4 bottom-4 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 flex flex-col justify-between">
                    <div className="flex flex-col justify-between h-full">
                      {/* Compare */}
                      <button 
                        className="p-2 sm:p-3 md:p-2 rounded-full hover:scale-110 transition-all duration-200 touch-manipulation min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] md:min-w-[36px] md:min-h-[36px] flex items-center justify-center" 
                        title="Compare"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toast({
                            title: "Added to Compare",
                            description: `${product?.name} has been added to comparison.`,
                          });
                        }}
                      >
                        <Scale className="w-4 h-4 sm:w-5 sm:h-5 md:w-4 md:h-4 drop-shadow-md"
                               style={{color: 'var(--primary-color)'}} />
                      </button>
                      
                      {/* Favourite */}
                      <button 
                        className="p-2 sm:p-3 md:p-2 rounded-full hover:scale-110 transition-all duration-200 touch-manipulation min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] md:min-w-[36px] md:min-h-[36px] flex items-center justify-center" 
                        title="Add to Favourites"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toast({
                            title: "Added to Favourites",
                            description: `${product?.name} has been added to your favourites.`,
                          });
                        }}
                      >
                        <Heart className="w-4 h-4 sm:w-5 sm:h-5 md:w-4 md:h-4 drop-shadow-md"
                               style={{color: 'var(--primary-color)'}} />
                      </button>
                      
                      {/* Price Alert */}
                      <button 
                        className="p-2 sm:p-3 md:p-2 rounded-full hover:scale-110 transition-all duration-200 touch-manipulation min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] md:min-w-[36px] md:min-h-[36px] flex items-center justify-center" 
                        title="Set Price Alert"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toast({
                            title: "Price Alert Set",
                            description: `You'll be notified when ${product?.name} price drops.`,
                          });
                        }}
                      >
                        <Bell className="w-4 h-4 sm:w-5 sm:h-5 md:w-4 md:h-4 drop-shadow-md"
                              style={{color: 'var(--primary-color)'}} />
                      </button>
                      
                      {/* Quick View */}
                      <button 
                        className="p-2 sm:p-3 md:p-2 rounded-full hover:scale-110 transition-all duration-200 touch-manipulation min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] md:min-w-[36px] md:min-h-[36px] flex items-center justify-center" 
                        title="Quick View"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setShowImageModal(true);
                        }}
                      >
                        <Eye className="w-4 h-4 sm:w-5 sm:h-5 md:w-4 md:h-4 drop-shadow-lg" 
                             style={{color: 'var(--primary-color)'}} />
                      </button>
                      
                      {/* Wishlist */}
                      <button 
                        className="p-2 sm:p-3 md:p-2 rounded-full hover:scale-110 transition-all duration-200 touch-manipulation min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] md:min-w-[36px] md:min-h-[36px] flex items-center justify-center" 
                        title="Add to Wishlist"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toast({
                            title: "Added to Wishlist",
                            description: `${product?.name} has been added to your wishlist.`,
                          });
                        }}
                      >
                        <Star className="w-4 h-4 sm:w-5 sm:h-5 md:w-4 md:h-4 drop-shadow-md"
                              style={{color: 'var(--primary-color)'}} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Enhanced Image Actions */}
                <div className="flex justify-between items-center">
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowImageModal(true)}
                      className="text-gray-600 dark:text-gray-300"
                    >
                      <ZoomIn className="w-4 h-4 mr-2" />
                      Zoom
                    </Button>
                    {product?.videoUrl && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowVideoModal(true)}
                        className="text-gray-600 dark:text-gray-300"
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Video
                      </Button>
                    )}
                    {product?.ar360Images && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShow360View(true)}
                        className="text-gray-600 dark:text-gray-300"
                      >
                        <RotateCw className="w-4 h-4 mr-2" />
                        360°
                      </Button>
                    )}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => shareProduct('copy')}
                    className="text-gray-600 dark:text-gray-300"
                  >
                    <Share className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </div>



                {/* Image Thumbnails */}
                <div className="flex space-x-2 overflow-x-auto">
                  {product?.images?.map((image, index) => (
                    <button
                      key={index}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                        index === currentImageIndex 
                          ? 'border-yellow-500 shadow-md' 
                          : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                      }`}
                      onClick={() => setCurrentImageIndex(index)}
                    >
                      <img
                        src={image}
                        alt={`${product?.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>

                {/* Content Tiles - Fill Empty Space */}
                <div className="mt-6 space-y-4">
                  {/* Customer Confidence Tile */}
                  <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg p-4">
                    <h4 className="text-lg font-semibold mb-3 flex items-center">
                      <Shield className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                      Customer Confidence
                    </h4>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Rating</span>
                        <div className="flex items-center space-x-1">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className={`w-3 h-3 ${i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                            ))}
                          </div>
                          <span className="font-semibold">4.8</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Reviews</span>
                        <span className="font-semibold">{product?.reviews}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Would Buy Again</span>
                        <span className="font-semibold text-green-600">94%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Recommend</span>
                        <span className="font-semibold text-green-600">96%</span>
                      </div>
                    </div>
                  </div>

                  {/* Recent Activity Tile */}
                  <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                    <h4 className="text-lg font-semibold mb-3 flex items-center">
                      <Activity className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                      Recent Activity
                    </h4>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 p-2 bg-green-50 dark:bg-green-900/20 rounded-md">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        <div className="flex-1 text-sm">
                          <span className="font-semibold">Sarah</span> bought this <span className="text-gray-500">2 min ago</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-md">
                        <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                        <div className="flex-1 text-sm">
                          <span className="font-semibold">Michael</span> added to wishlist <span className="text-gray-500">5 min ago</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded-md">
                        <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                        <div className="flex-1 text-sm">
                          <span className="font-semibold">Emma</span> left 5-star review <span className="text-gray-500">8 min ago</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Why Choose This Product Tile */}
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-4">
                    <h4 className="text-lg font-semibold mb-3 flex items-center">
                      <CheckCircle className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                      Why Choose This Product?
                    </h4>
                    <div className="space-y-2">
                      <div className="flex items-start space-x-2">
                        <Check className="w-4 h-4 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        <span className="text-sm text-gray-700 dark:text-gray-300">Premium build quality with 2-year warranty</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <Check className="w-4 h-4 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        <span className="text-sm text-gray-700 dark:text-gray-300">40-hour battery life & quick charging</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <Check className="w-4 h-4 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        <span className="text-sm text-gray-700 dark:text-gray-300">Active noise cancellation technology</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <Check className="w-4 h-4 mt-0.5" style={{ color: 'var(--primary-color)' }} />
                        <span className="text-sm text-gray-700 dark:text-gray-300">Free shipping & 30-day returns</span>
                      </div>
                    </div>
                  </div>





                  {/* Quick Stats Tile */}
                  <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-lg p-4">
                    <h4 className="text-lg font-semibold mb-3 flex items-center">
                      <TrendingUp className="w-5 h-5 mr-2" style={{ color: 'var(--primary-color)' }} />
                      Quick Stats
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">4.8</div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">Average Rating</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">2.1K</div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">Units Sold</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">96%</div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">Recommend</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-600">24h</div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">Fast Shipping</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Info */}
              <div className="space-y-5">
                {/* Header */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className="text-xs">
                      {product?.brand}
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
                    {product?.name}
                  </h1>
                  
                  <div className="flex items-center space-x-4 mb-3">
                    <div className="flex items-center space-x-1">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(product?.rating || 0)
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {product?.rating} ({product?.reviews} reviews)
                      </span>
                    </div>
                    <span className="text-sm text-gray-500">SKU: {product?.sku}</span>
                  </div>
                </div>



                {/* Color Selection */}
                {product?.colors && product.colors.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Label className="text-sm font-medium">Color:</Label>
                      <span className="text-sm text-gray-600 dark:text-gray-400">{selectedColor}</span>
                    </div>
                    <div className="flex space-x-2">
                      {product.colors.map((color) => (
                        <button
                          key={color.name}
                          className={`w-8 h-8 rounded-full border-2 transition-all ${
                            selectedColor === color.name 
                              ? 'border-gray-900 dark:border-white shadow-md' 
                              : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
                          }`}
                          style={{ backgroundColor: color.value }}
                          onClick={() => handleColorChange(color.name)}
                          title={color.name}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Size Selection */}
                {product?.sizes && product.sizes.length > 0 && (
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Size:</Label>
                    <div className="flex space-x-2">
                      {product.sizes.map((size) => (
                        <button
                          key={size.name}
                          className={`px-4 py-2 border rounded-lg text-sm transition-all ${
                            selectedSize === size.name
                              ? 'border-yellow-500 bg-yellow-50 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-200'
                              : size.available
                              ? 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
                              : 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                          }`}
                          onClick={() => size.available && handleSizeChange(size.name)}
                          disabled={!size.available}
                        >
                          {size.name}
                          {size.price && size.price !== product.price && (
                            <span className="ml-1 text-xs">+${(size.price - product.price).toFixed(2)}</span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Price */}
                <div className="space-y-2">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl font-bold text-gray-900 dark:text-white">
                      ${currentPrice.toFixed(2)}
                    </span>
                    {product?.originalPrice && (
                      <span className="text-xl text-gray-500 line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                    {product?.discount && (
                      <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                        Save ${((product.originalPrice || 0) - currentPrice).toFixed(2)}
                      </Badge>
                    )}
                  </div>

                  {/* Bulk Pricing */}
                  {product?.bulkPricing && quantity >= 2 && (
                    <div className="space-y-1 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                      <div className="text-sm font-medium text-blue-800 dark:text-blue-200">
                        Bulk Pricing Available:
                      </div>
                      {product.bulkPricing.map((tier) => (
                        <div key={tier.minQty} className="flex justify-between text-sm text-blue-700 dark:text-blue-300">
                          <span>Buy {tier.minQty}+ units</span>
                          <span className="font-semibold">${tier.price}/each ({tier.savings} off)</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Short Description */}
                <p className="text-gray-600 dark:text-gray-400">
                  {mockProduct.shortDescription}
                </p>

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
                <div className="space-y-3">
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

                {/* Price History Chart */}
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                      Price History (Last 6 Months)
                    </h4>
                    <div className="flex items-center text-xs text-blue-600 dark:text-blue-400">
                      <TrendingDown className="w-3 h-3 mr-1" />
                      Lowest price in 60 days
                    </div>
                  </div>
                  <div className="h-20 bg-white dark:bg-gray-700 rounded p-2 relative">
                    {/* Simple price trend visualization */}
                    <svg width="100%" height="100%" viewBox="0 0 300 60" className="text-red-500">
                      <polyline
                        points="0,45 50,35 100,40 150,30 200,25 250,20 300,15"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <circle cx="300" cy="15" r="3" fill="currentColor" />
                    </svg>
                    <div className="absolute bottom-1 left-2 text-xs text-gray-500">6 months ago</div>
                    <div className="absolute bottom-1 right-2 text-xs text-green-600 font-semibold">Today</div>
                  </div>
                  <div className="flex justify-between mt-2 text-xs text-gray-600 dark:text-gray-400">
                    <span>Highest: $1,899.00</span>
                    <span>Average: $1,549.00</span>
                    <button 
                      className="hover:underline"
                      style={{ color: 'var(--primary-color)' }}
                      onClick={() => console.log('Set Price Alert')}
                    >
                      Set Price Alert
                    </button>
                  </div>
                </div>

                {/* Consolidated Shipping Information */}
                <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Shipping & Delivery</h4>
                  
                  {/* Delivery Options */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between p-2 bg-green-50 dark:bg-green-900/20 rounded">
                      <div className="flex items-center">
                        <Truck className="w-4 h-4 text-green-600 mr-2" />
                        <span className="text-sm">Standard Shipping (5-7 days)</span>
                      </div>
                      <span className="text-sm font-semibold text-green-600">FREE</span>
                    </div>
                    <div className="flex items-center justify-between p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded">
                      <div className="flex items-center">
                        <Zap className="w-4 h-4 text-orange-600 mr-2" />
                        <span className="text-sm">Express Shipping (2-3 days)</span>
                      </div>
                      <span className="text-sm font-semibold">$19.99</span>
                    </div>
                  </div>

                  {/* Fast Shipping Banner */}
                  {mockProduct.shippingInfo && (
                    <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg p-3 border border-green-200 dark:border-green-800 mb-4">
                      <div className="flex items-center space-x-2 mb-1">
                        <Truck className="w-5 h-5 text-green-600" />
                        <span className="font-semibold text-green-800 dark:text-green-200">
                          {mockProduct.shippingInfo.freeShipping ? 'Fast Shipping' : `Shipping $${mockProduct.shippingInfo.cost}`}
                        </span>
                      </div>
                      <div className="text-sm text-green-700 dark:text-green-300">
                        <p>Estimated delivery: <span className="font-semibold">{deliveryDate}</span></p>
                        <p className="text-xs mt-1">Order within the next 4 hours for guaranteed delivery</p>
                      </div>
                    </div>
                  )}

                  {/* Shipping Calculator */}
                  <div className="space-y-2 mb-3">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-gray-500" />
                      <span className="text-sm font-medium">Check delivery to your area:</span>
                    </div>
                    <div className="flex space-x-2">
                      <Input
                        placeholder="Enter ZIP code"
                        value={zipCode}
                        onChange={(e) => setZipCode(e.target.value)}
                        className="flex-1"
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={calculateShipping}
                      >
                        Check
                      </Button>
                    </div>
                  </div>

                  {/* Shipping Notes */}
                  <p className="text-xs text-gray-500 border-t pt-2">
                    Order by 2 PM for same-day delivery • Ships within 2-3 business days
                  </p>
                </div>

                {/* Trust Badges */}
                {mockProduct.trustBadges && (
                  <div className="grid grid-cols-2 gap-2 pt-3 border-t">
                    {mockProduct.trustBadges.map((badge, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        {badge.icon === 'shield' && <Shield className="w-4 h-4" style={{ color: 'var(--primary-color)' }} />}
                        {badge.icon === 'truck' && <Truck className="w-4 h-4" style={{ color: 'var(--primary-color)' }} />}
                        {badge.icon === 'rotate-ccw' && <RotateCcw className="w-4 h-4" style={{ color: 'var(--primary-color)' }} />}
                        {badge.icon === 'credit-card' && <CreditCard className="w-4 h-4" style={{ color: 'var(--primary-color)' }} />}
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {badge.name}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Share Product */}
                <div className="flex items-center justify-between pt-3 border-t">
                  <span className="text-sm font-medium">Share this product:</span>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => shareProduct('facebook')}
                    >
                      <Facebook className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => shareProduct('twitter')}
                    >
                      <Twitter className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => shareProduct('instagram')}
                    >
                      <Instagram className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => shareProduct('pinterest')}
                    >
                      <FaPinterest className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => shareProduct('share')}
                    >
                      <Share2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => shareProduct('email')}
                    >
                      <Mail className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => shareProduct('copy')}
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Payment Options */}
                <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white">Payment Options</h4>
                    <button 
                      className="text-xs hover:underline"
                      style={{ color: 'var(--primary-color)' }}
                    >
                      See All Plans
                    </button>
                  </div>
                  <div className="space-y-2">
                    <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Pay in Full</span>
                        <span className="text-lg font-bold">${(currentPrice * quantity).toFixed(2)}</span>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">One-time payment</p>
                    </div>
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-sm font-medium">Pay in 4</span>
                          <span className="text-xs text-green-600 ml-2 bg-green-100 dark:bg-green-900/40 px-1.5 py-0.5 rounded">Interest-free</span>
                        </div>
                        <span className="text-lg font-bold">${(currentPrice * quantity / 4).toFixed(2)}</span>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Every 2 weeks</p>
                    </div>
                  </div>
                </div>

                {/* Add to Cart */}
                <div className="space-y-2">
                  <Button
                    className="w-full h-12 text-base font-semibold"
                    style={{ backgroundColor: 'var(--primary-color)', color: 'white' }}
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
                        Add to Cart - ${(currentPrice * quantity).toFixed(2)}
                      </>
                    )}
                  </Button>

                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      className="h-11 bg-black text-white hover:bg-gray-800"
                      onClick={() => console.log('Buy with GPay')}
                      disabled={!mockProduct.inStock}
                    >
                      Buy with GPay
                    </Button>
                    <Button
                      variant="outline"
                      className="h-11 border-blue-200 text-blue-600 hover:bg-blue-50 dark:border-blue-800 dark:text-blue-400 dark:hover:bg-blue-900/20"
                      onClick={handleBuyNow}
                      disabled={!mockProduct.inStock || isBuyingNow}
                    >
                      {isBuyingNow ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        'Buy Now'
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>



          {/* AR & 3D Experience */}
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg p-6 mb-6">
            <div className="flex items-center space-x-2 mb-4">
              <Eye className="w-6 h-6" style={{ color: 'var(--primary-color)' }} />
              <h3 className="text-xl font-semibold">AR & 3D Experience</h3>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                <Eye className="w-4 h-4 mr-2" />
                View in AR
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Box className="w-4 h-4 mr-2" />
                3D Model
              </Button>
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                <Ruler className="w-4 h-4 mr-2" />
                Size Guide
              </Button>
              <Button className="bg-yellow-600 hover:bg-yellow-700 text-white">
                <Smartphone className="w-4 h-4 mr-2" />
                Try On
              </Button>
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <p>• Works with iPhone 12+ & Android AR</p>
              <p>• 360° rotation with zoom controls</p>
              <p>• Real-time wrist size detection</p>
            </div>
            
            {/* Quick Size Compare */}
            <div className="mt-4 pt-4 border-t border-purple-200 dark:border-purple-800">
              <h4 className="font-semibold mb-3">Quick Size Compare:</h4>
              <div className="flex space-x-4">
                <Button variant="outline" size="sm" className="flex items-center space-x-2">
                  <Smartphone className="w-4 h-4" />
                  <span>vs iPhone</span>
                </Button>
                <Button variant="outline" size="sm" className="flex items-center space-x-2">
                  <Hand className="w-4 h-4" />
                  <span>vs Hand</span>
                </Button>
                <Button variant="outline" size="sm" className="flex items-center space-x-2">
                  <Watch className="w-4 h-4" />
                  <span>vs Watch</span>
                </Button>
              </div>
            </div>
          </div>



          {/* Product Details Tabs */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-5 mb-6">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid grid-cols-5 w-full max-w-4xl">
                <TabsTrigger value="description">Description</TabsTrigger>
                <TabsTrigger value="specifications">Specifications</TabsTrigger>
                <TabsTrigger value="reviews">Reviews ({mockProduct.reviews})</TabsTrigger>
                <TabsTrigger value="additional">Additional Info</TabsTrigger>
                <TabsTrigger value="shipping">Shipping</TabsTrigger>
              </TabsList>

              <TabsContent value="description" className="mt-6">
                <div className="max-w-4xl space-y-5">
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Product Description</h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {mockProduct.description}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold mb-2">Key Features</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {mockProduct.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <Check className="w-4 h-4" style={{ color: 'var(--primary-color)' }} />
                          <span className="text-gray-600 dark:text-gray-400">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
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

              <TabsContent value="specifications" className="mt-6">
                <div className="max-w-4xl">
                  <h3 className="text-xl font-semibold mb-4">Technical Specifications</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(mockProduct.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between items-center py-3 border-b border-gray-200 dark:border-gray-700">
                        <span className="font-medium text-gray-900 dark:text-white">{key}</span>
                        <span className="text-gray-600 dark:text-gray-400">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="mt-6">
                <div className="max-w-4xl">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-semibold">Customer Reviews</h3>
                    <Button
                      variant="outline"
                      onClick={() => setShowReviewModal(true)}
                    >
                      Write a Review
                    </Button>
                  </div>

                  {/* Rating Overview */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                        {mockProduct.rating}
                      </div>
                      <div className="flex justify-center mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-6 h-6 ${
                              i < Math.floor(mockProduct.rating)
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-gray-600 dark:text-gray-400">
                        Based on {mockProduct.reviews} reviews
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      {[5, 4, 3, 2, 1].map((rating) => (
                        <div key={rating} className="flex items-center space-x-2">
                          <span className="text-sm font-medium w-8">{rating}★</span>
                          <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div
                              className="bg-yellow-400 h-2 rounded-full"
                              style={{ width: `${rating === 5 ? 60 : rating === 4 ? 30 : rating === 3 ? 8 : rating === 2 ? 1 : 1}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-500 w-8">
                            {rating === 5 ? '60%' : rating === 4 ? '30%' : rating === 3 ? '8%' : '1%'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Individual Reviews */}
                  <div className="space-y-4">
                    {mockProduct.customerReviews?.map((review, index) => (
                      <div key={index} className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-b-0">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                              {review.name.charAt(0)}
                            </div>
                            <div>
                              <div className="font-medium">{review.name}</div>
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
                          <Badge variant={review.verified ? "default" : "secondary"}>
                            {review.verified ? "Verified Purchase" : "Unverified"}
                          </Badge>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 mb-3">{review.comment}</p>
                        {review.helpful !== undefined && (
                          <div className="flex items-center space-x-4 text-sm">
                            <span className="text-gray-500">Was this helpful?</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-green-600 hover:text-green-700"
                            >
                              👍 Yes ({review.helpful})
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-red-600 hover:text-red-700"
                            >
                              👎 No
                            </Button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Q&A Section */}
                  <div className="mt-8 pt-6 border-t">
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="text-lg font-semibold">Questions & Answers</h4>
                      <Button
                        variant="outline"
                        onClick={() => setShowQAModal(true)}
                      >
                        Ask a Question
                      </Button>
                    </div>
                    
                    <div className="space-y-4">
                      {mockProduct.qa?.map((qa, index) => (
                        <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                          <div className="mb-2">
                            <div className="flex items-start space-x-2">
                              <span className="font-semibold text-blue-600 dark:text-blue-400">Q:</span>
                              <p className="font-medium">{qa.question}</p>
                            </div>
                            <div className="text-sm text-gray-500 ml-4 mt-1">
                              Asked by {qa.askedBy} on {qa.questionDate}
                            </div>
                          </div>
                          <div className="ml-4">
                            <div className="flex items-start space-x-2">
                              <span className="font-semibold text-green-600 dark:text-green-400">A:</span>
                              <div>
                                <p className="text-gray-600 dark:text-gray-400">{qa.answer}</p>
                                <div className="text-sm text-gray-500 mt-1">
                                  Answered by {qa.answeredBy} on {qa.answerDate}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="additional" className="mt-6">
                <div className="max-w-4xl space-y-6">
                  <h3 className="text-xl font-semibold mb-4">Additional Information</h3>
                  
                  {/* What's in the Box */}
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-5">
                    <div className="flex items-center space-x-2 mb-4">
                      <Package className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                      <h4 className="text-lg font-semibold">What's in the Box</h4>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="flex items-center space-x-3">
                        <Monitor className="w-4 h-4 text-gray-500" />
                        <span>1x Tablet Thin EliteBook Revolve 810 G6</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Zap className="w-4 h-4 text-gray-500" />
                        <span>1x USB-C Power Adapter (45W)</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Cable className="w-4 h-4 text-gray-500" />
                        <span>1x USB-C to USB-A Adapter</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <BookOpen className="w-4 h-4 text-gray-500" />
                        <span>1x Quick Start Guide</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <CreditCard className="w-4 h-4 text-gray-500" />
                        <span>1x Warranty Card</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Edit className="w-4 h-4 text-gray-500" />
                        <span>1x Premium Stylus Pen</span>
                      </div>
                    </div>
                  </div>

                  {/* Trust & Security Badges */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg border text-center">
                      <Shield className="w-8 h-8 mb-2" style={{ color: 'var(--primary-color)' }} />
                      <span className="font-semibold">Secure Payment</span>
                    </div>
                    <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg border text-center">
                      <RotateCcw className="w-8 h-8 mb-2" style={{ color: 'var(--primary-color)' }} />
                      <span className="font-semibold">30-Day Returns</span>
                    </div>
                    <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg border text-center">
                      <Award className="w-8 h-8 mb-2" style={{ color: 'var(--primary-color)' }} />
                      <span className="font-semibold">2-Year Warranty</span>
                    </div>
                    <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg border text-center">
                      <Headphones className="w-8 h-8 mb-2" style={{ color: 'var(--primary-color)' }} />
                      <span className="font-semibold">24/7 Support</span>
                    </div>
                  </div>

                  {/* Social Sharing */}
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-5 border">
                    <h4 className="text-lg font-semibold mb-3">Share this product:</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                      <Button variant="outline" className="flex items-center justify-center space-x-2">
                        <Facebook className="w-4 h-4 text-blue-600" />
                        <span>Facebook</span>
                      </Button>
                      <Button variant="outline" className="flex items-center justify-center space-x-2">
                        <Twitter className="w-4 h-4 text-blue-400" />
                        <span>Twitter</span>
                      </Button>
                      <Button variant="outline" className="flex items-center justify-center space-x-2">
                        <Instagram className="w-4 h-4 text-pink-600" />
                        <span>Instagram</span>
                      </Button>
                      <Button variant="outline" className="flex items-center justify-center space-x-2">
                        <MessageCircle className="w-4 h-4 text-green-600" />
                        <span>WhatsApp</span>
                      </Button>
                      <Button variant="outline" className="flex items-center justify-center space-x-2">
                        <Mail className="w-4 h-4 text-gray-600" />
                        <span>Email</span>
                      </Button>
                      <Button variant="outline" className="flex items-center justify-center space-x-2">
                        <Copy className="w-4 h-4 text-gray-600" />
                        <span>Copy</span>
                      </Button>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="shipping" className="mt-6">
                <div className="max-w-4xl">
                  <h3 className="text-xl font-semibold mb-4">Shipping Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Truck className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                        <div>
                          <h4 className="font-medium">Free Standard Shipping</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            5-7 business days
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Truck className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                        <div>
                          <h4 className="font-medium">Express Shipping - $9.99</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            2-3 business days
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Truck className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                        <div>
                          <h4 className="font-medium">Overnight Shipping - $19.99</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Next business day
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <RotateCcw className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                        <div>
                          <h4 className="font-medium">30-Day Returns</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Easy returns and exchanges
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Shield className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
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
              </TabsContent>
            </Tabs>
          </div>

          {/* Smart Recommendations - Horizontal Layout on Desktop */}
          <div className="space-y-6">
            {/* Related Products */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-5">
              <h3 className="text-xl font-semibold mb-4">Related Products</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3">
                {relatedProducts.slice(0, 6).map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    className="group"
                  >
                    <div className="relative aspect-square bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden mb-2">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      {product.originalPrice && (
                        <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                          -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                        </div>
                      )}
                    </div>
                    <h4 className="font-medium text-sm text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                      {product.name}
                    </h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">
                        ${product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-xs text-gray-500 line-through">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <div className="flex items-center">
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
                        <span className="text-xs text-gray-500 ml-1">
                          ({product.reviews})
                        </span>
                      </div>
                      <Button
                        size="sm"
                        className="h-6 px-2 text-xs"
                        style={{ backgroundColor: 'var(--primary-color)', color: 'white' }}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Recently Viewed */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-5">
              <h3 className="text-xl font-semibold mb-4">Recently Viewed</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {mockProduct.recentlyViewed?.map((product, index) => (
                  <Link
                    key={index}
                    to={`/product/${product.id}`}
                    className="flex items-center space-x-3 group p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
                        {product.name}
                      </h4>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-sm font-semibold text-gray-900 dark:text-white">
                          ${product.price}
                        </span>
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
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Frequently Bought Together */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-5">
              <h3 className="text-xl font-semibold mb-4">Frequently Bought Together</h3>
              <div className="flex flex-wrap items-center gap-4 lg:gap-6">
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden">
                    <img
                      src={mockProduct.images[0]}
                      alt={mockProduct.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 truncate max-w-24 mt-1">
                    {mockProduct.name}
                  </p>
                  <p className="text-sm font-semibold">${mockProduct.price}</p>
                </div>
                
                {mockProduct.bundleProducts?.map((product, index) => (
                  <div key={index} className="flex items-center gap-4 flex-shrink-0">
                    <Plus className="w-4 h-4 text-gray-400" />
                    <div className="text-center">
                      <div className="w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden mb-2">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400 truncate max-w-20">
                        {product.name}
                      </p>
                      <p className="text-sm font-semibold">${product.price}</p>
                    </div>
                  </div>
                ))}

                <div className="flex-shrink-0 text-center ml-6 pl-6 border-l border-gray-200 dark:border-gray-700">
                  <div className="text-sm text-gray-600 dark:text-gray-400">Total:</div>
                  <div className="text-lg font-semibold text-green-600">
                    ${(mockProduct.price + (mockProduct.bundleProducts?.reduce((sum, p) => sum + p.price, 0) || 0)).toFixed(2)}
                  </div>
                  <Button
                    className="mt-2 text-xs px-3 py-1"
                    style={{ backgroundColor: 'var(--primary-color)', color: 'white' }}
                    onClick={() => {
                      // Add bundle to cart
                      console.log('Adding bundle to cart');
                    }}
                  >
                    Add Bundle
                  </Button>
                </div>
              </div>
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