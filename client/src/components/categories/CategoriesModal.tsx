import { useEffect, useRef } from "react";
import { X, ChevronRight } from "lucide-react";

interface CategoriesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const categories = [
  { id: 1, name: "Electronics", subcategories: ["Smartphones", "Laptops", "Tablets", "Accessories"], icon: "📱" },
  { id: 2, name: "Fashion", subcategories: ["Men's Clothing", "Women's Clothing", "Shoes", "Accessories"], icon: "👕" },
  { id: 3, name: "Home & Garden", subcategories: ["Furniture", "Decor", "Kitchen", "Garden"], icon: "🏠" },
  { id: 4, name: "Sports & Outdoors", subcategories: ["Fitness", "Outdoor Gear", "Team Sports", "Water Sports"], icon: "⚽" },
  { id: 5, name: "Books & Media", subcategories: ["Books", "Movies", "Music", "Games"], icon: "📚" },
  { id: 6, name: "Health & Beauty", subcategories: ["Skincare", "Makeup", "Health", "Personal Care"], icon: "💄" },
  { id: 7, name: "Automotive", subcategories: ["Car Parts", "Tools", "Accessories", "Tires"], icon: "🚗" },
  { id: 8, name: "Baby & Kids", subcategories: ["Baby Care", "Toys", "Clothing", "Furniture"], icon: "👶" },
  { id: 9, name: "Pet Supplies", subcategories: ["Dog Supplies", "Cat Supplies", "Fish", "Birds"], icon: "🐕" },
  { id: 10, name: "Office & Business", subcategories: ["Office Supplies", "Electronics", "Furniture", "Software"], icon: "💼" }
];

export default function CategoriesModal({ isOpen, onClose }: CategoriesModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  // Handle click outside to close modal
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Handle escape key to close modal
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[100]"
      onClick={handleBackdropClick}
    >
      {/* Modal content that fills exact space between header and footer */}
      <div className="fixed top-20 left-0 right-0 bottom-20 flex flex-col bg-white dark:bg-gray-800 border-t-2 border-b-2 border-white dark:border-gray-800" onClick={(e) => e.stopPropagation()}>
        {/* Categories Header */}
        <div className="bg-white dark:bg-gray-800 p-4 shadow-lg border-b border-gray-200 dark:border-gray-600 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Shop by Category</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors p-1"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Categories List */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-2">
            {categories.map((category) => (
              <div
                key={category.id}
                className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{category.icon}</span>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{category.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {category.subcategories.join(" • ")}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 dark:bg-gray-700 p-4 border-t border-gray-200 dark:border-gray-600">
          <p className="text-center text-sm text-gray-600 dark:text-gray-400">
            Browse our complete selection of products across all categories
          </p>
        </div>
      </div>
    </div>
  );
}