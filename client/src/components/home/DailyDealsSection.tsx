import { Clock } from "lucide-react";
import { useState, useEffect } from "react";

export default function DailyDealsSection() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 7,
    minutes: 56,
    seconds: 36
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const dailyDeals = [
    {
      id: 1,
      name: "Gaming Headset Pro RGB",
      image: "/api/placeholder/300/300",
      originalPrice: "$199.99",
      salePrice: "$149.99",
      rating: 4.5,
      reviews: 45,
      discount: "-25%"
    },
    {
      id: 2,
      name: "Wireless Gaming Mouse Pro",
      image: "/api/placeholder/300/300",
      originalPrice: "$79.99",
      salePrice: "$59.99",
      rating: 4.8,
      reviews: 128,
      discount: "-25%"
    },
    {
      id: 3,
      name: "Mechanical Keyboard RGB",
      image: "/api/placeholder/300/300",
      originalPrice: "$159.99",
      salePrice: "$119.99",
      rating: 4.6,
      reviews: 89,
      discount: "-25%"
    },
    {
      id: 4,
      name: "4K Gaming Monitor 27inch",
      image: "/api/placeholder/300/300",
      originalPrice: "$449.99",
      salePrice: "$349.99",
      rating: 4.7,
      reviews: 156,
      discount: "-22%"
    }
  ];

  const renderStars = (rating: number) => {
    return (
      <div className="flex text-yellow-400 text-sm">
        {[...Array(5)].map((_, i) => (
          <i key={i} className={`fas fa-star ${i < Math.floor(rating) ? '' : 'opacity-30'}`}></i>
        ))}
      </div>
    );
  };

  return (
    <div className="mb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Daily Deals</h2>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-yellow-500 text-white px-4 py-2 rounded-full">
            <Clock className="w-4 h-4" />
            <span className="text-sm font-semibold">
              Ends In: {timeLeft.hours}:{timeLeft.minutes.toString().padStart(2, '0')}:{timeLeft.seconds.toString().padStart(2, '0')}
            </span>
          </div>
          <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-orange-500 text-sm">
            Go to Daily Deals Section →
          </a>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {dailyDeals.map((product) => (
          <div key={product.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 relative overflow-hidden group transform hover:-translate-y-1">
            {/* Discount Badge */}
            <div className="absolute top-3 right-3 z-10">
              <span className="bg-red-500 text-white text-sm font-bold px-2 py-1 rounded">
                {product.discount}
              </span>
            </div>
            
            {/* Wishlist Button */}
            <button className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity bg-white dark:bg-gray-800 p-2 rounded-full shadow-md hover:bg-gray-50 dark:hover:bg-gray-700 z-10">
              <i className="fas fa-heart text-gray-600 dark:text-gray-300"></i>
            </button>
            
            {/* Product Image */}
            <div className="relative overflow-hidden">
              <div className="w-full h-48 bg-gradient-to-br from-amber-100 to-orange-200 dark:from-amber-900 dark:to-orange-800 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <div className="w-24 h-24 bg-gray-800 dark:bg-gray-200 rounded-full flex items-center justify-center">
                  <svg className="w-12 h-12 text-white dark:text-gray-800" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                  </svg>
                </div>
              </div>
            </div>
            
            {/* Product Details */}
            <div className="p-4">
              {/* Product Name */}
              <h3 className="font-semibold text-sm mb-2 text-gray-900 dark:text-white line-clamp-2">
                {product.name}
              </h3>
              
              {/* Rating */}
              <div className="flex items-center space-x-1 mb-3">
                {renderStars(product.rating)}
                <span className="text-xs text-gray-500 ml-1">({product.reviews})</span>
              </div>
              
              {/* Pricing */}
              <div className="mb-4">
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-bold text-orange-500">{product.salePrice}</span>
                  <span className="text-sm text-gray-500 line-through">{product.originalPrice}</span>
                </div>
              </div>
              
              {/* Add to Cart Button */}
              <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2.5 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg text-sm">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}