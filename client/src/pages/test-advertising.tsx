import { Monitor, Headphones, Smartphone, Tablet } from "lucide-react";

export default function TestAdvertising() {
  const tiles = [
    {
      title: "SUPER DEALS!",
      subtitle: "PREMIUM TABLETS",
      discount: "UP TO 60% OFF!",
      buttonText: "SHOP NOW →",
      icon: Tablet,
      bgClass: "bg-gradient-to-br from-purple-500 to-purple-600"
    },
    {
      title: "HOT SALE!",
      subtitle: "4K GAMING MONITORS",
      discount: "UP TO 55% OFF!",
      buttonText: "SHOP NOW →",
      icon: Monitor,
      bgClass: "bg-gradient-to-br from-gray-600 to-gray-700"
    },
    {
      title: "FLASH SALE!",
      subtitle: "WIRELESS HEADPHONES",
      discount: "UP TO 75% OFF!",
      buttonText: "SHOP NOW →",
      icon: Headphones,
      bgClass: "bg-gradient-to-br from-orange-500 to-orange-600"
    },
    {
      title: "MEGA SALE!",
      subtitle: "PREMIUM SMARTPHONES",
      discount: "UP TO 70% OFF!",
      buttonText: "SHOP NOW →",
      icon: Smartphone,
      bgClass: "bg-gradient-to-br from-green-500 to-green-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Advertising Tiles Test</h1>
        
        {/* Original Version */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Original Version</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {tiles.map((tile, index) => (
              <div
                key={index}
                className={`${tile.bgClass} rounded-lg p-4 text-white relative overflow-hidden transition-all duration-300 hover:shadow-lg`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="font-bold text-sm">{tile.title}</h3>
                    <p className="text-xs opacity-90">{tile.subtitle}</p>
                  </div>
                  <tile.icon className="w-8 h-8 opacity-80" />
                </div>
                <p className="text-xs font-medium mb-3">{tile.discount}</p>
                <button className="text-xs font-semibold hover:underline">
                  {tile.buttonText}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Version with Theme Colors */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Enhanced Version - Theme Colors</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {tiles.map((tile, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-lg p-4 relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-105 border-2 border-transparent hover:border-[var(--primary-color)]"
                style={{
                  background: `linear-gradient(135deg, var(--primary-color), color-mix(in srgb, var(--primary-color) 80%, black 20%))`
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="font-bold text-sm text-white">{tile.title}</h3>
                    <p className="text-xs text-white/90">{tile.subtitle}</p>
                  </div>
                  <tile.icon className="w-8 h-8 text-white/80 transition-transform duration-300 hover:scale-110" />
                </div>
                <p className="text-xs font-medium mb-3 text-white">{tile.discount}</p>
                <button className="text-xs font-semibold text-white hover:text-yellow-200 transition-colors duration-200">
                  {tile.buttonText}
                </button>
                
                {/* Add subtle pattern overlay */}
                <div className="absolute inset-0 opacity-10 bg-gradient-to-br from-white to-transparent"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Version with Animations */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Enhanced Version - Animations & Effects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {tiles.map((tile, index) => (
              <div
                key={index}
                className="group bg-white dark:bg-gray-800 rounded-lg p-4 relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-105 cursor-pointer"
                style={{
                  background: `linear-gradient(135deg, var(--primary-color), color-mix(in srgb, var(--primary-color) 80%, black 20%))`
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="font-bold text-sm text-white group-hover:text-yellow-200 transition-colors duration-200">{tile.title}</h3>
                    <p className="text-xs text-white/90">{tile.subtitle}</p>
                  </div>
                  <tile.icon className="w-8 h-8 text-white/80 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12" />
                </div>
                <p className="text-xs font-medium mb-3 text-white text-lg group-hover:text-yellow-200 transition-all duration-200">{tile.discount}</p>
                <button className="text-xs font-semibold text-white hover:text-yellow-200 transition-colors duration-200 group-hover:underline">
                  {tile.buttonText}
                </button>
                
                {/* Animated background effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 bg-gradient-to-br from-white to-transparent"></div>
                
                {/* Animated border */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-yellow-300/50 rounded-lg transition-all duration-300"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Version with Countdown Timers */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Enhanced Version - With Countdown & Badges</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
                  <tile.icon className="w-8 h-8 text-white/80 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12" />
                </div>
                
                <p className="text-lg font-bold mb-2 text-white group-hover:text-yellow-200 transition-all duration-200">{tile.discount}</p>
                
                {/* Countdown Timer */}
                <div className="text-xs text-white/90 mb-3">
                  <span className="font-medium">Ends in: </span>
                  <span className="font-mono bg-black/20 px-1 rounded">02:15:30</span>
                </div>
                
                <button className="text-xs font-semibold text-white hover:text-yellow-200 transition-colors duration-200 group-hover:underline bg-black/20 px-3 py-1 rounded-full">
                  {tile.buttonText}
                </button>
                
                {/* Stock indicator */}
                <div className="absolute bottom-2 right-2 text-xs text-white/70">
                  Only {Math.floor(Math.random() * 10) + 1} left!
                </div>
                
                {/* Animated background effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 bg-gradient-to-br from-white to-transparent"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}