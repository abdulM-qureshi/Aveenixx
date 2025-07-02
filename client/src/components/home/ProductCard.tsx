import { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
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
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group transform hover:-translate-y-1">
      <div className="relative">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500" 
        />
        {product.isOnSale && (
          <div className="absolute top-2 right-2">
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">-{product.discountPercentage}%</span>
          </div>
        )}
        {product.isNew && (
          <div className="absolute top-2 right-2">
            <span className="bg-green-500 text-white text-xs px-2 py-1 rounded">New</span>
          </div>
        )}
        {product.isBestseller && (
          <div className="absolute top-2 right-2">
            <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded">Bestseller</span>
          </div>
        )}
        <button className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white dark:bg-gray-800 p-2 rounded-full shadow-md hover:bg-gray-50 dark:hover:bg-gray-700">
          <i className="fas fa-heart text-gray-600 dark:text-gray-300"></i>
        </button>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-sm mb-2 text-gray-900 dark:text-white line-clamp-2">
          {product.name}
        </h3>
        <div className="flex items-center mb-2">
          {renderStars(product.rating || "0")}
          <span className="text-xs text-gray-500 ml-1">({product.reviewCount})</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-orange-500">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through ml-2">${product.originalPrice}</span>
            )}
          </div>
        </div>
        <button className="w-full mt-3 bg-yellow-400 hover:bg-yellow-500 text-gray-900 py-2 rounded font-medium transition-colors">
          Add to Cart
        </button>
      </div>
    </div>
  );
}
