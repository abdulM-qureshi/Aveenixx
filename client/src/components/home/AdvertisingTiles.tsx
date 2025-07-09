import { Monitor, Headphones, Smartphone, Tablet } from "lucide-react";
import { useEffect, useState } from "react";

export default function AdvertisingTiles() {
  const [countdown, setCountdown] = useState({
    hours: 2,
    minutes: 15,
    seconds: 30
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        let { hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (time: number) => time.toString().padStart(2, '0');

  const tiles = [
    {
      title: "SUPER DEALS!",
      subtitle: "PREMIUM TABLETS",
      discount: "UP TO 60% OFF!",
      buttonText: "SHOP NOW →",
      icon: <Tablet className="w-8 h-8 text-white/80 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12" />,
      stockLeft: Math.floor(Math.random() * 10) + 1
    },
    {
      title: "HOT SALE!",
      subtitle: "4K GAMING MONITORS",
      discount: "UP TO 55% OFF!",
      buttonText: "SHOP NOW →",
      icon: <Monitor className="w-8 h-8 text-white/80 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12" />,
      stockLeft: Math.floor(Math.random() * 10) + 1
    },
    {
      title: "FLASH SALE!",
      subtitle: "WIRELESS HEADPHONES",
      discount: "UP TO 75% OFF!",
      buttonText: "SHOP NOW →",
      icon: <Headphones className="w-8 h-8 text-white/80 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12" />,
      stockLeft: Math.floor(Math.random() * 10) + 1
    },
    {
      title: "MEGA SALE!",
      subtitle: "PREMIUM SMARTPHONES",
      discount: "UP TO 70% OFF!",
      buttonText: "SHOP NOW →",
      icon: <Smartphone className="w-8 h-8 text-white/80 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12" />,
      stockLeft: Math.floor(Math.random() * 10) + 1
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {tiles.map((tile, index) => (
        <div
          key={index}
          className="group bg-white dark:bg-gray-800 rounded-lg p-4 relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-105 cursor-pointer"
          style={{
            background: `linear-gradient(135deg, var(--primary-color), color-mix(in srgb, var(--primary-color) 80%, black 20%))`
          }}
        >
          {/* Limited Time Badge */}
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">
            LIMITED
          </div>
          
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="font-bold text-sm text-white group-hover:text-yellow-200 transition-colors duration-200">{tile.title}</h3>
              <p className="text-xs text-white/90">{tile.subtitle}</p>
            </div>
            {tile.icon}
          </div>
          
          <p className="text-lg font-bold mb-2 text-white group-hover:text-yellow-200 transition-all duration-200">{tile.discount}</p>
          
          {/* Countdown Timer */}
          <div className="text-xs text-white/90 mb-3">
            <span className="font-medium">Ends in: </span>
            <span className="font-mono bg-black/20 px-1 rounded">
              {formatTime(countdown.hours)}:{formatTime(countdown.minutes)}:{formatTime(countdown.seconds)}
            </span>
          </div>
          
          <button className="text-xs font-semibold text-white hover:text-yellow-200 transition-colors duration-200 group-hover:underline bg-black/20 px-3 py-1 rounded-full">
            {tile.buttonText}
          </button>
          
          {/* Stock indicator */}
          <div className="absolute bottom-2 right-2 text-xs text-white/70">
            Only {tile.stockLeft} left!
          </div>
          
          {/* Animated background effect */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 bg-gradient-to-br from-white to-transparent"></div>
          
          {/* Animated border */}
          <div className="absolute inset-0 border-2 border-transparent group-hover:border-yellow-300/50 rounded-lg transition-all duration-300"></div>
        </div>
      ))}
    </div>
  );
}