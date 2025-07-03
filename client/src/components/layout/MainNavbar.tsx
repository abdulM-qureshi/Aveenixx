import { useState } from "react";
import { ShoppingCart, Scale } from "lucide-react";
import MobileMenu from "./MobileMenu";

export default function MainNavbar() {
  const [cartTotal] = useState("0.00");

  return (
    <div className="bg-gray-100 dark:bg-gray-800 px-4 py-4 shadow-md">
      <div className="mx-auto flex justify-between items-center" style={{ maxWidth: '1500px' }}>
        <div className="flex items-center">
          <MobileMenu />
          <div className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white flex items-center ml-2 lg:ml-0">
            <span className="bg-red-500 text-white px-2 py-1 rounded mr-2">A</span>
            AVEENIX
          </div>
        </div>
        <div className="flex flex-grow mx-2 md:mx-4 max-w-2xl">
          <div className="flex w-full bg-white rounded-full shadow-sm border-2 border-gray-300 overflow-hidden">
            <input 
              type="text" 
              placeholder="Search for Products" 
              className="flex-grow px-3 md:px-5 py-2 md:py-2.5 border-none outline-none text-gray-900 bg-transparent text-sm" 
            />
            <select className="hidden md:block bg-transparent px-4 py-2.5 border-l border-gray-300 text-gray-700 outline-none cursor-pointer text-sm">
              <option>All Categories</option>
              <option>Electronics</option>
              <option>Fashion</option>
              <option>Home & Garden</option>
              <option>Gaming</option>
              <option>Cameras</option>
            </select>
            <button className="bg-yellow-400 px-3 md:px-5 py-2 md:py-2.5 hover:bg-yellow-500 transition-colors flex items-center justify-center">
              <i className="fas fa-search text-gray-900 text-sm"></i>
            </button>
          </div>
        </div>
        <div className="flex space-x-3 md:space-x-5 items-center text-gray-900 dark:text-white text-sm font-medium">
          <a href="#" className="hover:text-orange-500 transition-colors flex items-center font-normal">
            <Scale className="w-4 h-4 mr-1" />
            <span className="hidden md:block" style={{ fontWeight: 'normal' }}>Compare</span>
          </a>
          <a href="#" className="hover:text-orange-500 transition-colors flex items-center">
            <i className="far fa-heart mr-1"></i>
            <span className="hidden md:block">Wishlist</span>
          </a>
          <a href="#" className="hover:text-orange-500 transition-colors flex items-center">
            <i className="far fa-user mr-1"></i>
            <span className="hidden md:block">Login</span>
          </a>
          <a href="#" className="hover:text-orange-500 transition-colors flex items-center">
            <ShoppingCart className="w-4 h-4 mr-1" />
            <span className="hidden md:block">Shopping Cart</span>
            <span className="ml-1 text-xs md:text-sm">${cartTotal}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
