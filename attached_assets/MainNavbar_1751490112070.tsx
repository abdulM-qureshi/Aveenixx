export default function MainNavbar() {
  return (
    <div className="bg-yellow-400 px-4 py-3 flex justify-between items-center">
      <div className="text-xl font-bold">🅰 AVEENIX</div>
      <div className="flex flex-grow mx-4">
        <input type="text" placeholder="Search products" className="w-full px-4 py-2 rounded-l" />
        <button className="bg-white px-4 py-2 rounded-r">All Categories</button>
      </div>
      <div className="flex space-x-4">
        <a href="#">Compare</a>
        <a href="#">Wishlist</a>
        <a href="#">Login</a>
        <div>🛒 $0.00</div>
      </div>
    </div>
  );
}
