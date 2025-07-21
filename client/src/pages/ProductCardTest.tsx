import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

// Test product data
const testProduct = {
  id: "test-1",
  name: "Test Wireless Bluetooth Headphones",
  price: 89.99,
  originalPrice: 129.99,
  rating: "4.5",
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
  return (
    <MainEcommerceLayout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">✅ ProductCard Consolidation Complete</h1>
        
        <div className="mb-8">
          <p className="text-gray-600 mb-6">The ProductCard consolidation has been completed successfully. The styled e-commerce version is now the unified ProductCard component.</p>
        </div>

        <div className="max-w-md mx-auto">
          <h2 className="text-2xl font-semibold mb-4 text-center">Unified ProductCard Component</h2>
          <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
            <ProductCard product={testProduct} />
          </div>
          <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/30 rounded-lg">
            <h3 className="font-semibold text-green-800 dark:text-green-200">E-Commerce Features Active:</h3>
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

        <div className="mt-8 p-6 bg-green-50 dark:bg-green-900/30 rounded-lg border-l-4 border-green-500">
          <h3 className="text-lg font-semibold mb-3 text-green-800 dark:text-green-200">✅ Consolidation Complete</h3>
          <p className="text-green-700 dark:text-green-300 mb-4">
            The ProductCard consolidation has been completed successfully. All e-commerce pages now use the unified ProductCard component with full shopping functionality.
          </p>
          <div className="space-y-3">
            <div>
              <h4 className="font-medium text-green-800 dark:text-green-200 mb-2">Changes Made:</h4>
              <ul className="text-sm text-green-700 dark:text-green-300 space-y-1">
                <li>• Deleted basic ProductCard.tsx (admin-focused version)</li>
                <li>• Moved styled version from /home/ProductCard.tsx to /ProductCard.tsx</li>
                <li>• Updated all imports across the platform</li>
                <li>• All e-commerce pages now use unified component</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-green-800 dark:text-green-200 mb-2">Platform Benefits:</h4>
              <ul className="text-sm text-green-700 dark:text-green-300 space-y-1">
                <li>• Consistent product display across all pages</li>
                <li>• Rich e-commerce functionality everywhere</li>
                <li>• Single component to maintain and update</li>
                <li>• Professional shopping experience</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}