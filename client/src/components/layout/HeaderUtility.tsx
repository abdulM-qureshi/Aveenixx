import { Store, MapPin, Package, ShoppingBag, User, Map, Globe2, DollarSign } from "lucide-react";

export default function HeaderUtility() {
  return (
    <div className="bg-gray-100 dark:bg-gray-800 text-xs py-2.5 px-4 border-b dark:border-gray-700">
      <div className="mx-auto flex justify-between items-center" style={{ maxWidth: '1500px' }}>
        <div className="flex space-x-4 text-gray-600 dark:text-gray-300">
          <span className="flex items-center space-x-2">
            <Map className="w-3 h-3" />
            <span>US</span>
            <span>|</span>
            <Globe2 className="w-3 h-3" />
            <span>English</span>
            <span>|</span>
            <DollarSign className="w-3 h-3" />
            <span>USD</span>
          </span>
        </div>
        <div className="hidden md:flex items-center text-gray-600 dark:text-gray-300">
          Tuesday, July 1, 2025 | 22°C Sydney
        </div>
        <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-300 text-xs font-medium">
          <a href="#" className="flex items-center hover:text-orange-500 transition-colors px-2">
            <Store className="w-3 h-3 mr-1" />
            Sellers
          </a>
          <span className="text-gray-400">|</span>
          <a href="#" className="flex items-center hover:text-orange-500 transition-colors px-2">
            <MapPin className="w-3 h-3 mr-1" />
            Store Locator
          </a>
          <span className="text-gray-400">|</span>
          <a href="#" className="flex items-center hover:text-orange-500 transition-colors px-2">
            <Package className="w-3 h-3 mr-1" />
            Track Order
          </a>
          <span className="text-gray-400">|</span>
          <a href="#" className="flex items-center hover:text-orange-500 transition-colors px-2">
            <ShoppingBag className="w-3 h-3 mr-1" />
            Shop
          </a>
          <span className="text-gray-400">|</span>
          <a href="#" className="flex items-center hover:text-orange-500 transition-colors px-2">
            <User className="w-3 h-3 mr-1" />
            My Account
          </a>
        </div>
      </div>
    </div>
  );
}
