import { ShoppingBag, Monitor, Headphones, Tablet, Smartphone } from "lucide-react";

export default function AdvertisingTiles() {
  const tiles = [
    {
      title: "SUPER DEALS!",
      subtitle: "PREMIUM",
      subtitle2: "TABLETS",
      discount: "UP TO 60% OFF!",
      buttonText: "SHOP NOW",
      icon: <Tablet className="w-10 h-10" />,
      bgColor: "bg-gradient-to-r from-blue-400 to-purple-600",
      textColor: "text-white"
    },
    {
      title: "HOT SALE!",
      subtitle: "4K GAMING",
      subtitle2: "MONITORS",
      discount: "UP TO 55% OFF!",
      buttonText: "SHOP NOW",
      icon: <Monitor className="w-10 h-10" />,
      bgColor: "bg-gradient-to-r from-gray-600 to-gray-800",
      textColor: "text-white"
    },
    {
      title: "FLASH SALE!",
      subtitle: "WIRELESS",
      subtitle2: "HEADPHONES",
      discount: "UP TO 45% OFF!",
      buttonText: "SHOP NOW",
      icon: <Headphones className="w-10 h-10" />,
      bgColor: "bg-gradient-to-r from-yellow-400 to-orange-500",
      textColor: "text-white"
    },
    {
      title: "MEGA SALE!",
      subtitle: "PREMIUM",
      subtitle2: "SMARTPHONES",
      discount: "UP TO 70% OFF!",
      buttonText: "SHOP NOW",
      icon: <Smartphone className="w-10 h-10" />,
      bgColor: "bg-gradient-to-r from-green-500 to-teal-600",
      textColor: "text-white"
    }
  ];

  return (
    <div className="-mt-6">
      {/* Mobile: Horizontal Card Layout */}
      <div className="block md:hidden space-y-2">
        {tiles.map((tile, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden group hover:shadow-md transition-all duration-300 cursor-pointer"
          >
            <div className="flex items-stretch h-20">
              <div className="flex-1 p-4 flex flex-col justify-center bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-700">
                <div className="space-y-1">
                  <p className="text-sm font-bold text-gray-900 dark:text-white leading-tight">{tile.subtitle}</p>
                  <p className="text-sm font-bold text-gray-900 dark:text-white leading-tight">{tile.subtitle2}</p>
                  <p className="text-sm font-bold text-red-600 dark:text-red-400">{tile.discount}</p>
                  <button className="text-xs font-semibold text-yellow-600 hover:text-yellow-700 transition-colors inline-flex items-center">
                    {tile.buttonText} <span className="ml-1">→</span>
                  </button>
                </div>
              </div>
              
              <div className={`${tile.bgColor} w-20 h-20 flex items-center justify-center ${tile.textColor} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
                <div className="relative z-10 transform group-hover:scale-110 transition-transform duration-300">
                  {tile.icon}
                </div>
                {/* Decorative pattern */}
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-white/10 rounded-full"></div>
                <div className="absolute -bottom-1 -left-1 w-6 h-6 bg-white/5 rounded-full"></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop: Grid Layout */}
      <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-3 items-start">
        {tiles.map((tile, index) => (
          <div
            key={index}
            className={`${tile.bgColor} ${tile.textColor} rounded-lg p-3 relative overflow-hidden group hover:shadow-lg transition-all duration-300 cursor-pointer h-28`}
          >
            <div className="flex items-center justify-between h-full">
              <div className="flex-1">
                <h3 className="text-xs font-bold mb-1 leading-tight">{tile.title}</h3>
                <p className="text-sm font-bold leading-tight">{tile.subtitle}</p>
                <p className="text-sm font-bold mb-1 leading-tight">{tile.subtitle2}</p>
                <p className="text-xs font-semibold text-orange-200 mb-1">{tile.discount}</p>
                <button className="text-xs font-semibold underline hover:no-underline transition-all">
                  {tile.buttonText} →
                </button>
              </div>
              
              <div className="opacity-60 group-hover:opacity-80 transition-opacity ml-4">
                {tile.icon}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}