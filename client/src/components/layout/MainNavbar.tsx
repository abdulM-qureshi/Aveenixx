import { useState } from "react";

export default function MainNavbar() {
  const [cartTotal] = useState("0.00");

  return (
    <div className="bg-gray-100 dark:bg-gray-800 px-4 py-3 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
          <span className="bg-red-500 text-white px-2 py-1 rounded mr-2">A</span>
          AVEENIX
        </div>
        <div className="flex flex-grow mx-4 max-w-2xl">
          <div className="flex w-full bg-white rounded-full shadow-sm border border-gray-200 overflow-hidden">
            <input 
              type="text" 
              placeholder="Search for Products" 
              className="flex-grow px-4 py-3 border-none outline-none text-gray-900 bg-transparent" 
            />
            <select className="bg-transparent px-4 py-3 border-l border-gray-200 text-gray-700 outline-none cursor-pointer">
              <option>All Categories</option>
              <option>Electronics</option>
              <option>Fashion</option>
              <option>Home & Garden</option>
              <option>Gaming</option>
              <option>Cameras</option>
            </select>
            <button className="bg-yellow-400 px-6 py-3 hover:bg-yellow-500 transition-colors flex items-center justify-center">
              <i className="fas fa-search text-gray-900"></i>
            </button>
          </div>
        </div>
        <div className="flex space-x-6 items-center text-gray-900 dark:text-white">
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
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5L9 21h6l4.5-3M9 19.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM20.5 19.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
            </svg>
            <span>${cartTotal}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
