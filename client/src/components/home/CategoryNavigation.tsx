import { Zap, ShoppingBag, Mountain, User, Crown, Flame, Umbrella, Briefcase } from "lucide-react";

export default function CategoryNavigation() {
  const categories = [
    {
      icon: Zap,
      name: "Athletic Shoes",
      isHot: false
    },
    {
      icon: ShoppingBag,
      name: "Leather Shoes",
      isHot: false
    },
    {
      icon: Mountain,
      name: "Boots",
      isHot: false
    },
    {
      icon: User,
      name: "Loafers",
      isHot: false
    },
    {
      icon: Crown,
      name: "High Heels",
      isHot: false
    },
    {
      icon: Flame,
      name: "Sneakers",
      isHot: true
    },
    {
      icon: Umbrella,
      name: "Sandals",
      isHot: false
    },
    {
      icon: Briefcase,
      name: "Backpacks",
      isHot: false
    }
  ];

  return (
    <div className="mb-8">
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-4">
        {categories.map((category, index) => {
          const IconComponent = category.icon;
          return (
            <div
              key={index}
              className="flex flex-col items-center p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors duration-200 relative"
            >
              {category.isHot && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full font-bold">
                  HOT
                </span>
              )}
              <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-2">
                <IconComponent className="w-6 h-6 text-gray-600 dark:text-gray-300" />
              </div>
              <span className="text-xs text-center text-gray-700 dark:text-gray-300 font-medium">
                {category.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}