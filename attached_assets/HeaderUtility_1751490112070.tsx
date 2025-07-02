export default function HeaderUtility() {
  return (
    <div className="bg-gray-100 dark:bg-gray-800 text-sm py-2 px-4 flex justify-between">
      <div className="flex space-x-4">
        <span>🇺🇸 US | English | $ USD</span>
        <span>Tuesday, July 1, 2025 | 22°C Sydney</span>
      </div>
      <div className="flex space-x-4">
        <a href="#">Sellers</a>
        <a href="#">Store Locator</a>
        <a href="#">Track Order</a>
        <a href="#">Shop</a>
        <a href="#">My Account</a>
      </div>
    </div>
  );
}
