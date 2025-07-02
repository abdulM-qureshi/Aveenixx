import { useState } from "react";

export default function MainNavbar() {
  const [cartTotal] = useState("0.00");

  return (
    <div className="bg-yellow-400 px-4 py-3 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold text-gray-900 flex items-center">
          <span className="bg-red-500 text-white px-2 py-1 rounded mr-2">A</span>
          AVEENIX
        </div>
        <div className="flex flex-grow mx-4 max-w-2xl">
          <input 
            type="text" 
            placeholder="Search for Products" 
            className="w-full px-4 py-2 rounded-l border-none outline-none text-gray-900" 
          />
          <select className="bg-white px-4 py-2 border-l border-gray-300 text-gray-700 outline-none">
            <option>All Categories</option>
            <option>Electronics</option>
            <option>Fashion</option>
            <option>Home & Garden</option>
          </select>
          <button className="bg-white px-4 py-2 rounded-r hover:bg-gray-50 transition-colors">
            <i className="fas fa-search text-gray-700"></i>
          </button>
        </div>
        <div className="flex space-x-6 items-center text-gray-900">
          <a href="#" className="hover:text-orange-500 transition-colors flex items-center">
            <i className="fas fa-balance-scale mr-1"></i>
            <span className="hidden lg:block">Compare</span>
          </a>
          <a href="#" className="hover:text-orange-500 transition-colors flex items-center">
            <i className="fas fa-heart mr-1"></i>
            <span className="hidden lg:block">Wishlist</span>
          </a>
          <a href="#" className="hover:text-orange-500 transition-colors flex items-center">
            <i className="fas fa-user mr-1"></i>
            <span className="hidden lg:block">Login</span>
          </a>
          <div className="flex items-center bg-gray-900 text-white px-3 py-2 rounded hover:bg-gray-800 transition-colors cursor-pointer">
            <i className="fas fa-shopping-cart mr-2"></i>
            <span>${cartTotal}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
