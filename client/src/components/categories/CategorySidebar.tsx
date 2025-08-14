import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChevronRight, ChevronDown, Expand, Minimize } from 'lucide-react';
import { getIconByName } from '@/utils/iconMapping';

interface Category {
  id: string;
  name: string;
  icon: any;
  productCount: number;
  subcategories: Array<{
    id: string;
    name: string;
    icon: any;
    productCount: number;
    trending: boolean;
  }>;
}

interface CategorySidebarProps {
  categories: Category[];
  selectedCategory: string;
  selectedSubcategory: string;
  expandedCategories: string[];
  allExpanded: boolean;
  onSelectCategory: (categoryId: string, subcategoryId?: string) => void;
  onToggleCategory: (categoryId: string) => void;
  onToggleAllCategories: () => void;
  isLoading: boolean;
}

export function CategorySidebar({
  categories,
  selectedCategory,
  selectedSubcategory,
  expandedCategories,
  allExpanded,
  onSelectCategory,
  onToggleCategory,
  onToggleAllCategories,
  isLoading
}: CategorySidebarProps) {
  // Helper function to get category icon from backend data
  const getCategoryIcon = (iconName: string | undefined) => {
    return getIconByName(iconName);
  };

  // Loading skeleton component for categories
  const CategoryLoadingSkeleton = () => (
    <div className="space-y-4">
      {[1, 2, 3, 4, 5].map(i => (
        <div key={i} className="space-y-2">
          <div className="flex items-center p-3 mx-2 rounded-lg">
            <div className="w-4 h-4 bg-orange-200 dark:bg-orange-800 rounded animate-pulse mr-2"></div>
            <div className="w-4 h-4 bg-orange-200 dark:bg-orange-800 rounded animate-pulse mr-2"></div>
            <div className="flex-1 h-4 bg-orange-200 dark:bg-orange-800 rounded animate-pulse mr-2"></div>
            <div className="w-12 h-5 bg-orange-200 dark:bg-orange-800 rounded animate-pulse"></div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <Card className="bg-orange-50 dark:bg-orange-950 border-orange-200 dark:border-orange-800">
      <CardContent className="p-4">
        {/* Category Header */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-orange-800 dark:text-orange-200">Categories</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleAllCategories}
            className="text-orange-600 hover:text-orange-700 hover:bg-orange-100 dark:hover:bg-orange-900"
          >
            {allExpanded ? <Minimize className="h-4 w-4" /> : <Expand className="h-4 w-4" />}
          </Button>
        </div>

        {/* All Categories Option */}
        <div className="mb-4">
          <button
            onClick={() => onSelectCategory('all')}
            className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
              selectedCategory === 'all'
                ? 'bg-orange-200 dark:bg-orange-900 text-orange-800 dark:text-orange-200'
                : 'hover:bg-orange-100 dark:hover:bg-orange-900 text-orange-700 dark:text-orange-300'
            }`}
          >
            <div className="flex items-center">
              <span className="text-orange-500 mr-2">🏷️</span>
              <span className="font-medium">All Categories</span>
            </div>
            <Badge variant="secondary" className="bg-orange-200 text-orange-800 dark:bg-orange-800 dark:text-orange-200">
              {categories.reduce((sum, cat) => sum + cat.productCount, 0)}
            </Badge>
          </button>
        </div>

        {/* Categories List */}
        {isLoading ? (
          <CategoryLoadingSkeleton />
        ) : (
          <div className="space-y-2">
            {categories.map((category) => {
              const IconComponent = getCategoryIcon(category.icon);
              const isExpanded = expandedCategories.includes(category.id);
              const isSelected = selectedCategory === category.id;

              return (
                <div key={category.id} className="space-y-1">
                  {/* Main Category */}
                  <div className="flex items-center">
                    <button
                      onClick={() => onSelectCategory(category.id)}
                      className={`flex-1 flex items-center justify-between p-3 rounded-lg transition-colors ${
                        isSelected && !selectedSubcategory
                          ? 'bg-orange-200 dark:bg-orange-900 text-orange-800 dark:text-orange-200'
                          : 'hover:bg-orange-100 dark:hover:bg-orange-900 text-orange-700 dark:text-orange-300'
                      }`}
                    >
                      <div className="flex items-center">
                        {IconComponent && <IconComponent className="h-4 w-4 text-orange-500 mr-2" />}
                        <span className="font-medium">{category.name}</span>
                      </div>
                      <Badge variant="secondary" className="bg-orange-200 text-orange-800 dark:bg-orange-800 dark:text-orange-200">
                        {category.productCount}
                      </Badge>
                    </button>
                    
                    {/* Expand/Collapse Button */}
                    {category.subcategories && category.subcategories.length > 0 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onToggleCategory(category.id)}
                        className="ml-1 text-orange-600 hover:text-orange-700 hover:bg-orange-100 dark:hover:bg-orange-900"
                      >
                        {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                      </Button>
                    )}
                  </div>

                  {/* Subcategories */}
                  {isExpanded && category.subcategories && category.subcategories.length > 0 && (
                    <div className="ml-6 space-y-1">
                      {category.subcategories.map((subcategory) => {
                        const SubIconComponent = getCategoryIcon(subcategory.icon);
                        const isSubSelected = selectedCategory === category.id && selectedSubcategory === subcategory.id;

                        return (
                          <button
                            key={subcategory.id}
                            onClick={() => onSelectCategory(category.id, subcategory.id)}
                            className={`w-full flex items-center justify-between p-2 rounded-lg transition-colors ${
                              isSubSelected
                                ? 'bg-orange-200 dark:bg-orange-900 text-orange-800 dark:text-orange-200'
                                : 'hover:bg-orange-100 dark:hover:bg-orange-900 text-orange-600 dark:text-orange-400'
                            }`}
                          >
                            <div className="flex items-center">
                              {SubIconComponent && <SubIconComponent className="h-3 w-3 text-orange-400 mr-2" />}
                              <span className="text-sm">{subcategory.name}</span>
                              {subcategory.trending && (
                                <span className="ml-2 text-xs bg-orange-500 text-white px-1 rounded">Hot</span>
                              )}
                            </div>
                            <Badge variant="outline" className="text-xs border-orange-300 text-orange-600">
                              {subcategory.productCount}
                            </Badge>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}