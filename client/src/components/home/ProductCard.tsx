import { Product } from "@shared/schema";
import { Heart, Eye, Scale, ShoppingCart, Plus } from "lucide-react";
import { useState } from "react";
import QuickViewModal from "./QuickViewModal";

interface ProductCardProps {
  product: Product;
  enableQuickActions?: boolean;
}

export default function ProductCard({ product, enableQuickActions = false }: ProductCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [showQuickAdd, setShowQuickAdd] = useState(false);

  const renderStars = (rating: string) => {
    const ratingNum = parseFloat(rating);
    const fullStars = Math.floor(ratingNum);
    const hasHalfStar = ratingNum % 1 !== 0;
    
    return (
      <div className="flex text-yellow-400 text-xs">
        {[...Array(fullStars)].map((_, i) => (
          <i key={i} className="fas fa-star"></i>
        ))}
        {hasHalfStar && <i className="fas fa-star-half-alt"></i>}
        {[...Array(5 - Math.ceil(ratingNum))].map((_, i) => (
          <i key={i + fullStars} className="far fa-star"></i>
        ))}
      </div>
    );
  };

  const handleQuickAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log(`Quick added ${product.name} to cart`);
    setShowQuickAdd(true);
    setTimeout(() => setShowQuickAdd(false), 2000);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsQuickViewOpen(true);
  };

  return (
    <>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group transform hover:-translate-y-1">
      <div className="relative">
        {/* Loading placeholder */}
        {!imageLoaded && !imageError && (
          <div className="w-full h-48 bg-gray-200 dark:bg-gray-700 animate-pulse flex items-center justify-center">
            <div className="w-16 h-16 bg-gray-300 dark:bg-gray-600 rounded-full animate-pulse"></div>
          </div>
        )}
        
        {/* Error placeholder */}
        {imageError && (
          <div className="w-full h-48 bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
            <div className="text-center text-gray-500 dark:text-gray-400">
              <div className="w-16 h-16 bg-gray-200 dark:bg-gray-600 rounded-full mx-auto mb-2"></div>
              <p className="text-xs">Image unavailable</p>
            </div>
          </div>
        )}
        
        {/* Actual image */}
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
          className={`w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500 ${
            imageLoaded && !imageError ? 'opacity-100' : 'opacity-0'
          }`}
        />
        {product.isOnSale && (
          <div className="absolute top-2 left-2 z-20">
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">-{product.discountPercentage}%</span>
          </div>
        )}
        {product.isNew && (
          <div className="absolute top-2 left-2 z-20">
            <span className="bg-green-500 text-white text-xs px-2 py-1 rounded">New</span>
          </div>
        )}
        {product.isBestseller && (
          <div className="absolute top-2 left-2 z-20">
            <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded">Bestseller</span>
          </div>
        )}
        {/* All Icons in Vertical Stack */}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
          <div className="flex flex-col gap-1">
            <button className="bg-white dark:bg-gray-800 p-1.5 rounded-full shadow-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors" title="Add to Wishlist">
              <Heart className="w-3.5 h-3.5 theme-color" />
            </button>
            <button 
              onClick={handleQuickView}
              className="bg-white dark:bg-gray-800 p-1.5 rounded-full shadow-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors" 
              title="Quick View"
            >
              <Eye className="w-3.5 h-3.5 theme-color" />
            </button>
            <button className="bg-white dark:bg-gray-800 p-1.5 rounded-full shadow-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors" title="Compare">
              <Scale className="w-3.5 h-3.5 theme-color" />
            </button>
            {enableQuickActions && (
              <button 
                onClick={handleQuickAddToCart}
                className="bg-white dark:bg-gray-800 p-1.5 rounded-full shadow-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors" 
                title="Quick Add to Cart"
              >
                <Plus className="w-3.5 h-3.5 theme-color" />
              </button>
            )}
          </div>
        </div>

        {/* Quick Add Success Notification */}
        {showQuickAdd && (
          <div className="absolute top-2 left-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded shadow-md z-20 animate-bounce">
            Added to Cart!
          </div>
        )}

        {/* Quick Add to Cart Button (Bottom Hover) */}
        {enableQuickActions && (
          <div className="absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity z-10">
            <button
              onClick={handleQuickAddToCart}
              className="w-full py-2 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 hover:opacity-90"
              style={{ backgroundColor: 'var(--primary-color)' }}
            >
              <ShoppingCart className="w-4 h-4" />
              Quick Add
            </button>
          </div>
        )}
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-sm mb-1.5 text-gray-900 dark:text-white line-clamp-2 leading-tight">
          {product.name}
        </h3>
        <div className="flex items-center mb-2">
          {renderStars(product.rating || "0")}
          <span className="text-xs text-gray-500 ml-1 font-medium">({product.reviewCount})</span>
        </div>
        <div className="flex items-center justify-between mb-2">
          <div>
            <span className="text-base font-bold" style={{ color: 'var(--primary-color)' }}>${product.price}</span>
            {product.originalPrice && (
              <span className="text-xs text-gray-500 line-through ml-1.5">${product.originalPrice}</span>
            )}
          </div>
        </div>
        <button className="w-full mt-2 py-1.5 rounded text-sm font-semibold transition-colors text-white hover-color-bg" style={{ backgroundColor: 'var(--primary-color)' }}>
          Add to Cart
        </button>
      </div>
    </div>

    {/* Quick View Modal */}
    <QuickViewModal 
      product={product}
      isOpen={isQuickViewOpen}
      onClose={() => setIsQuickViewOpen(false)}
    />
  </>
  );
}
