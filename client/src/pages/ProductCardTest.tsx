import { useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

// Test product data
const testProduct = {
  id: 1,
  name: "Test Wireless Bluetooth Headphones",
  price: 89.99,
  image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
  category: "Electronics"
};

export default function ProductCardTest() {

  return (
    <MainEcommerceLayout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">ProductCard Component Test</h1>
        
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Testing: @/components/ProductCard</h2>
          <p className="text-gray-600 mb-6">This page tests the main ProductCard component to ensure it works correctly before switching CategoriesPage.tsx to use it.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <ProductCard product={testProduct} />
          
          <ProductCard 
            product={{
              ...testProduct,
              id: 2,
              name: "Test Gaming Laptop",
              price: 1299.99,
              category: "Computers"
            }}
          />
          
          <ProductCard 
            product={{
              ...testProduct,
              id: 3,
              name: "Test Smartphone",
              price: 699.99,
              category: "Mobile"
            }}
          />
          
          <ProductCard 
            product={{
              ...testProduct,
              id: 4,
              name: "Test Camera",
              price: 459.99,
              category: "Photography"
            }}
          />
        </div>

        <div className="mt-8 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
          <h3 className="font-semibold mb-2">Test Results:</h3>
          <ul className="text-sm space-y-1">
            <li>• Product cards should display correctly with images and pricing</li>
            <li>• Edit button should be visible and styled properly</li>
            <li>• Hover effects should work smoothly</li>
            <li>• Dark mode should work correctly</li>
            <li>• Card layout should be responsive</li>
          </ul>
          
          <div className="mt-4 p-3 bg-yellow-100 dark:bg-yellow-900 rounded border-l-4 border-yellow-500">
            <p className="text-sm font-medium">Note:</p>
            <p className="text-sm">This ProductCard component is very basic compared to the e-commerce version used in CategoriesPage. It only shows image, name, price, category, and an Edit button.</p>
          </div>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}