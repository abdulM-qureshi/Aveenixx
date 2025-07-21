import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import MainEcommerceLayout from "@/components/layout/MainEcommerceLayout";
import ProductCard from "@/components/home/ProductCard";

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  rating: number;
  reviews?: number;
  reviewCount?: number;
  badge?: string;
  category: string;
  brand: string;
  inStock: boolean;
  isNew?: boolean;
  isHot?: boolean;
  lowStock?: boolean;
  isBestseller?: boolean;
  categoryId?: string;
  description?: string;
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
    inStock: true,
    isBestseller: true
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
    inStock: true,
    isNew: true
  },
  {
    id: "3",
    name: "Smartphone 128GB",
    price: 699.99,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
    rating: 4.7,
    reviews: 892,
    category: "Electronics",
    brand: "TechPro",
    inStock: true
  },
  {
    id: "4",
    name: "4K Gaming Monitor",
    price: 349.99,
    originalPrice: 449.99,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=300&fit=crop",
    rating: 4.6,
    reviews: 445,
    badge: "Sale",
    category: "Electronics",
    brand: "ViewMax",
    inStock: true
  },
  {
    id: "5",
    name: "Wireless Mouse",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400&h=300&fit=crop",
    rating: 4.2,
    reviews: 178,
    category: "Electronics",
    brand: "ClickTech",
    inStock: true
  },

  // Furniture
  {
    id: "6",
    name: "Ergonomic Office Chair",
    price: 299.99,
    originalPrice: 399.99,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
    rating: 4.8,
    reviews: 324,
    badge: "Best Seller",
    category: "Furniture",
    brand: "ComfortSeating",
    inStock: true,
    isBestseller: true
  },
  {
    id: "7",
    name: "Modern Coffee Table",
    price: 189.99,
    image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=300&fit=crop",
    rating: 4.4,
    reviews: 156,
    category: "Furniture",
    brand: "HomeStyle",
    inStock: true
  },
  {
    id: "8",
    name: "Bookshelf 5-Tier",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
    rating: 4.1,
    reviews: 89,
    badge: "New",
    category: "Furniture",
    brand: "WoodCraft",
    inStock: true,
    isNew: true
  },

  // Kitchen
  {
    id: "9",
    name: "Stainless Steel Blender",
    price: 79.99,
    originalPrice: 99.99,
    image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400&h=300&fit=crop",
    rating: 4.5,
    reviews: 267,
    badge: "Sale",
    category: "Kitchen",
    brand: "BrewMaster",
    inStock: true
  },
  {
    id: "10",
    name: "Non-Stick Cookware Set",
    price: 159.99,
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=300&fit=crop",
    rating: 4.7,
    reviews: 445,
    badge: "Best Seller",
    category: "Kitchen",
    brand: "ChefPro",
    inStock: true,
    isBestseller: true
  },

  // Clothing
  {
    id: "11",
    name: "Cotton T-Shirt Pack (3)",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop",
    rating: 4.3,
    reviews: 234,
    category: "Clothing",
    brand: "CottonCraft",
    inStock: true
  },
  {
    id: "12",
    name: "Denim Jeans",
    price: 89.99,
    originalPrice: 119.99,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=300&fit=crop",
    rating: 4.6,
    reviews: 334,
    badge: "Sale",
    category: "Clothing",
    brand: "DenimStyle",
    inStock: true
  },

  // Sports
  {
    id: "13",
    name: "Yoga Mat Premium",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
    rating: 4.8,
    reviews: 156,
    badge: "Best Seller",
    category: "Sports",
    brand: "YogaLife",
    inStock: true,
    isBestseller: true
  },
  {
    id: "14",
    name: "Resistance Bands Set",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
    rating: 4.4,
    reviews: 89,
    badge: "New",
    category: "Sports",
    brand: "FitStrong",
    inStock: true,
    isNew: true
  },

  // Books
  {
    id: "15",
    name: "Web Development Complete Guide",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=300&fit=crop",
    rating: 4.8,
    reviews: 456,
    badge: "Best Seller",
    category: "Books",
    brand: "TechBooks",
    inStock: true,
    isBestseller: true
  },
  {
    id: "16",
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

export default function ShopPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedBrand, setSelectedBrand] = useState("All Brands");
  const [sortBy, setSortBy] = useState('relevance');
  
  // Interactive states inherited from Categories page
  const [wishlistProducts, setWishlistProducts] = useState<string[]>([]);
  const [compareProducts, setCompareProducts] = useState<string[]>([]);
  const [notificationProducts, setNotificationProducts] = useState<string[]>([]);

  // Helper function for filtered products  
  const getFilteredProducts = () => {
    let filtered = allProducts;
    
    // Apply category filter
    if (selectedCategory && selectedCategory !== "All Categories") {
      filtered = filtered.filter(product => 
        product.category === selectedCategory
      );
    }
    
    // Apply brand filter  
    if (selectedBrand && selectedBrand !== "All Brands") {
      filtered = filtered.filter(product => 
        product.brand === selectedBrand
      );
    }
    
    // Apply sort
    switch (sortBy) {
      case 'price-low':
        return filtered.sort((a, b) => a.price - b.price);
      case 'price-high': 
        return filtered.sort((a, b) => b.price - a.price);
      case 'rating':
        return filtered.sort((a, b) => b.rating - a.rating);
      case 'newest':
        return filtered.filter(p => p.isNew);
      case 'bestselling':
        return filtered.filter(p => p.isBestseller);
      default:
        return filtered;
    }
  };

  return (
    <MainEcommerceLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Shop Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Shop All Products
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Discover our complete collection with great deals and promotions
          </p>
        </div>

        {/* Product Grid - Using Categories Page Styling */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {getFilteredProducts().map((product) => (
            <ProductCard 
              key={product.id} 
              product={product}
              onToggleWishlist={(productId) => {
                const isInWishlist = wishlistProducts.includes(productId);
                if (isInWishlist) {
                  setWishlistProducts(prev => prev.filter(id => id !== productId));
                } else {
                  setWishlistProducts(prev => [...prev, productId]);
                }
              }}
              onToggleCompare={(productId) => {
                const isInCompare = compareProducts.includes(productId);
                if (isInCompare) {
                  setCompareProducts(prev => prev.filter(id => id !== productId));
                } else {
                  setCompareProducts(prev => [...prev, productId]);
                }
              }}
              onToggleNotification={(productId) => {
                const isInNotifications = notificationProducts.includes(productId);
                if (isInNotifications) {
                  setNotificationProducts(prev => prev.filter(id => id !== productId));
                } else {
                  setNotificationProducts(prev => [...prev, productId]);
                }
              }}
              isInWishlist={wishlistProducts.includes(product.id)}
              isInCompare={compareProducts.includes(product.id)}
              isInNotifications={notificationProducts.includes(product.id)}
            />
          ))}
        </div>
        
        {getFilteredProducts().length === 0 && (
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
              }}
            >
              Clear All Filters
            </Button>
          </div>
        )}
      </div>
    </MainEcommerceLayout>
  );
}