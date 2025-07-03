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
      category: "Sony • Audio",
      name: "Sony WH-1000XM5 Headphones",
      description: "Noise Cancelling • 30H Battery • Hi-Res",
      image: "/api/placeholder/200/200",
      originalPrice: "$399.00",
      salePrice: "$299.00",
      rating: 4.7,
      reviews: 67,
      shipping: "Free Shipping",
      delivery: "Arrives tomorrow",
      badge: "Hot",
      badgeColor: "bg-red-500"
    },
    {
      id: 2,
      category: "PlayStation • Gaming",
      name: "Game Console Controller • USB 3.0",
      description: "Wireless • Dual Shock • 15H Battery • RGB",
      image: "/api/placeholder/200/200",
      originalPrice: "$129.00",
      salePrice: "$99.00",
      rating: 4.9,
      reviews: 234,
      shipping: "Free Shipping",
      delivery: "Arrives in 1-2 days",
      badge: "Gaming",
      badgeColor: "bg-blue-500"
    },
    {
      id: 3,
      category: "Bose • Audio Speakers",
      name: "Wireless Audio System Multiroom",
      description: "360° Sound • WiFi 6 • Voice Control • Alexa",
      image: "/api/placeholder/200/200",
      originalPrice: "$2,199.00",
      salePrice: "$2,299.00",
      rating: 4.6,
      reviews: 45,
      shipping: "Free Shipping",
      delivery: "Arrives in 3-5 days",
      badge: "Premium Audio",
      badgeColor: "bg-orange-500"
    },
    {
      id: 4,
      category: "HP • Laptops",
      name: "Tablet White EliteBook Revolve",
      description: "Intel i7 • 16GB RAM • 512GB SSD • Touch",
      image: "/api/placeholder/200/200",
      originalPrice: "$1,499.00",
      salePrice: "$1,300.00",
      rating: 4.4,
      reviews: 156,
      shipping: "Free Shipping",
      delivery: "Arrives in 2-3 days",
      badge: "Business",
      badgeColor: "bg-blue-600"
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {dailyDeals.map((product) => (
          <div key={product.id} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 hover:shadow-lg transition-shadow">
            {/* Category */}
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">{product.category}</p>
            
            {/* Product Name */}
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
              {product.name}
            </h3>
            
            {/* Description */}
            <p className="text-xs text-gray-600 dark:text-gray-300 mb-3">{product.description}</p>
            
            {/* Product Image */}
            <div className="bg-gray-100 dark:bg-gray-700 rounded-lg mb-4 h-40 flex items-center justify-center">
              <div className="w-20 h-20 bg-gray-300 dark:bg-gray-600 rounded"></div>
            </div>
            
            {/* Shipping & Delivery */}
            <div className="space-y-1 mb-3">
              <p className="text-xs text-green-600 dark:text-green-400">{product.shipping}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{product.delivery}</p>
            </div>
            
            {/* Rating */}
            <div className="flex items-center space-x-2 mb-3">
              {renderStars(product.rating)}
              <span className="text-xs text-gray-500">({product.reviews})</span>
            </div>
            
            {/* Pricing */}
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-lg font-bold text-red-600 dark:text-red-400">{product.salePrice}</p>
                <p className="text-sm text-gray-500 line-through">{product.originalPrice}</p>
              </div>
              <span className={`${product.badgeColor} text-white text-xs px-2 py-1 rounded`}>
                {product.badge}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}