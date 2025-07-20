import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import MainEcommerceLayout from "@/components/layout/MainEcommerceLayout";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Star, ShoppingCart, Menu, ChevronDown, ChevronUp, Filter } from "lucide-react";
import { cn } from "@/lib/utils";

// Simple categories list
const categories = [
  { name: "Athletic Shoes", icon: "👟", count: 45 },
  { name: "Leather Shoes", icon: "👞", count: 32 },
  { name: "Boots", icon: "🥾", count: 28 },
  { name: "Loafers", icon: "🥿", count: 19 },
  { name: "High Heels", icon: "👠", count: 24 },
  { name: "Sneakers", icon: "👟", count: 67, isHot: true },
  { name: "Sandals", icon: "👡", count: 38 },
  { name: "Backpacks", icon: "🎒", count: 52 },
  { name: "Belts", icon: "📿", count: 15 },
  { name: "Handbags", icon: "👜", count: 43 }
];

export default function SimpleCategoryPage() {
  const [categoriesExpanded, setCategoriesExpanded] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Fetch products
  const { data: products = [], isLoading } = useQuery({
    queryKey: ['/api/products'],
  });

  const handleCategorySelect = (categoryName: string) => {
    setSelectedCategory(categoryName);
  };

  return (
    <MainEcommerceLayout>
      <div className="min-h-screen bg-background dark:bg-background">
        <div className="flex">
          
          {/* SIDEBAR - Categories + Filters */}
          <div className="w-64 bg-card dark:bg-card border-r border-border dark:border-border hidden md:block">
            
            {/* Categories Button */}
            <div className="p-2 border-b border-border dark:border-border">
              <button
                onClick={() => setCategoriesExpanded(!categoriesExpanded)}
                className="w-full flex items-center justify-between gap-2 p-3 rounded-lg text-left transition-colors text-black font-semibold"
                style={{ backgroundColor: 'var(--primary-color)' }}
              >
                <div className="flex items-center gap-2">
                  <Menu className="h-4 w-4" />
                  <span className="font-semibold text-sm">All Categories</span>
                </div>
                {categoriesExpanded ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Categories List */}
            {categoriesExpanded && (
              <div className="border-b border-border dark:border-border">
                <div className="p-2 space-y-1 max-h-64 overflow-y-auto bg-background dark:bg-background">
                  {categories.map((category) => (
                    <button
                      key={category.name}
                      onClick={() => handleCategorySelect(category.name)}
                      className={cn(
                        "w-full flex items-center gap-2 p-2.5 rounded-lg text-left transition-colors hover:bg-muted dark:hover:bg-muted",
                        selectedCategory === category.name 
                          ? "text-black font-medium" 
                          : "text-foreground dark:text-foreground"
                      )}
                      style={{
                        backgroundColor: selectedCategory === category.name ? 'var(--primary-color)' : 'transparent'
                      }}
                    >
                      <span className="text-lg">{category.icon}</span>
                      <span className="flex-1 text-sm font-medium">{category.name}</span>
                      <span className="text-xs text-muted-foreground dark:text-muted-foreground">
                        {category.count}
                      </span>
                      {category.isHot && (
                        <Badge 
                          variant="destructive" 
                          className="text-xs px-1.5 py-0.5"
                          style={{ backgroundColor: 'var(--primary-color)', color: 'black' }}
                        >
                          Hot
                        </Badge>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            
            {/* Filters Section - SEPARATE from categories */}
            <div className="mt-6 mx-2">
              <div className="bg-white dark:bg-gray-800 rounded-lg border p-4">
              <div className="flex items-center gap-2 mb-4">
                <Filter className="h-4 w-4" />
                <span className="text-sm font-medium">Filters</span>
              </div>
              
              {/* Price Range */}
              <div className="mb-4">
                <h4 className="text-sm font-medium mb-2">Price Range</h4>
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      className="w-20 px-2 py-1 text-sm border rounded"
                    />
                    <span className="text-sm">-</span>
                    <input
                      type="number"
                      placeholder="Max"
                      className="w-20 px-2 py-1 text-sm border rounded"
                    />
                  </div>
                </div>
              </div>
              
              {/* Brands */}
              <div className="mb-4">
                <h4 className="text-sm font-medium mb-2">Brands</h4>
                <div className="space-y-2">
                  {['Nike', 'Adidas', 'Puma', 'Reebok'].map((brand) => (
                    <label key={brand} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>
              </div>
            </div>
          </div>

          {/* MAIN CONTENT */}
          <div className="flex-1 p-6">
            
            {/* Quick Filters */}
            <div className="mb-6">
              <div className="flex items-center gap-4 flex-wrap">
                <span className="text-sm font-medium">Quick Filters:</span>
                <button className="px-3 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                  In Stock
                </button>
                <button className="px-3 py-1 text-xs bg-red-100 text-red-800 rounded-full">
                  On Sale
                </button>
                <button className="px-3 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                  New Arrivals
                </button>
              </div>
            </div>

            {/* Products Grid */}
            {isLoading ? (
              <div className="text-center py-8">Loading products...</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.slice(0, 12).map((product: any) => (
                  <Card key={product.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-4">
                      <div className="relative mb-3">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-full h-48 object-cover rounded-lg"
                        />
                        {product.isOnSale && (
                          <Badge className="absolute top-2 left-2 bg-red-500">
                            Sale
                          </Badge>
                        )}
                      </div>
                      
                      <h3 className="font-medium text-sm mb-2 line-clamp-2">
                        {product.name}
                      </h3>
                      
                      <div className="flex items-center gap-1 mb-2">
                        {[1,2,3,4,5].map((star) => (
                          <Star 
                            key={star} 
                            className={cn(
                              "h-3 w-3",
                              star <= product.rating 
                                ? "fill-yellow-400 text-yellow-400" 
                                : "text-gray-300"
                            )} 
                          />
                        ))}
                        <span className="text-xs text-muted-foreground ml-1">
                          ({product.reviewCount})
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-lg">
                            ${product.price}
                          </span>
                          {product.originalPrice && (
                            <span className="text-sm text-muted-foreground line-through">
                              ${product.originalPrice}
                            </span>
                          )}
                        </div>
                        <button className="p-2 rounded-full hover:bg-muted">
                          <ShoppingCart className="h-4 w-4" />
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}