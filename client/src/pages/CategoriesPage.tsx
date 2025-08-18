import React, { useState, useEffect, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useLocation, useSearch } from 'wouter';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';
import LazyProductCard from '@/components/LazyProductCard';
import QuickViewModal from '@/components/QuickViewModal';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { OfflineIndicator } from '@/components/OfflineIndicator';
import { MobileFilterDrawer } from '@/components/MobileFilterDrawer';
import { ProductGridSkeleton } from '@/components/ProductCardSkeleton';
import { SEO } from '@/components/SEO';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Layers, ChevronRight, ChevronDown, Filter, 
  Grid3x3, List, Star, Heart, Eye, Scale,
  ShoppingCart, ChevronUp, Bell, Smartphone, Laptop,
  Headphones, Camera, Shirt, Home, Utensils, Dumbbell,
  Car, Book, Baby, Zap, Flame, Expand, Minimize,
  BarChart3, Trophy, Briefcase, Backpack
} from 'lucide-react';
import { getIconByName } from '@/utils/iconMapping';

export default function CategoriesPage() {
  // URL parameter handling
  const [location] = useLocation();
  const search = useSearch();
  
  // Parse URL parameters
  const urlParams = new URLSearchParams(search);
  const categoryFromUrl = urlParams.get('category') || '';
  
  // State management
  const [selectedCategory, setSelectedCategory] = useState<string>(categoryFromUrl);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('');
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);
  const [allSubcategoriesCollapsed, setAllSubcategoriesCollapsed] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('relevance');
  const [displayedProducts, setDisplayedProducts] = useState(12);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isSwitchingCategory, setIsSwitchingCategory] = useState(false);
  
  // Filter states
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 0]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [ratingFilter, setRatingFilter] = useState(0);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState<any[]>([]);
  
  // Category-specific filter states
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [selectedSpecifications, setSelectedSpecifications] = useState<string[]>([]);
  
  // QuickView modal state
  const [quickViewProduct, setQuickViewProduct] = useState<any | null>(null);
  const [showQuickView, setShowQuickView] = useState(false);

  // QuickView handler functions
  const handleQuickView = (productId: string) => {
    const product = products.find((p: any) => p.id === productId);
    if (product) {
      setQuickViewProduct(product);
      setShowQuickView(true);
    }
  };

  const closeQuickView = () => {
    setShowQuickView(false);
    setQuickViewProduct(null);
  };

  // Simplified color swatches
  const colorSwatches: Record<string, string> = {
    'Black': '#000000',
    'White': '#FFFFFF',
    'Red': '#DC2626',
    'Blue': '#2563EB',
    'Green': '#059669',
    'Yellow': '#FBBF24',
    'Pink': '#EC4899',
    'Gray': '#6B7280',
    'Brown': '#92400E',
    'Purple': '#7C3AED',
    'Navy': '#1E3A8A',
    'Beige': '#FEF3C7',
    'Gold': '#F59E0B',
    'Silver': '#9CA3AF',
    'Rose Gold': '#F97316'
  };

  // Get category-specific filters based on selected category
  const getCategoryFilters = () => {
    const categoryName = categories.find(cat => cat.id === selectedCategory)?.name?.toLowerCase() || '';
    
    // Fashion & Clothing categories
    if (categoryName.includes('fashion') || categoryName.includes('clothing') || categoryName.includes('apparel')) {
      return {
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Black', 'White', 'Red', 'Blue', 'Gray', 'Navy', 'Brown', 'Green'],
        materials: ['Cotton', 'Polyester', 'Wool', 'Silk', 'Linen', 'Denim'],
        specifications: []
      };
    }
    
    // Electronics & Technology categories  
    if (categoryName.includes('electronics') || categoryName.includes('tech') || categoryName.includes('computer')) {
      return {
        sizes: [],
        colors: ['Black', 'White', 'Silver', 'Gray', 'Blue', 'Red'],
        materials: [],
        specifications: ['Wireless', 'Bluetooth', '4K', 'USB-C', 'Fast Charging', 'Water Resistant']
      };
    }
    
    // Home & Garden categories
    if (categoryName.includes('home') || categoryName.includes('garden') || categoryName.includes('furniture') || categoryName.includes('decor')) {
      return {
        sizes: ['Small', 'Medium', 'Large', 'XL'],
        colors: ['White', 'Black', 'Brown', 'Gray', 'Beige', 'Blue', 'Green'],
        materials: ['Wood', 'Metal', 'Plastic', 'Glass', 'Fabric', 'Leather'],
        specifications: []
      };
    }
    
    // Health & Beauty categories
    if (categoryName.includes('health') || categoryName.includes('beauty') || categoryName.includes('wellness') || categoryName.includes('skincare')) {
      return {
        sizes: ['Travel Size', 'Regular', 'Large', 'Value Size'],
        colors: ['Clear', 'White', 'Pink', 'Blue', 'Gold', 'Silver'],
        materials: ['Organic', 'Natural', 'Synthetic', 'Mineral', 'Herbal'],
        specifications: ['Hypoallergenic', 'Paraben-Free', 'Cruelty-Free', 'Vegan', 'Dermatologist Tested', 'SPF Protection']
      };
    }
    
    // Sports & Outdoors categories
    if (categoryName.includes('sports') || categoryName.includes('outdoor') || categoryName.includes('fitness') || categoryName.includes('exercise')) {
      return {
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'One Size'],
        colors: ['Black', 'Navy', 'Red', 'Blue', 'Gray', 'Green', 'Orange', 'Yellow'],
        materials: ['Polyester', 'Nylon', 'Spandex', 'Cotton', 'Mesh', 'Waterproof'],
        specifications: ['Moisture Wicking', 'UV Protection', 'Breathable', 'Quick Dry', 'Anti-Odor', 'Reflective']
      };
    }
    
    // Automotive categories
    if (categoryName.includes('automotive') || categoryName.includes('auto') || categoryName.includes('car') || categoryName.includes('vehicle')) {
      return {
        sizes: ['Universal', 'Compact', 'Mid-Size', 'Full-Size', 'Truck', 'SUV'],
        colors: ['Black', 'Gray', 'Chrome', 'Red', 'Blue', 'Clear'],
        materials: ['Metal', 'Plastic', 'Rubber', 'Leather', 'Carbon Fiber', 'Aluminum'],
        specifications: ['OEM Compatible', 'Weatherproof', 'Heavy Duty', 'Easy Install', 'Professional Grade', 'Warranty Included']
      };
    }
    
    // Books & Media categories
    if (categoryName.includes('book') || categoryName.includes('media') || categoryName.includes('reading') || categoryName.includes('literature')) {
      return {
        sizes: ['Pocket', 'Paperback', 'Hardcover', 'Large Print', 'Audio'],
        colors: [],
        materials: ['Paperback', 'Hardcover', 'Digital', 'Audio'],
        specifications: ['New Release', 'Bestseller', 'Award Winner', 'Classic', 'Educational', 'Reference']
      };
    }
    
    // Toys & Games categories
    if (categoryName.includes('toy') || categoryName.includes('game') || categoryName.includes('kids') || categoryName.includes('children')) {
      return {
        sizes: ['Small', 'Medium', 'Large', 'Jumbo'],
        colors: ['Multi-Color', 'Red', 'Blue', 'Pink', 'Green', 'Yellow', 'Purple'],
        materials: ['Plastic', 'Wood', 'Fabric', 'Metal', 'Cardboard', 'Eco-Friendly'],
        specifications: ['Educational', 'Interactive', 'STEM', 'Creative', 'Outdoor', 'Indoor', 'Age 3+', 'Age 8+']
      };
    }
    
    // Food & Beverages categories
    if (categoryName.includes('food') || categoryName.includes('beverage') || categoryName.includes('drink') || categoryName.includes('snack')) {
      return {
        sizes: ['Single Serve', 'Family Size', 'Bulk', 'Travel Size'],
        colors: [],
        materials: [],
        specifications: ['Organic', 'Non-GMO', 'Gluten-Free', 'Vegan', 'Sugar-Free', 'Natural', 'Fair Trade']
      };
    }
    
    // Office & Business categories
    if (categoryName.includes('office') || categoryName.includes('business') || categoryName.includes('stationery')) {
      return {
        sizes: ['A4', 'Letter', 'Legal', 'Small', 'Standard', 'Large'],
        colors: ['Black', 'Blue', 'Red', 'Green', 'Clear', 'White', 'Assorted'],
        materials: ['Paper', 'Plastic', 'Metal', 'Fabric', 'Leather', 'Recycled'],
        specifications: ['Wireless', 'USB', 'Bluetooth', 'Eco-Friendly', 'Refillable', 'Multi-Function']
      };
    }
    
    // Arts & Crafts categories
    if (categoryName.includes('arts') || categoryName.includes('crafts') || categoryName.includes('creative') || categoryName.includes('hobby')) {
      return {
        sizes: ['Mini', 'Small', 'Standard', 'Large', 'Jumbo'],
        colors: ['Primary Colors', 'Pastels', 'Neon', 'Metallic', 'Earth Tones', 'Mixed'],
        materials: ['Paper', 'Canvas', 'Wood', 'Fabric', 'Plastic', 'Metal', 'Clay'],
        specifications: ['Non-Toxic', 'Washable', 'Acid Free', 'Archival Quality', 'Kid Safe', 'Professional Grade']
      };
    }
    
    // Pet Supplies categories
    if (categoryName.includes('pet') || categoryName.includes('animal') || categoryName.includes('dog') || categoryName.includes('cat')) {
      return {
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Black', 'Brown', 'Blue', 'Red', 'Pink', 'Green', 'Multi-Color'],
        materials: ['Nylon', 'Leather', 'Cotton', 'Stainless Steel', 'Plastic', 'Natural'],
        specifications: ['Machine Washable', 'Chew Resistant', 'Non-Slip', 'Adjustable', 'Interactive', 'Dental Health']
      };
    }
    
    // Baby & Kids categories
    if (categoryName.includes('baby') || categoryName.includes('infant') || categoryName.includes('toddler')) {
      return {
        sizes: ['Newborn', '0-3M', '3-6M', '6-12M', '12-18M', '18-24M', '2T', '3T', '4T'],
        colors: ['Pink', 'Blue', 'Yellow', 'White', 'Green', 'Purple', 'Multi-Color'],
        materials: ['Cotton', 'Organic Cotton', 'Bamboo', 'Polyester', 'Plastic', 'Silicone'],
        specifications: ['BPA-Free', 'Hypoallergenic', 'Machine Washable', 'Safety Tested', 'Non-Toxic', 'Age Appropriate']
      };
    }
    
    // Jewelry & Accessories categories
    if (categoryName.includes('jewelry') || categoryName.includes('accessories') || categoryName.includes('watch') || categoryName.includes('bag')) {
      return {
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'One Size', 'Adjustable'],
        colors: ['Gold', 'Silver', 'Rose Gold', 'Black', 'White', 'Brown', 'Multi-Color'],
        materials: ['Sterling Silver', 'Gold Plated', 'Stainless Steel', 'Leather', 'Fabric', 'Gemstone'],
        specifications: ['Hypoallergenic', 'Water Resistant', 'Adjustable', 'Handmade', 'Vintage Style', 'Designer']
      };
    }
    
    // Tools & Hardware categories
    if (categoryName.includes('tools') || categoryName.includes('hardware') || categoryName.includes('equipment')) {
      return {
        sizes: ['Compact', 'Standard', 'Heavy Duty', 'Professional'],
        colors: ['Black', 'Red', 'Blue', 'Yellow', 'Orange', 'Gray'],
        materials: ['Steel', 'Aluminum', 'Plastic', 'Carbon Steel', 'Stainless Steel'],
        specifications: ['Cordless', 'Rechargeable', 'Professional Grade', 'Lifetime Warranty', 'Precision', 'Multi-Tool']
      };
    }
    
    // Industrial & Scientific categories
    if (categoryName.includes('industrial') || categoryName.includes('scientific') || categoryName.includes('lab') || categoryName.includes('research')) {
      return {
        sizes: ['Micro', 'Standard', 'Large', 'Industrial'],
        colors: ['Clear', 'White', 'Black', 'Stainless'],
        materials: ['Glass', 'Stainless Steel', 'Plastic', 'Ceramic', 'PTFE'],
        specifications: ['Lab Grade', 'Autoclavable', 'Chemical Resistant', 'Precision', 'Calibrated', 'ISO Certified']
      };
    }
    
    // Musical Instruments categories
    if (categoryName.includes('music') || categoryName.includes('instrument') || categoryName.includes('audio')) {
      return {
        sizes: ['1/4', '1/2', '3/4', 'Full Size', 'Travel', 'Standard'],
        colors: ['Natural', 'Black', 'White', 'Sunburst', 'Red', 'Blue'],
        materials: ['Wood', 'Metal', 'Plastic', 'Carbon Fiber', 'Composite'],
        specifications: ['Professional', 'Student', 'Beginner', 'Electric', 'Acoustic', 'Digital']
      };
    }
    
    // Collectibles & Antiques categories
    if (categoryName.includes('collectible') || categoryName.includes('antique') || categoryName.includes('vintage')) {
      return {
        sizes: ['Small', 'Medium', 'Large', 'Miniature'],
        colors: [],
        materials: ['Ceramic', 'Metal', 'Glass', 'Wood', 'Plastic', 'Paper'],
        specifications: ['Authentic', 'Limited Edition', 'Vintage', 'Mint Condition', 'Rare', 'Certificate of Authenticity']
      };
    }
    
    // Travel & Luggage categories
    if (categoryName.includes('travel') || categoryName.includes('luggage') || categoryName.includes('bag')) {
      return {
        sizes: ['Carry-On', 'Medium', 'Large', 'Extra Large', 'Set'],
        colors: ['Black', 'Navy', 'Gray', 'Red', 'Blue', 'Brown'],
        materials: ['Hardshell', 'Softside', 'Leather', 'Nylon', 'Polyester'],
        specifications: ['TSA Lock', 'Expandable', 'Spinner Wheels', 'Lightweight', 'Durable', 'Warranty']
      };
    }
    
    // Party & Events categories
    if (categoryName.includes('party') || categoryName.includes('event') || categoryName.includes('celebration')) {
      return {
        sizes: ['Small', 'Medium', 'Large', 'Bulk Pack'],
        colors: ['Multi-Color', 'Gold', 'Silver', 'Pink', 'Blue', 'Red', 'Rainbow'],
        materials: ['Paper', 'Plastic', 'Foil', 'Fabric', 'Latex'],
        specifications: ['Biodegradable', 'Reusable', 'Disposable', 'Theme Pack', 'All-in-One', 'Premium Quality']
      };
    }
    
    // Religious & Spiritual categories
    if (categoryName.includes('religious') || categoryName.includes('spiritual') || categoryName.includes('faith')) {
      return {
        sizes: ['Pocket', 'Standard', 'Large Print', 'Gift Edition'],
        colors: ['Gold', 'Silver', 'Black', 'White', 'Brown'],
        materials: ['Leather', 'Hardcover', 'Paperback', 'Metal', 'Wood'],
        specifications: ['Blessed', 'Handcrafted', 'Traditional', 'Modern', 'Gift Boxed', 'Authentic']
      };
    }
    
    // Default - no filters
    return {
      sizes: [],
      colors: [],
      materials: [],
      specifications: []
    };
  };

  // Data fetching
  const { data: categories = [] } = useQuery({ queryKey: ['/api/categories'] });
  
  // Determine which API to use based on category selection
  const shouldFetchByCategory = selectedCategory !== 'all' && selectedCategory !== '';
  const categoryName = (categories as any[]).find((cat: any) => cat.id === parseInt(selectedCategory))?.name || selectedCategory;
  const isDefaultView = !selectedCategory && !selectedSubcategory;
  
  // Fetch best rated and bestsellers for default view (first visit)
  const { data: bestRatedData = [], isLoading: bestRatedLoading } = useQuery({
    queryKey: ['/api/products/best-rated-and-bestsellers'],
    queryFn: () => fetch('/api/products/best-rated-and-bestsellers?limit=5').then(res => res.json()),
    enabled: isDefaultView
  });
  
  // Fetch all products (fallback if no best rated data)
  const { data: allProducts = [] } = useQuery({
    queryKey: ['/api/products'],
    enabled: !shouldFetchByCategory && !isDefaultView
  });
  
  // Fetch products by category name when category is selected
  const { data: categoryProducts = [] } = useQuery({
    queryKey: ['/api/products', 'category', categoryName],
    queryFn: () => fetch(`/api/products?category=${encodeURIComponent(categoryName)}`).then(res => res.json()),
    enabled: shouldFetchByCategory && !selectedSubcategory && !!categoryName
  });
  
  // Fetch products by subcategory when subcategory is selected
  const { data: subcategoryProducts = [], isLoading: subcategoryLoading } = useQuery({
    queryKey: ['/api/products/by-subcategory', selectedSubcategory],
    queryFn: () => fetch(`/api/products/by-subcategory/${encodeURIComponent(selectedSubcategory)}`).then(res => res.json()),
    enabled: !!selectedSubcategory
  });
  
  // Choose which products to use - flatten best rated data for product display
  const products = selectedSubcategory ? subcategoryProducts : 
                   shouldFetchByCategory ? categoryProducts : 
                   isDefaultView ? bestRatedData.flatMap((cat: any) => cat.products) :
                   allProducts;



  // Computed values
  const availableBrands = useMemo(() => {
    const brands = [...new Set(products.map((p: any) => p.brand).filter(Boolean))];
    return brands.sort();
  }, [products]);

  const realPriceRange = useMemo(() => {
    if (products.length === 0) return [0, 1000];
    const prices = products.map((p: any) => p.price);
    return [Math.floor(Math.min(...prices)), Math.ceil(Math.max(...prices))];
  }, [products]);

  const availableRatings = [1, 2, 3, 4, 5];

  // Initialize category from URL
  useEffect(() => {
    const urlParams = new URLSearchParams(search);
    const categoryFromUrl = urlParams.get('category');
    if (categoryFromUrl && categoryFromUrl !== selectedCategory) {
      setSelectedCategory(categoryFromUrl);
    }
  }, [search]);

  // Initialize price range when products are loaded
  useEffect(() => {
    if (products.length > 0 && priceRange[0] === 0 && priceRange[1] === 0) {
      setPriceRange(realPriceRange as [number, number]);
    }
  }, [products, realPriceRange, priceRange]);

  // Filter products
  const filteredProducts = useMemo(() => {
    let filtered = products;

    // Price filter
    filtered = filtered.filter((product: any) =>
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    // Brand filter
    if (selectedBrands.length > 0) {
      filtered = filtered.filter((product: any) =>
        selectedBrands.includes(product.brand)
      );
    }

    // Rating filter
    if (ratingFilter > 0) {
      filtered = filtered.filter((product: any) =>
        product.averageRating >= ratingFilter
      );
    }

    // Category-specific filters
    const categoryFilters = getCategoryFilters();
    
    if (selectedSizes.length > 0) {
      filtered = filtered.filter((product: any) => {
        const productText = `${product.name} ${product.description}`.toLowerCase();
        return selectedSizes.some(size => 
          productText.includes(size.toLowerCase()) ||
          productText.includes(`size ${size.toLowerCase()}`)
        );
      });
    }

    if (selectedColors.length > 0) {
      filtered = filtered.filter((product: any) => {
        const productText = `${product.name} ${product.description}`.toLowerCase();
        return selectedColors.some(color => 
          productText.includes(color.toLowerCase())
        );
      });
    }

    if (selectedMaterials.length > 0) {
      filtered = filtered.filter((product: any) => {
        const productText = `${product.name} ${product.description}`.toLowerCase();
        return selectedMaterials.some(material => 
          productText.includes(material.toLowerCase())
        );
      });
    }

    if (selectedSpecifications.length > 0) {
      filtered = filtered.filter((product: any) => {
        const productText = `${product.name} ${product.description}`.toLowerCase();
        return selectedSpecifications.some(spec => 
          productText.includes(spec.toLowerCase())
        );
      });
    }

    // Sort products
    switch (sortBy) {
      case 'price-low':
        return filtered.sort((a: any, b: any) => a.price - b.price);
      case 'price-high':
        return filtered.sort((a: any, b: any) => b.price - a.price);
      case 'rating':
        // Sort by rating (products with ratings first, then by rating value)
        return filtered.sort((a: any, b: any) => {
          const aRating = a.averageRating || 0;
          const bRating = b.averageRating || 0;
          if (aRating === 0 && bRating === 0) return 0; // Both have no rating
          if (aRating === 0) return 1; // a has no rating, put it last
          if (bRating === 0) return -1; // b has no rating, put it last
          return bRating - aRating; // Sort by rating descending
        });
      case 'popular':
        // Sort by a popularity score based on multiple factors
        return filtered.sort((a: any, b: any) => {
          const aPopularity = (a.averageRating || 2.5) * (a.reviewCount || 1) + (a.soldCount || 0) * 0.1;
          const bPopularity = (b.averageRating || 2.5) * (b.reviewCount || 1) + (b.soldCount || 0) * 0.1;
          return bPopularity - aPopularity;
        });
      case 'newest':
        // Sort by ID (higher ID = newer product) as fallback for createdAt
        return filtered.sort((a: any, b: any) => {
          const aDate = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          const bDate = b.createdAt ? new Date(b.createdAt).getTime() : 0;
          if (aDate && bDate) return bDate - aDate; // Use actual dates if available
          // Fallback to product ID (assuming higher ID = newer)
          const aId = parseInt(a.id.replace(/\D/g, '')) || 0;
          const bId = parseInt(b.id.replace(/\D/g, '')) || 0;
          return bId - aId;
        });
      case 'discount':
        // Sort by discount percentage (if available) or lower price
        return filtered.sort((a: any, b: any) => {
          const aDiscount = a.discountPercentage || 0;
          const bDiscount = b.discountPercentage || 0;
          if (aDiscount === bDiscount) {
            // If same discount, sort by lower price
            return a.price - b.price;
          }
          return bDiscount - aDiscount;
        });
      default:
        // Most Relevant - smart sorting by multiple factors
        return filtered.sort((a: any, b: any) => {
          const aRelevance = (a.averageRating || 2.5) + (a.reviewCount || 0) * 0.01 + (a.soldCount || 0) * 0.001;
          const bRelevance = (b.averageRating || 2.5) + (b.reviewCount || 0) * 0.01 + (b.soldCount || 0) * 0.001;
          return bRelevance - aRelevance;
        });
    }
  }, [products, selectedCategory, selectedSubcategory, priceRange, selectedBrands, ratingFilter, selectedSizes, selectedColors, selectedMaterials, selectedSpecifications, sortBy]);

  // Active filters count
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (selectedBrands.length > 0) count += selectedBrands.length;
    if (ratingFilter > 0) count += 1;
    if (selectedSizes.length > 0) count += selectedSizes.length;
    if (selectedColors.length > 0) count += selectedColors.length;
    if (selectedMaterials.length > 0) count += selectedMaterials.length;
    if (selectedSpecifications.length > 0) count += selectedSpecifications.length;
    if (priceRange[0] !== realPriceRange[0] || priceRange[1] !== realPriceRange[1]) count += 1;
    return count;
  }, [selectedBrands, ratingFilter, selectedSizes, selectedColors, selectedMaterials, selectedSpecifications, priceRange, realPriceRange]);



  // Category selection
  const selectCategory = (categoryId: string) => {
    setIsSwitchingCategory(true);
    setSelectedCategory(categoryId);
    setSelectedSubcategory('');
    setDisplayedProducts(12);
    
    // Reset category-specific filters when switching categories
    setSelectedSizes([]);
    setSelectedColors([]);
    setSelectedMaterials([]);
    setSelectedSpecifications([]);
    
    setTimeout(() => setIsSwitchingCategory(false), 300);
  };

  // Load more products
  const loadMoreProducts = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      setDisplayedProducts(prev => prev + 12);
      setIsLoadingMore(false);
    }, 500);
  };

  // Filter Panel Component
  const FilterPanel = () => {
    const categoryFilters = getCategoryFilters();
    const hasCategoryFilters = categoryFilters.sizes.length > 0 || categoryFilters.colors.length > 0 || 
                              categoryFilters.materials.length > 0 || categoryFilters.specifications.length > 0;

    return (
      <Card className="mb-3">
        <CardContent className="p-3">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Filters
              {activeFiltersCount > 0 && (
                <Badge variant="secondary" className="text-xs">
                  {activeFiltersCount} active
                </Badge>
              )}
            </h3>
            
            <div className="flex items-center gap-2">
              {activeFiltersCount > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
            setSelectedBrands([]);
            setRatingFilter(0);
            setSelectedSizes([]);
            setSelectedColors([]);
            setSelectedMaterials([]);
            setSelectedSpecifications([]);
            setPriceRange(realPriceRange as [number, number]);
          }}
                  className="text-xs"
                >
                  Clear All
                </Button>
              )}
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
              >
                {showAdvancedFilters ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          {/* Basic Filters */}
          <div className="space-y-3 mb-3">
            {/* Sort Dropdown */}
            <div className="flex items-center">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full h-9">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Most Relevant</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Top Rated</SelectItem>
                  <SelectItem value="popular">Most Popular</SelectItem>
                  <SelectItem value="newest">Recently Added</SelectItem>
                  <SelectItem value="discount">Best Deals</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {/* Rating Filter */}
            <div className="flex items-center">
              <Select value={ratingFilter.toString()} onValueChange={(value) => setRatingFilter(parseInt(value))}>
                <SelectTrigger className="w-full h-9">
                  <div className="flex items-center gap-2">
                    {ratingFilter === 0 ? (
                      <>
                        <Star className="h-4 w-4" style={{ color: 'var(--primary-color)' }} />
                        <span>Any Rating</span>
                      </>
                    ) : (
                      <>
                        <div className="flex">
                          {[...Array(ratingFilter)].map((_, i) => (
                            <Star key={i} className="h-3 w-3 fill-current" style={{ color: 'var(--primary-color)' }} />
                          ))}
                        </div>
                        <span>{ratingFilter}+ Stars</span>
                      </>
                    )}
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">
                    <div className="flex items-center gap-2">
                      <span className="w-4 h-4 flex items-center justify-center text-sm" style={{ color: 'var(--primary-color)' }}>✓</span>
                      <span>Any Rating</span>
                    </div>
                  </SelectItem>
                  {availableRatings.map(rating => (
                    <SelectItem key={rating} value={rating.toString()}>
                      <div className="flex items-center gap-2">
                        <div className="flex">
                          {[...Array(rating)].map((_, i) => (
                            <Star key={i} className="h-3 w-3 fill-current" style={{ color: 'var(--primary-color)' }} />
                          ))}
                        </div>
                        <span>{rating}+ Stars</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Category-Specific Filters */}
          {hasCategoryFilters && (
            <div className="space-y-3 mb-3 border-t border-gray-200 dark:border-gray-700 pt-3">
              {/* Size Filters */}
              {categoryFilters.sizes.length > 0 && (
                <div>
                  <label className="text-sm font-medium mb-2 block text-gray-900 dark:text-gray-100">Size</label>
                  <div className="flex flex-wrap gap-2">
                    {categoryFilters.sizes.map(size => (
                      <Button
                        key={size}
                        variant={selectedSizes.includes(size) ? "default" : "outline"}
                        size="sm"
                        onClick={() => {
                          if (selectedSizes.includes(size)) {
                            setSelectedSizes(selectedSizes.filter(s => s !== size));
                          } else {
                            setSelectedSizes([...selectedSizes, size]);
                          }
                        }}
                        className={`h-8 px-3 text-xs ${
                          selectedSizes.includes(size) 
                            ? 'bg-[var(--primary-color)] hover:bg-[var(--primary-color-dark)] text-white border-[var(--primary-color)]' 
                            : ''
                        }`}
                      >
                        {size}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* Color Filters */}
              {categoryFilters.colors.length > 0 && (
                <div>
                  <label className="text-sm font-medium mb-2 block text-gray-900 dark:text-gray-100">Color</label>
                  <div className="flex flex-wrap gap-2">
                    {categoryFilters.colors.map(color => (
                      <div
                        key={color}
                        className={`relative cursor-pointer transition-all duration-200 ${
                          selectedColors.includes(color) 
                            ? 'ring-2 ring-offset-2 dark:ring-offset-gray-800' 
                            : 'hover:scale-110'
                        }`}
                        style={selectedColors.includes(color) ? { 
                          '--tw-ring-color': 'var(--primary-color)',
                          '--tw-ring-opacity': '1'
                        } as React.CSSProperties : {}}
                        onClick={() => {
                          if (selectedColors.includes(color)) {
                            setSelectedColors(selectedColors.filter(c => c !== color));
                          } else {
                            setSelectedColors([...selectedColors, color]);
                          }
                        }}
                        title={color}
                      >
                        <div 
                          className="w-8 h-8 rounded-full border-2 border-gray-300 dark:border-gray-600"
                          style={{ 
                            backgroundColor: colorSwatches[color] || '#9CA3AF',
                            border: color === 'White' ? '2px solid #D1D5DB' : `2px solid ${colorSwatches[color] || '#9CA3AF'}`
                          }}
                        />
                        {selectedColors.includes(color) && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div 
                              className="w-3 h-3 rounded-full"
                              style={{ 
                                backgroundColor: color === 'White' || color === 'Yellow' ? '#000' : '#fff'
                              }}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Material Filters */}
              {categoryFilters.materials.length > 0 && (
                <div>
                  <label className="text-sm font-medium mb-2 block text-gray-900 dark:text-gray-100">Material</label>
                  <div className="flex flex-wrap gap-2">
                    {categoryFilters.materials.map(material => (
                      <Button
                        key={material}
                        variant={selectedMaterials.includes(material) ? "default" : "outline"}
                        size="sm"
                        onClick={() => {
                          if (selectedMaterials.includes(material)) {
                            setSelectedMaterials(selectedMaterials.filter(m => m !== material));
                          } else {
                            setSelectedMaterials([...selectedMaterials, material]);
                          }
                        }}
                        className={`h-8 px-3 text-xs ${
                          selectedMaterials.includes(material) 
                            ? 'bg-[var(--primary-color)] hover:bg-[var(--primary-color-dark)] text-white border-[var(--primary-color)]' 
                            : ''
                        }`}
                      >
                        {material}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* Specifications Filters */}
              {categoryFilters.specifications.length > 0 && (
                <div>
                  <label className="text-sm font-medium mb-2 block text-gray-900 dark:text-gray-100">Features</label>
                  <div className="flex flex-wrap gap-2">
                    {categoryFilters.specifications.map(spec => (
                      <Button
                        key={spec}
                        variant={selectedSpecifications.includes(spec) ? "default" : "outline"}
                        size="sm"
                        onClick={() => {
                          if (selectedSpecifications.includes(spec)) {
                            setSelectedSpecifications(selectedSpecifications.filter(s => s !== spec));
                          } else {
                            setSelectedSpecifications([...selectedSpecifications, spec]);
                          }
                        }}
                        className={`h-8 px-3 text-xs ${
                          selectedSpecifications.includes(spec) 
                            ? 'bg-[var(--primary-color)] hover:bg-[var(--primary-color-dark)] text-white border-[var(--primary-color)]' 
                            : ''
                        }`}
                      >
                        {spec}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Advanced Filters */}
          {showAdvancedFilters && (
            <div className="space-y-3 border-t border-gray-200 dark:border-gray-700 pt-3">
              {/* Price Range */}
              <div>
                <label className="text-sm font-medium mb-2 block text-gray-900 dark:text-gray-100">
                  Price Range: ${priceRange[0]} - ${priceRange[1]}
                </label>
                <Slider
                  value={priceRange}
                  onValueChange={(value) => setPriceRange(value as [number, number])}
                  min={realPriceRange[0]}
                  max={realPriceRange[1]}
                  step={Math.max(1, Math.floor((realPriceRange[1] - realPriceRange[0]) / 100))}
                  className="mb-2"
                />
              </div>
              
              {/* Brand Filter */}
              <div>
                <label className="text-sm font-medium mb-2 block text-gray-900 dark:text-gray-100">Brands</label>
                <div className="grid grid-cols-1 gap-2">
                  {(availableBrands as string[]).map((brand: string) => (
                    <div key={brand} className="flex items-center space-x-2">
                      <Checkbox
                        id={brand}
                        checked={selectedBrands.includes(brand)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedBrands([...selectedBrands, brand]);
                          } else {
                            setSelectedBrands(selectedBrands.filter(b => b !== brand));
                          }
                        }}
                      />
                      <label htmlFor={brand} className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer">{brand}</label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  // SEO metadata
  const selectedCategoryName = (categories as any[]).find((c: any) => c.id === parseInt(selectedCategory))?.name || 'Categories';
  
  const seoTitle = `${selectedCategoryName} - Browse Products | Aveenix`;
  const seoDescription = `Browse ${filteredProducts.length}+ ${selectedCategoryName?.toLowerCase() || 'category'} products. Find quality items at competitive prices with fast shipping and excellent customer service.`;

  return (
    <MainEcommerceLayout>
      <SEO 
        title={seoTitle}
        description={seoDescription}
        keywords={`${selectedCategoryName.toLowerCase()}, online shopping, products`}
        canonicalUrl={`https://aveenix.com/categories?category=${selectedCategory}`}
      />
      <OfflineIndicator />
      <>
        <ErrorBoundary>
        <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
          <div className="max-w-[1500px] mx-auto px-2 pt-0 pb-2">
            {/* Breadcrumb Navigation */}
            <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 px-3 py-2 rounded-lg mb-3">
              <Home 
                className="h-4 w-4 cursor-pointer hover:text-gray-800 dark:hover:text-gray-200 transition-colors" 
                onClick={() => {
                  selectCategory('electronics');
                  setSelectedSubcategory('');
                }}
              />
              <span 
                className="cursor-pointer hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
                onClick={() => {
                  selectCategory('electronics');
                  setSelectedSubcategory('');
                }}
              >
                Home
              </span>
              
              <ChevronRight className="h-4 w-4" />
              <span className="text-gray-900 dark:text-white font-medium">
                {selectedCategoryName}
              </span>
            </div>

            <div className="flex gap-6">
              {/* Desktop Sidebar */}
              <div className="hidden lg:block w-80 flex-shrink-0">
                {/* Categories */}
                <Card className="mb-3">
                  <CardContent className="p-3">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-medium flex items-center gap-2">
                        <Layers className="h-4 w-4" />
                        All Categories
                      </h3>
                      <button
                        onClick={() => {
                          if (expandedCategories.length > 0) {
                            // Collapse all subcategories
                            setExpandedCategories([]);
                            setAllSubcategoriesCollapsed(true);
                          } else {
                            // No subcategories are open, so this button doesn't need to do anything
                            setAllSubcategoriesCollapsed(false);
                          }
                        }}
                        className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
                        title={expandedCategories.length > 0 ? "Collapse all subcategories" : "All subcategories collapsed"}
                      >
                        {expandedCategories.length > 0 ? (
                          <ChevronUp className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-gray-400 dark:text-gray-500" />
                        )}
                      </button>
                    </div>
                    <div className="border-b border-gray-200 dark:border-gray-700 mb-3"></div>
                    <div className="space-y-1">

                      {(categories as any[])
                        .filter((category: any) => category.name?.toLowerCase() !== 'uncategorized')
                        .map((category: any) => (
                        <div key={category.id}>
                          <Button
                            variant={selectedCategory === category.id ? 'default' : 'ghost'}
                            className={`w-full justify-between text-left h-8 ${
                              selectedCategory === category.id 
                                ? 'bg-[var(--primary-color)] hover:bg-[var(--primary-color-dark)] text-white' 
                                : ''
                            }`}
                            onClick={() => {
                              if (selectedCategory === category.id) {
                                // Toggle expansion
                                if (expandedCategories.includes(category.id)) {
                                  setExpandedCategories(expandedCategories.filter(id => id !== category.id));
                                } else {
                                  setExpandedCategories([...expandedCategories, category.id]);
                                }
                              } else {
                                selectCategory(category.id);
                                if (!expandedCategories.includes(category.id)) {
                                  setExpandedCategories([...expandedCategories, category.id]);
                                }
                              }
                            }}
                          >
                            <div className="flex items-center">
                              {React.createElement(getIconByName(category.icon), { className: "w-4 h-4 mr-2" })}
                              {category.name}
                            </div>
                            <div className="flex items-center gap-1">
                              <Badge variant="secondary" className="text-xs">
                                {category.productCount || 0}
                              </Badge>
                              {category.subcategories && category.subcategories.length > 0 && (
                                expandedCategories.includes(category.id) ? 
                                <ChevronUp className="h-3 w-3" /> : 
                                <ChevronDown className="h-3 w-3" />
                              )}
                            </div>
                          </Button>
                          
                          {/* Subcategories */}
                          {category.subcategories && category.subcategories.length > 0 && expandedCategories.includes(category.id) && (
                            <div className="ml-4 mt-1 space-y-1">
                              {category.subcategories.map((subcategory: any) => (
                                <Button
                                  key={subcategory.id}
                                  variant={selectedSubcategory === subcategory.name ? 'default' : 'ghost'}
                                  size="sm"
                                  className={`w-full justify-start text-left h-7 text-xs ${
                                    selectedSubcategory === subcategory.name 
                                      ? 'bg-[var(--primary-color)] hover:bg-[var(--primary-color-dark)] text-white' 
                                      : ''
                                  }`}
                                  onClick={() => {
                                    setSelectedSubcategory(subcategory.name);
                                    setSelectedCategory(category.id);
                                  }}
                                >
                                  {React.createElement(getIconByName(subcategory.icon), { className: "w-3 h-3 mr-2" })}
                                  {subcategory.name}
                                  <Badge variant="secondary" className="ml-auto text-xs">
                                    {subcategory.productCount || 0}
                                  </Badge>
                                </Button>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Filters */}
                <FilterPanel />
              </div>

              {/* Main Content */}
              <div className="flex-1 min-w-0">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {isDefaultView ? 'Best Rated & Best Sellers' : selectedCategoryName}
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                      {isDefaultView ? 
                        `Discover top-quality products from our most popular categories` : 
                        `${filteredProducts.length} products found`
                      }
                    </p>
                  </div>


                </div>

                {/* Filter Bar - hidden in default best rated view */}
                {!isDefaultView && (
                  <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        Showing {Math.min(displayedProducts, filteredProducts.length)} of {filteredProducts.length} products matching your filters
                      </span>
                    
                      <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger className="w-40 min-w-32">
                          <SelectValue placeholder="Sort by" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="relevance">Most Relevant</SelectItem>
                          <SelectItem value="price-low">Price: Low to High</SelectItem>
                          <SelectItem value="price-high">Price: High to Low</SelectItem>
                          <SelectItem value="rating">Top Rated</SelectItem>
                          <SelectItem value="popular">Most Popular</SelectItem>
                          <SelectItem value="newest">Recently Added</SelectItem>
                          <SelectItem value="discount">Best Deals</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant={viewMode === 'grid' ? 'default' : 'outline'}
                      size="sm"
                      className={viewMode === 'grid' ? 'bg-[var(--primary-color)] hover:bg-[var(--primary-color-dark)] text-white border-[var(--primary-color)]' : ''}
                      onClick={() => setViewMode('grid')}
                    >
                      <Grid3x3 className="h-4 w-4" />
                      Grid
                    </Button>
                    <Button
                      variant={viewMode === 'list' ? 'default' : 'outline'}
                      size="sm"
                      className={viewMode === 'list' ? 'bg-[var(--primary-color)] hover:bg-[var(--primary-color-dark)] text-white border-[var(--primary-color)]' : ''}
                      onClick={() => setViewMode('list')}
                    >
                      <List className="h-4 w-4" />
                      List
                    </Button>
                    
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="text-green-600 border-green-600 hover:bg-green-50 dark:hover:bg-green-950"
                      onClick={() => {
                        // Save current filter state to localStorage
                        const filterState = {
                          selectedCategory,
                          selectedSubcategory,
                          priceRange,
                          selectedBrands,
                          ratingFilter,
                          selectedSizes,
                          selectedColors,
                          selectedMaterials,
                          selectedSpecifications,
                          sortBy,
                          savedAt: new Date().toISOString(),
                          categoryName: (categories as any[]).find((c: any) => c.id === parseInt(selectedCategory))?.name || 'All Categories'
                        };
                        localStorage.setItem('savedFilters', JSON.stringify(filterState));
                        
                        // Show success notification
                        const notification = document.createElement('div');
                        notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 transition-all duration-300';
                        notification.textContent = '✓ Filter settings saved successfully!';
                        document.body.appendChild(notification);
                        
                        // Remove notification after 3 seconds
                        setTimeout(() => {
                          notification.style.opacity = '0';
                          setTimeout(() => {
                            if (document.body.contains(notification)) {
                              document.body.removeChild(notification);
                            }
                          }, 300);
                        }, 3000);
                      }}
                    >
                      Save Filter
                    </Button>
                    
                    {localStorage.getItem('savedFilters') && (
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="text-blue-600 border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950"
                        onClick={() => {
                          try {
                            const savedFilters = JSON.parse(localStorage.getItem('savedFilters') || '{}');
                            
                            // Apply saved filters
                            if (savedFilters.selectedCategory) setSelectedCategory(savedFilters.selectedCategory);
                            if (savedFilters.selectedSubcategory) setSelectedSubcategory(savedFilters.selectedSubcategory);
                            if (savedFilters.priceRange) setPriceRange(savedFilters.priceRange);
                            if (savedFilters.selectedBrands) setSelectedBrands(savedFilters.selectedBrands);
                            if (savedFilters.ratingFilter) setRatingFilter(savedFilters.ratingFilter);
                            if (savedFilters.selectedSizes) setSelectedSizes(savedFilters.selectedSizes);
                            if (savedFilters.selectedColors) setSelectedColors(savedFilters.selectedColors);
                            if (savedFilters.selectedMaterials) setSelectedMaterials(savedFilters.selectedMaterials);
                            if (savedFilters.selectedSpecifications) setSelectedSpecifications(savedFilters.selectedSpecifications);
                            if (savedFilters.sortBy) setSortBy(savedFilters.sortBy);
                            
                            // Show success notification
                            const notification = document.createElement('div');
                            notification.className = 'fixed top-4 right-4 bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 transition-all duration-300';
                            notification.textContent = `✓ Loaded filters from ${new Date(savedFilters.savedAt || Date.now()).toLocaleDateString()}`;
                            document.body.appendChild(notification);
                            
                            setTimeout(() => {
                              notification.style.opacity = '0';
                              setTimeout(() => {
                                if (document.body.contains(notification)) {
                                  document.body.removeChild(notification);
                                }
                              }, 300);
                            }, 3000);
                          } catch (error) {
                            console.error('Error loading saved filters:', error);
                          }
                        }}
                      >
                        Load Saved
                      </Button>
                    )}
                    
                    {activeFiltersCount > 0 && (
                      <Button 
                        variant="default" 
                        size="sm" 
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                        onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                      >
                        {activeFiltersCount} filters active
                      </Button>
                    )}
                    
                    {activeFiltersCount > 0 && (
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="text-red-600 border-red-600 hover:bg-red-50"
                        onClick={() => {
                          setSelectedCategory('electronics');
                          setSelectedSubcategory('');
                          setSelectedBrands([]);
                          setRatingFilter(0);
                          setSelectedSizes([]);
                          setSelectedColors([]);
                          setSelectedMaterials([]);
                          setSelectedSpecifications([]);
                          setPriceRange(realPriceRange as [number, number]);
                          setExpandedCategories([]);
                        }}
                      >
                        Clear All
                      </Button>
                    )}
                  </div>
                )}

                {/* Product Grid */}
                {isSwitchingCategory || bestRatedLoading ? (
                  <ProductGridSkeleton count={12} />
                ) : (
                  <>
                    {/* Category-based view for Best Rated & Best Sellers */}
                    {isDefaultView && bestRatedData.length > 0 ? (
                      <div className="space-y-8">
                        {bestRatedData.map((categoryGroup: any, groupIndex: number) => (
                          <div key={groupIndex} className="space-y-4">
                            <div className="flex items-center justify-between">
                              <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                <Trophy className="h-5 w-5 text-yellow-500" />
                                {categoryGroup.category}
                              </h2>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  // Find category ID and switch to it
                                  const category = (categories as any[]).find((cat: any) => 
                                    cat.name.toLowerCase().includes(categoryGroup.category.toLowerCase())
                                  );
                                  if (category) {
                                    setSelectedCategory(category.id.toString());
                                    setSelectedSubcategory('');
                                  }
                                }}
                                className="text-xs"
                              >
                                View All
                                <ChevronRight className="h-3 w-3 ml-1" />
                              </Button>
                            </div>
                            <div className={`grid gap-4 ${
                              viewMode === 'grid' 
                                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5' 
                                : 'grid-cols-1'
                            }`}>
                              {categoryGroup.products.map((product: any, index: number) => (
                                <LazyProductCard 
                                  key={product.id} 
                                  product={product} 
                                  index={index}
                                  viewMode={viewMode}
                                  onQuickView={handleQuickView}
                                />
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      /* Regular product grid for category/subcategory views */
                      <>
                        <div className={`grid gap-4 ${
                          viewMode === 'grid' 
                            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5' 
                            : 'grid-cols-1'
                        }`}>
                          {filteredProducts.slice(0, displayedProducts).map((product: any, index: number) => (
                            <LazyProductCard 
                              key={product.id} 
                              product={product} 
                              index={index}
                              viewMode={viewMode}
                              onQuickView={handleQuickView}
                            />
                          ))}
                        </div>

                        {/* Load More */}
                        {filteredProducts.length > displayedProducts && (
                          <div className="text-center mt-8">
                            <Button
                              onClick={loadMoreProducts}
                              disabled={isLoadingMore}
                              size="lg"
                              className="px-8"
                            >
                              {isLoadingMore ? 'Loading...' : `Load More (${filteredProducts.length - displayedProducts} remaining)`}
                            </Button>
                          </div>
                        )}
                      </>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
        </ErrorBoundary>
        
        {/* QuickView Modal */}
        <QuickViewModal
          product={quickViewProduct}
          isOpen={showQuickView}
          onClose={closeQuickView}
        />
      </>
    </MainEcommerceLayout>
  );
}