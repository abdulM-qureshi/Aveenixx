import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Filter, Star, X } from 'lucide-react';

interface MobileFiltersProps {
  priceRange: [number, number];
  realPriceRange: [number, number];
  selectedBrands: string[];
  availableBrands: string[];
  ratingFilter: number;
  showOnSaleOnly: boolean;
  onPriceRangeChange: (range: [number, number]) => void;
  onBrandsChange: (brands: string[]) => void;
  onRatingChange: (rating: number) => void;
  onSaleToggle: (onSale: boolean) => void;
  onClearAll: () => void;
}

export function MobileFilters({
  priceRange,
  realPriceRange,
  selectedBrands,
  availableBrands,
  ratingFilter,
  showOnSaleOnly,
  onPriceRangeChange,
  onBrandsChange,
  onRatingChange,
  onSaleToggle,
  onClearAll
}: MobileFiltersProps) {
  const activeFilterCount = [
    priceRange[0] !== realPriceRange[0] || priceRange[1] !== realPriceRange[1],
    selectedBrands.length > 0,
    ratingFilter > 0,
    showOnSaleOnly
  ].filter(Boolean).length;

  return (
    <div className="lg:hidden">
      <Dialog>
        <DialogTrigger asChild>
          <Button 
            variant="outline" 
            className="w-full border-orange-200 dark:border-orange-800 text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-950"
          >
            <Filter className="h-4 w-4 mr-2" />
            Filters
            {activeFilterCount > 0 && (
              <Badge className="ml-2 bg-orange-500 text-white">
                {activeFilterCount}
              </Badge>
            )}
          </Button>
        </DialogTrigger>

        <DialogContent className="max-w-sm mx-auto max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-orange-800 dark:text-orange-200">
              Filter Products
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Quick Filters */}
            <div>
              <h3 className="font-medium mb-3 text-orange-800 dark:text-orange-200">Quick Filters</h3>
              
              {/* On Sale Toggle */}
              <Button
                variant={showOnSaleOnly ? "default" : "outline"}
                size="sm"
                onClick={() => onSaleToggle(!showOnSaleOnly)}
                className={showOnSaleOnly 
                  ? "bg-orange-500 hover:bg-orange-600 text-white"
                  : "border-orange-200 text-orange-600 hover:bg-orange-50"
                }
              >
                On Sale
              </Button>
            </div>

            {/* Price Range - Simplified */}
            <div>
              <h3 className="font-medium mb-3 text-orange-800 dark:text-orange-200">
                Price: ${priceRange[0]} - ${priceRange[1]}
              </h3>
              
              {/* Quick Price Buttons */}
              <div className="grid grid-cols-3 gap-2 mb-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onPriceRangeChange([0, 50])}
                  className="text-xs border-orange-200 text-orange-600 hover:bg-orange-50"
                >
                  Under $50
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onPriceRangeChange([50, 100])}
                  className="text-xs border-orange-200 text-orange-600 hover:bg-orange-50"
                >
                  $50-$100
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onPriceRangeChange([100, realPriceRange[1]])}
                  className="text-xs border-orange-200 text-orange-600 hover:bg-orange-50"
                >
                  $100+
                </Button>
              </div>

              {/* Price Slider */}
              <Slider
                value={priceRange}
                onValueChange={(value) => onPriceRangeChange(value as [number, number])}
                min={realPriceRange[0]}
                max={realPriceRange[1]}
                step={Math.max(1, Math.floor((realPriceRange[1] - realPriceRange[0]) / 100))}
                className="mb-2"
              />
            </div>

            {/* Rating Filter */}
            <div>
              <h3 className="font-medium mb-3 text-orange-800 dark:text-orange-200">Rating</h3>
              <Select value={ratingFilter.toString()} onValueChange={(value) => onRatingChange(parseInt(value))}>
                <SelectTrigger className="border-orange-200 dark:border-orange-800">
                  <div className="flex items-center gap-2">
                    {ratingFilter === 0 ? (
                      <>
                        <Star className="h-4 w-4 text-orange-500" />
                        <span>Any Rating</span>
                      </>
                    ) : (
                      <>
                        <div className="flex">
                          {[...Array(ratingFilter)].map((_, i) => (
                            <Star key={i} className="h-3 w-3 fill-current text-orange-500" />
                          ))}
                        </div>
                        <span>{ratingFilter}+ Stars</span>
                      </>
                    )}
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Any Rating</SelectItem>
                  {[5, 4, 3, 2, 1].map(rating => (
                    <SelectItem key={rating} value={rating.toString()}>
                      <div className="flex items-center gap-2">
                        <div className="flex">
                          {[...Array(rating)].map((_, i) => (
                            <Star key={i} className="h-3 w-3 fill-current text-orange-500" />
                          ))}
                        </div>
                        <span>{rating}+ Stars</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Top Brands Only - Simplified */}
            {availableBrands.length > 0 && (
              <div>
                <h3 className="font-medium mb-3 text-orange-800 dark:text-orange-200">
                  Popular Brands
                </h3>
                <div className="space-y-2">
                  {availableBrands.slice(0, 5).map((brand: string) => (
                    <div key={brand} className="flex items-center space-x-2">
                      <Checkbox
                        id={brand}
                        checked={selectedBrands.includes(brand)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            onBrandsChange([...selectedBrands, brand]);
                          } else {
                            onBrandsChange(selectedBrands.filter(b => b !== brand));
                          }
                        }}
                      />
                      <label htmlFor={brand} className="text-sm text-orange-700 dark:text-orange-300 cursor-pointer">
                        {brand}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Clear All Button */}
            {activeFilterCount > 0 && (
              <Button
                variant="outline"
                onClick={onClearAll}
                className="w-full border-orange-200 text-orange-600 hover:bg-orange-50"
              >
                <X className="h-4 w-4 mr-2" />
                Clear All Filters
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}