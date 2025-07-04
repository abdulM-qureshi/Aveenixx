import { Shield, Lock, Zap, Truck, Gift, HelpCircle } from "lucide-react";

export default function TrustBadges() {
  const badges = [
    {
      icon: <Shield className="w-8 h-8 text-[var(--hover-color)] hover:text-[var(--hover-color)] transition-colors" />,
      title: "Secure Payment",
      subtitle: "SSL Protected"
    },
    {
      icon: <Lock className="w-8 h-8 text-[var(--hover-color)] hover:text-[var(--hover-color)] transition-colors" />,
      title: "SSL Encrypted",
      subtitle: "Data Protected"
    },
    {
      icon: <Zap className="w-8 h-8 text-[var(--hover-color)] hover:text-[var(--hover-color)] transition-colors" />,
      title: "Fast Shipping",
      subtitle: "1-2 Days"
    },
    {
      icon: <Truck className="w-8 h-8 text-[var(--hover-color)] hover:text-[var(--hover-color)] transition-colors" />,
      title: "Free Delivery",
      subtitle: "from $50"
    },
    {
      icon: <Gift className="w-8 h-8 text-[var(--hover-color)] hover:text-[var(--hover-color)] transition-colors" />,
      title: "Earn Rewards",
      subtitle: "Points & Cashback"
    },
    {
      icon: <HelpCircle className="w-8 h-8 text-[var(--hover-color)] hover:text-[var(--hover-color)] transition-colors" />,
      title: "Help Centre",
      subtitle: "24/7 Support"
    }
  ];

  return (
    <div className="bg-gray-50 dark:bg-gray-800 py-4 rounded-lg">
      {/* Mobile: 2-Column Grid */}
      <div className="block md:hidden">
        <div className="grid grid-cols-2 gap-3 px-2">
          {badges.map((badge, index) => (
            <div key={index} className="flex items-center space-x-2 bg-white dark:bg-gray-700 p-3 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
              <div className="flex-shrink-0">
                {badge.icon}
              </div>
              <div className="text-left min-w-0">
                <h4 className="text-xs font-bold text-gray-900 dark:text-white leading-tight truncate">
                  {badge.title}
                </h4>
                <p className="text-xs text-gray-600 dark:text-gray-400 font-medium truncate">
                  {badge.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop: Flex Layout */}
      <div className="hidden md:flex justify-between items-center px-4 lg:px-8">
        {badges.map((badge, index) => (
          <div key={index} className="flex items-center space-x-2.5 text-center flex-1 justify-center hover:bg-gray-100 dark:hover:bg-gray-700 p-3 rounded-lg transition-colors cursor-pointer group">
            <div className="flex-shrink-0">
              {badge.icon}
            </div>
            <div className="text-left">
              <h4 className="text-xs font-semibold text-gray-900 dark:text-white leading-tight">
                {badge.title}
              </h4>
              <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                {badge.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}