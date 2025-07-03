import { mockCategories } from "@/lib/products";
import { 
  Zap, 
  ShoppingBag, 
  TrendingUp, 
  User, 
  Crown, 
  Flame,
  Backpack,
  Briefcase
} from "lucide-react";

export default function CategoryHighlightTiles() {
  const featuredCategories = mockCategories.slice(0, 8);
  
  // Map category names to Lucide icons
  const getIconForCategory = (categoryName: string) => {
    const iconMap: { [key: string]: any } = {
      "Athletic Shoes": Zap,
      "Leather Shoes": ShoppingBag,
      "Boots": TrendingUp,
      "Loafers": User,
      "High Heels": Crown,
      "Sneakers": Flame,
      "Sandals": Backpack,
      "Backpacks": Briefcase,
    };
    return iconMap[categoryName] || ShoppingBag;
  };

  return (
    <div className="mb-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">Shop by Category</h2>
      <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
        {featuredCategories.map((category) => (
          <div 
            key={category.id}
            className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center hover:shadow-md transition-all duration-300 cursor-pointer group transform hover:-translate-y-1"
          >
            <div className="relative">
              <div className="w-12 h-12 mx-auto mb-2 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center group-hover:bg-yellow-200 dark:group-hover:bg-yellow-800 transition-colors">
                {(() => {
                  const IconComponent = getIconForCategory(category.name);
                  return <IconComponent className="w-6 h-6 text-gray-600 dark:text-gray-400 group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors" />;
                })()}
              </div>
              {category.isHot && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                  Hot
                </span>
              )}
            </div>
            <h3 className="font-medium text-xs text-gray-900 dark:text-white group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors">
              {category.name}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}