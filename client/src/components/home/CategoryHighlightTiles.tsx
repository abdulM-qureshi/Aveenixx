import { mockCategories } from "@/lib/products";

export default function CategoryHighlightTiles() {
  const featuredCategories = mockCategories.slice(0, 6);

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">Shop by Category</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {featuredCategories.map((category) => (
          <div 
            key={category.id}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 cursor-pointer group transform hover:-translate-y-1"
          >
            <div className="relative">
              <div className="w-16 h-16 mx-auto mb-3 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center group-hover:bg-yellow-200 dark:group-hover:bg-yellow-800 transition-colors">
                <i className={`${category.icon} text-2xl text-yellow-600 dark:text-yellow-400`}></i>
              </div>
              {category.isHot && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  Hot
                </span>
              )}
            </div>
            <h3 className="font-semibold text-sm text-gray-900 dark:text-white group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors">
              {category.name}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}