import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Heart, Scale, ShoppingCart, Star, Bell, X, Clock } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import type { Product } from '@shared/schema';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToWishlist?: (productId: string) => void;
  onAddToCompare?: (productId: string) => void;
  onAddToNotification?: (productId: string) => void;
  wishlistProducts?: string[];
  compareProducts?: string[];
  notificationProducts?: string[];
}

export default function QuickViewModal({
  product,
  isOpen,
  onClose,
  onAddToWishlist,
  onAddToCompare,
  onAddToNotification,
  wishlistProducts = [],
  compareProducts = [],
  notificationProducts = []
}: QuickViewModalProps) {
  const { addToCart } = useCart();
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setQuantity(1);
      setSelectedImage(0);
    }
  }, [isOpen]);

  if (!product) return null;

  const images = [
    product.imageUrl,
    product.imageUrl2,
    product.imageUrl3,
    product.imageUrl4
  ].filter(Boolean);

  const isInWishlist = wishlistProducts.includes(product.id);
  const isInCompare = compareProducts.includes(product.id);
  const hasNotification = notificationProducts.includes(product.id);

  const showToast = (message: string, bgColor: string = 'bg-[var(--primary-color)]') => {
    const toast = document.createElement('div');
    toast.className = `fixed top-4 right-4 ${bgColor} text-white px-4 py-2 rounded-lg shadow-lg z-50 transition-opacity`;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => document.body.removeChild(toast), 300);
    }, 2000);
  };

  const handleAddToCart = async () => {
    setIsAddingToCart(true);
    try {
      await addToCart({
        id: product.id,
        name: product.name,
        price: Number(product.price) || 0,
        image: product.imageUrl,
        sku: product.sku || undefined,
        brand: product.brand || undefined
      });
      showToast('Product added to cart successfully!');
    } catch (error) {
      console.error('Error adding product to cart:', error);
      showToast('Failed to add product to cart. Please try again.', 'bg-red-500');
    } finally {
      setIsAddingToCart(false);
    }
  };

  const handleWishlistClick = () => {
    if (onAddToWishlist) {
      onAddToWishlist(product.id);
      showToast(
        isInWishlist ? 'Removed from wishlist' : 'Added to wishlist'
      );
    }
  };

  const handleCompareClick = () => {
    if (onAddToCompare) {
      onAddToCompare(product.id);
      showToast(
        isInCompare ? 'Removed from comparison' : 'Added to comparison'
      );
    }
  };

  const handleNotificationClick = () => {
    if (onAddToNotification) {
      onAddToNotification(product.id);
      showToast(
        hasNotification ? 'Notification removed' : 'Price alert set!'
      );
    }
  };

  const renderStars = (rating: string) => {
    const ratingNum = parseFloat(rating);
    const fullStars = Math.floor(ratingNum);
    const hasHalfStar = ratingNum % 1 !== 0;
    
    return (
      <div className="flex items-center gap-1">
        <div className="flex text-yellow-400 text-sm">
          {[...Array(fullStars)].map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-current" />
          ))}
          {hasHalfStar && <Star className="h-4 w-4 fill-current opacity-50" />}
          {[...Array(5 - Math.ceil(ratingNum))].map((_, i) => (
            <Star key={i + fullStars} className="h-4 w-4 text-gray-300" />
          ))}
        </div>
        <span className="text-sm text-gray-600 dark:text-gray-400">
          {rating} ({product.reviewCount || 0} reviews)
        </span>
      </div>
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            Quick View
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-6 w-6 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </DialogTitle>
        </DialogHeader>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-16 h-16 rounded border-2 overflow-hidden ${
                      selectedImage === index 
                        ? 'border-[var(--primary-color)]' 
                        : 'border-gray-200 dark:border-gray-700'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} - view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {product.name}
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                {product.brand}
              </p>
            </div>

            {/* Rating */}
            {product.rating && renderStars(product.rating)}

            {/* Price */}
            <div className="flex items-center gap-2">
              <span className="text-3xl font-bold text-[var(--primary-color)]">
                ${product.price}
              </span>
              {product.originalPrice && parseFloat(product.originalPrice) > parseFloat(product.price) && (
                <>
                  <span className="text-xl text-gray-500 line-through">
                    ${product.originalPrice}
                  </span>
                  <Badge variant="destructive">
                    -{Math.round(((parseFloat(product.originalPrice) - parseFloat(product.price)) / parseFloat(product.originalPrice)) * 100)}%
                  </Badge>
                </>
              )}
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2">
              <Badge className="bg-[var(--primary-color)] bg-opacity-20 text-[var(--primary-color)]">
                {product.inStock ? 'In Stock' : 'Limited Stock'}
              </Badge>
              <span className="text-sm text-gray-500 flex items-center">
                <Clock className="w-3 h-3 mr-1" />
                {product.estimatedDelivery || '2-3 days delivery'}
              </span>
            </div>

            {/* Description */}
            {product.description && (
              <div>
                <h4 className="font-semibold mb-2">Description</h4>
                <p className="text-gray-600 dark:text-gray-400 line-clamp-4">
                  {product.description}
                </p>
              </div>
            )}

            {/* Quantity */}
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium">Quantity:</label>
              <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  -
                </button>
                <span className="px-3 py-1 border-x border-gray-300 dark:border-gray-600">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button
                onClick={handleAddToCart}
                disabled={isAddingToCart}
                className="w-full bg-[var(--primary-color)] hover:bg-[var(--primary-color-dark)] text-white"
                size="lg"
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                {isAddingToCart ? 'Adding...' : 'Add to Cart'}
              </Button>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={handleWishlistClick}
                  className={`flex-1 ${isInWishlist ? 'text-red-500 border-red-500' : ''}`}
                >
                  <Heart className={`w-4 h-4 mr-2 ${isInWishlist ? 'fill-current' : ''}`} />
                  {isInWishlist ? 'Wishlisted' : 'Add to Wishlist'}
                </Button>

                <Button
                  variant="outline"
                  onClick={handleCompareClick}
                  className={`flex-1 ${isInCompare ? 'text-[var(--primary-color)] border-[var(--primary-color)]' : ''}`}
                >
                  <Scale className={`w-4 h-4 mr-2 ${isInCompare ? 'fill-current' : ''}`} />
                  {isInCompare ? 'Comparing' : 'Compare'}
                </Button>

                <Button
                  variant="outline"
                  onClick={handleNotificationClick}
                  className={`flex-1 ${hasNotification ? 'text-[var(--primary-color)] border-[var(--primary-color)]' : ''}`}
                >
                  <Bell className={`w-4 h-4 mr-2 ${hasNotification ? 'fill-current' : ''}`} />
                  {hasNotification ? 'Alert Set' : 'Price Alert'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}