import { Monitor, Headphones, Tablet, Smartphone } from "lucide-react";

export default function PromotionalBanners() {
  const banners = [
    {
      title: "SUPER DEALS!",
      subtitle: "PREMIUM TABLETS",
      discount: "UP TO 60% OFF!",
      cta: "SHOP NOW →",
      bgColor: "bg-gradient-to-r from-purple-500 to-purple-600",
      icon: Tablet
    },
    {
      title: "HOT SALE!",
      subtitle: "4K GAMING MONITORS",
      discount: "UP TO 55% OFF!",
      cta: "SHOP NOW →",
      bgColor: "bg-gradient-to-r from-gray-700 to-gray-800",
      icon: Monitor
    },
    {
      title: "FLASH SALE!",
      subtitle: "WIRELESS HEADPHONES",
      discount: "UP TO 75% OFF!",
      cta: "SHOP NOW →",
      bgColor: "bg-gradient-to-r from-orange-500 to-orange-600",
      icon: Headphones
    },
    {
      title: "MEGA SALE!",
      subtitle: "PREMIUM SMARTPHONES",
      discount: "UP TO 70% OFF!",
      cta: "SHOP NOW →",
      bgColor: "bg-gradient-to-r from-green-500 to-green-600",
      icon: Smartphone
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {banners.map((banner, index) => {
        const IconComponent = banner.icon;
        return (
          <div
            key={index}
            className={`${banner.bgColor} rounded-lg p-4 text-white cursor-pointer hover:scale-105 transition-transform duration-300`}
          >
            <div className="flex items-center justify-between mb-2">
              <div>
                <h3 className="font-bold text-sm">{banner.title}</h3>
                <p className="text-xs opacity-90">{banner.subtitle}</p>
              </div>
              <IconComponent className="w-8 h-8 opacity-80" />
            </div>
            <p className="text-xs font-medium mb-2">{banner.discount}</p>
            <button className="text-xs font-bold underline hover:no-underline">
              {banner.cta}
            </button>
          </div>
        );
      })}
    </div>
  );
}