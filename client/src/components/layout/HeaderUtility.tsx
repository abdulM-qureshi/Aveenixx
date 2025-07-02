export default function HeaderUtility() {
  return (
    <div className="bg-gray-100 dark:bg-gray-800 text-sm py-3 px-4 border-b dark:border-gray-700">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex space-x-4 text-gray-600 dark:text-gray-300">
          <span className="flex items-center">
            <i className="fas fa-flag-usa mr-1"></i> US | English | $ USD
          </span>
        </div>
        <div className="hidden md:flex items-center text-gray-600 dark:text-gray-300">
          <i className="fas fa-calendar mr-1"></i> Tuesday, July 1, 2025 | 22°C Sydney
        </div>
        <div className="flex space-x-4 text-gray-600 dark:text-gray-300">
          <a href="#" className="hover:text-orange-500 transition-colors">Sellers</a>
          <a href="#" className="hover:text-orange-500 transition-colors">Store Locator</a>
          <a href="#" className="hover:text-orange-500 transition-colors">Track Order</a>
          <a href="#" className="hover:text-orange-500 transition-colors">Shop</a>
          <a href="#" className="hover:text-orange-500 transition-colors">My Account</a>
        </div>
      </div>
    </div>
  );
}
