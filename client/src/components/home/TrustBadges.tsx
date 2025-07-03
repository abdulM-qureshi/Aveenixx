import { Shield, Lock, Zap, Truck, Gift, HelpCircle } from "lucide-react";

export default function TrustBadges() {
  const badges = [
    {
      icon: <Shield className="w-8 h-8 text-yellow-500" />,
      title: "Secure Payment",
      subtitle: "SSL Protected"
    },
    {
      icon: <Lock className="w-8 h-8 text-yellow-500" />,
      title: "SSL Encrypted",
      subtitle: "Data Protected"
    },
    {
      icon: <Zap className="w-8 h-8 text-yellow-500" />,
      title: "Fast Shipping",
      subtitle: "1-2 Days"
    },
    {
      icon: <Truck className="w-8 h-8 text-yellow-500" />,
      title: "Free Delivery",
      subtitle: "from $50"
    },
    {
      icon: <Gift className="w-8 h-8 text-yellow-500" />,
      title: "Earn Rewards",
      subtitle: "Points & Cashback"
    },
    {
      icon: <HelpCircle className="w-8 h-8 text-yellow-500" />,
      title: "Help Centre",
      subtitle: "24/7 Support"
    }
  ];

  return (
    <div className="bg-gray-50 dark:bg-gray-800 py-6 mb-6 rounded-lg">
      <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
        {badges.map((badge, index) => (
          <div key={index} className="flex items-center space-x-3 text-center">
            <div className="flex-shrink-0">
              {badge.icon}
            </div>
            <div className="text-left">
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                {badge.title}
              </h4>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {badge.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}