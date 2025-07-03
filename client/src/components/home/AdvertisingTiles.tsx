import { ShoppingBag, Monitor, Headphones, Tablet } from "lucide-react";

export default function AdvertisingTiles() {
  const tiles = [
    {
      title: "SUPER DEALS!",
      subtitle: "PREMIUM",
      subtitle2: "TABLETS",
      discount: "UP TO 60% OFF!",
      buttonText: "SHOP NOW",
      icon: <Tablet className="w-16 h-16" />,
      bgColor: "bg-gradient-to-r from-blue-400 to-purple-600",
      textColor: "text-white"
    },
    {
      title: "HOT SALE!",
      subtitle: "4K GAMING",
      subtitle2: "MONITORS",
      discount: "UP TO 55% OFF!",
      buttonText: "SHOP NOW",
      icon: <Monitor className="w-16 h-16" />,
      bgColor: "bg-gradient-to-r from-gray-600 to-gray-800",
      textColor: "text-white"
    },
    {
      title: "FLASH SALE!",
      subtitle: "WIRELESS",
      subtitle2: "HEADPHONES",
      discount: "UP TO 45% OFF!",
      buttonText: "SHOP NOW",
      icon: <Headphones className="w-16 h-16" />,
      bgColor: "bg-gradient-to-r from-yellow-400 to-orange-500",
      textColor: "text-white"
    },
    {
      title: "MEGA SALE!",
      subtitle: "SMART",
      subtitle2: "ACCESSORIES",
      discount: "UP TO 70% OFF!",
      buttonText: "SHOP NOW",
      icon: <ShoppingBag className="w-16 h-16" />,
      bgColor: "bg-gradient-to-r from-green-400 to-teal-600",
      textColor: "text-white"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {tiles.map((tile, index) => (
          <div
            key={index}
            className={`${tile.bgColor} ${tile.textColor} rounded-lg p-6 relative overflow-hidden group hover:shadow-lg transition-all duration-300 cursor-pointer`}
          >
            <div className="flex flex-col h-full">
              <div className="flex-1">
                <h3 className="text-sm font-bold mb-1">{tile.title}</h3>
                <p className="text-lg font-bold">{tile.subtitle}</p>
                <p className="text-lg font-bold mb-2">{tile.subtitle2}</p>
                <p className="text-sm font-semibold text-orange-200 mb-3">{tile.discount}</p>
              </div>
              
              <div className="flex items-center justify-between">
                <button className="text-xs font-semibold underline hover:no-underline transition-all">
                  {tile.buttonText} →
                </button>
                <div className="opacity-60 group-hover:opacity-80 transition-opacity">
                  {tile.icon}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}