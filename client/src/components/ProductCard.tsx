import { Product } from "@shared/schema";
import { Heart, Eye, Scale, Bell, Star } from "lucide-react";
import { useState } from "react";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { Link } from "wouter";

interface ProductCardProps {
  product: Product;
  // Optional state management props for icon interactions
  wishlistProducts?: string[];
  compareProducts?: string[];
  notificationProducts?: string[];
  actualWishlistProducts?: string[];
  quickViewClicked?: string | null;
  onToggleWishlist?: (productId: string) => void;
  onToggleCompare?: (productId: string) => void;
  onToggleNotification?: (productId: string) => void;
  onToggleActualWishlist?: (productId: string) => void;
  onQuickView?: (productId: string) => void;
}

export default function ProductCard({ 
  product, 
  wishlistProducts = [],
  compareProducts = [],
  notificationProducts = [],
  actualWishlistProducts = [],
  quickViewClicked = null,
  onToggleWishlist,
  onToggleCompare,
  onToggleNotification,
  onToggleActualWishlist,
  onQuickView
}: ProductCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const { elementRef, hasIntersected } = useIntersectionObserver({ threshold: 0.1, rootMargin: '100px' });

  // Local state management for when no parent state is provided
  const [localWishlist, setLocalWishlist] = useState<string[]>([]);
  const [localCompare, setLocalCompare] = useState<string[]>([]);
  const [localNotifications, setLocalNotifications] = useState<string[]>([]);
  const [localActualWishlist, setLocalActualWishlist] = useState<string[]>([]);

  // Use provided state or fallback to local state
  const isInWishlist = onToggleWishlist ? wishlistProducts.includes(product.id) : localWishlist.includes(product.id);
  const isInCompare = onToggleCompare ? compareProducts.includes(product.id) : localCompare.includes(product.id);
  const isInNotifications = onToggleNotification ? notificationProducts.includes(product.id) : localNotifications.includes(product.id);
  const isInActualWishlist = onToggleActualWishlist ? actualWishlistProducts.includes(product.id) : localActualWishlist.includes(product.id);

  // Handle icon clicks
  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onToggleWishlist) {
      onToggleWishlist(product.id);
    } else {
      setLocalWishlist(prev => 
        prev.includes(product.id) 
          ? prev.filter(id => id !== product.id)
          : [...prev, product.id]
      );
    }
  };

  const handleCompareClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onToggleCompare) {
      onToggleCompare(product.id);
    } else {
      setLocalCompare(prev => 
        prev.includes(product.id) 
          ? prev.filter(id => id !== product.id)
          : [...prev, product.id]
      );
    }
  };

  const handleNotificationClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onToggleNotification) {
      onToggleNotification(product.id);
    } else {
      setLocalNotifications(prev => 
        prev.includes(product.id) 
          ? prev.filter(id => id !== product.id)
          : [...prev, product.id]
      );
    }
  };

  const handleActualWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onToggleActualWishlist) {
      onToggleActualWishlist(product.id);
    } else {
      setLocalActualWishlist(prev => 
        prev.includes(product.id) 
          ? prev.filter(id => id !== product.id)
          : [...prev, product.id]
      );
    }
  };

  const handleQuickViewClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onQuickView) {
      onQuickView(product.id);
    }
  };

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

  return (
    <Link href={`/product/${product.id}`} className="block">
      <div 
        ref={elementRef}
        className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group transform hover:-translate-y-1 hover:scale-[1.02] cursor-pointer hw-accel"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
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
        
        {/* Actual image - only load when in viewport */}
        {hasIntersected && (
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            className={`w-full h-48 object-cover transition-all duration-500 hw-accel ${
              isHovered ? 'scale-110 brightness-110' : 'scale-100'
            } ${
              imageLoaded && !imageError ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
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
        <div className={`absolute top-2 right-2 transition-all duration-300 z-10 ${
          isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
        }`}>
          <div className="flex flex-col gap-1">
            <button 
              onClick={handleCompareClick}
              className={`p-1.5 rounded-full shadow-md transition-all duration-200 transform hover:scale-110 hover:shadow-lg ${
                isInCompare 
                  ? 'bg-orange-100 dark:bg-orange-900 border-2' 
                  : 'bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
              style={{
                borderColor: isInCompare ? 'var(--primary-color)' : 'transparent',
                backgroundColor: isInCompare ? 'color-mix(in srgb, var(--primary-color) 10%, transparent)' : undefined
              }}
              title="Compare"
            >
              <Scale 
                className={`w-3.5 h-3.5 transition-colors ${
                  isInCompare ? 'fill-current' : ''
                }`}
                style={{ color: 'var(--primary-color)' }}
              />
            </button>
            <button 
              onClick={handleWishlistClick}
              className={`p-1.5 rounded-full shadow-md transition-all duration-200 transform hover:scale-110 hover:shadow-lg ${
                isInWishlist 
                  ? 'bg-orange-100 dark:bg-orange-900 border-2' 
                  : 'bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
              style={{
                borderColor: isInWishlist ? 'var(--primary-color)' : 'transparent',
                backgroundColor: isInWishlist ? 'color-mix(in srgb, var(--primary-color) 10%, transparent)' : undefined
              }}
              title="Add to Wishlist"
            >
              <Heart 
                className={`w-3.5 h-3.5 transition-colors ${
                  isInWishlist ? 'fill-current' : ''
                }`}
                style={{ color: 'var(--primary-color)' }}
              />
            </button>
            <button 
              onClick={handleNotificationClick}
              className={`p-1.5 rounded-full shadow-md transition-all duration-200 transform hover:scale-110 hover:shadow-lg ${
                isInNotifications 
                  ? 'bg-orange-100 dark:bg-orange-900 border-2' 
                  : 'bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
              style={{
                borderColor: isInNotifications ? 'var(--primary-color)' : 'transparent',
                backgroundColor: isInNotifications ? 'color-mix(in srgb, var(--primary-color) 10%, transparent)' : undefined
              }}
              title="Notifications"
            >
              <Bell 
                className={`w-3.5 h-3.5 transition-colors ${
                  isInNotifications ? 'fill-current' : ''
                }`}
                style={{ color: 'var(--primary-color)' }}
              />
            </button>
            <button 
              onClick={handleQuickViewClick}
              className="bg-white dark:bg-gray-800 p-1.5 rounded-full shadow-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 transform hover:scale-110 hover:shadow-lg" 
              title="Quick View"
            >
              <Eye 
                className="w-3.5 h-3.5 transition-colors" 
                style={{ color: 'var(--primary-color)' }}
              />
            </button>
            <button 
              onClick={handleActualWishlistClick}
              className={`p-1.5 rounded-full shadow-md transition-all duration-200 transform hover:scale-110 hover:shadow-lg ${
                isInActualWishlist 
                  ? 'bg-orange-100 dark:bg-orange-900 border-2' 
                  : 'bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
              style={{
                borderColor: isInActualWishlist ? 'var(--primary-color)' : 'transparent',
                backgroundColor: isInActualWishlist ? 'color-mix(in srgb, var(--primary-color) 10%, transparent)' : undefined
              }}
              title="Add to Favorites"
            >
              <Star 
                className={`w-3.5 h-3.5 transition-colors ${
                  isInActualWishlist ? 'fill-current' : ''
                }`}
                style={{ color: 'var(--primary-color)' }}
              />
            </button>
          </div>
        </div>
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
    </Link>
  );
}
