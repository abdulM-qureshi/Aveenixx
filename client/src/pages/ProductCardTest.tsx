import { useState } from "react";
import { ProductCard as ProductCardBasic } from "@/components/ProductCard";
import ProductCardStyled from "@/components/home/ProductCard";
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

// Test product data for Basic ProductCard
const basicProduct = {
  id: 1,
  name: "Test Product",
  price: 49.99,
  image: "/api/placeholder/300/200",
  category: "Test"
};

// Test product data for Styled ProductCard
const styledProduct = {
  id: "styled-1",
  name: "Test Wireless Bluetooth Headphones",
  price: 89.99,
  originalPrice: 129.99,
  rating: 4.5,
  reviewCount: 234,
  imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
  category: "Electronics",
  brand: "TechSound",
  isNew: true,
  isBestseller: false,
  isOnSale: true,
  discountPercentage: 31,
  description: "High-quality wireless headphones with noise cancellation."
};

export default function ProductCardTest() {
  const [wishlistItems, setWishlistItems] = useState<Set<string>>(new Set());

  const toggleWishlist = (productId: string) => {
    setWishlistItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(productId)) {
        newSet.delete(productId);
      } else {
        newSet.add(productId);
      }
      return newSet;
    });
  };

  return (
    <MainEcommerceLayout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">ProductCard Component Comparison</h1>
        
        <div className="mb-8">
          <p className="text-gray-600 mb-6">This page compares both ProductCard versions to help decide which one should be used in the Categories pages.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Basic ProductCard (from components/ProductCard.tsx)</h2>
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
              <ProductCardBasic product={basicProduct} />
            </div>
            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
              <h3 className="font-semibold text-blue-800 dark:text-blue-200">Features:</h3>
              <ul className="text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
                <li>• Basic image, name, price display</li>
                <li>• Category label</li>
                <li>• Edit button (admin-focused)</li>
                <li>• Simple hover effects</li>
                <li>• Minimal styling</li>
              </ul>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">Styled ProductCard (from components/home/ProductCard.tsx)</h2>
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
              <ProductCardStyled 
                product={styledProduct}
                onToggleWishlist={() => toggleWishlist(styledProduct.id)}
                isInWishlist={wishlistItems.has(styledProduct.id)}
              />
            </div>
            <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/30 rounded-lg">
              <h3 className="font-semibold text-green-800 dark:text-green-200">Features:</h3>
              <ul className="text-sm text-green-700 dark:text-green-300 mt-2 space-y-1">
                <li>• Star ratings and review counts</li>
                <li>• Product badges (NEW, BESTSELLER, ON SALE)</li>
                <li>• Wishlist heart icon functionality</li>
                <li>• Quick view and compare actions</li>
                <li>• Add to cart button</li>
                <li>• Rich hover animations</li>
                <li>• Original/sale price display</li>
                <li>• Brand information</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 p-6 bg-yellow-50 dark:bg-yellow-900/30 rounded-lg border-l-4 border-yellow-500">
          <h3 className="text-lg font-semibold mb-3 text-yellow-800 dark:text-yellow-200">Recommendation</h3>
          <p className="text-yellow-700 dark:text-yellow-300 mb-4">
            Based on this comparison, the <strong>Styled ProductCard (components/home/ProductCard.tsx)</strong> is clearly the better choice for e-commerce pages like Categories, Shop, and Product listings.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium text-yellow-800 dark:text-yellow-200 mb-2">Use Basic ProductCard For:</h4>
              <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
                <li>• Admin panels</li>
                <li>• Backend management</li>
                <li>• Simple product listings</li>
                <li>• Internal tools</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-yellow-800 dark:text-yellow-200 mb-2">Use Styled ProductCard For:</h4>
              <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
                <li>• Customer-facing pages</li>
                <li>• E-commerce categories</li>
                <li>• Product search results</li>
                <li>• Shopping experiences</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}