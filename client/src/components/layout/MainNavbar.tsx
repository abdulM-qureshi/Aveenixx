import { useState } from "react";

export default function MainNavbar() {
  const [cartTotal] = useState("0.00");

  return (
    <div className="bg-gray-100 dark:bg-gray-800 px-4 py-3 shadow-md">
      <div className="mx-auto flex justify-between items-center" style={{ maxWidth: '1500px' }}>
        <div className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
          <span className="bg-red-500 text-white px-2 py-1 rounded mr-2">A</span>
          AVEENIX
        </div>
        <div className="flex flex-grow mx-4 max-w-2xl">
          <div className="flex w-full bg-white rounded-full shadow-sm border-2 border-gray-300 overflow-hidden">
            <input 
              type="text" 
              placeholder="Search for Products" 
              className="flex-grow px-5 py-2.5 border-none outline-none text-gray-900 bg-transparent text-sm" 
            />
            <select className="bg-transparent px-4 py-2.5 border-l border-gray-300 text-gray-700 outline-none cursor-pointer text-sm">
              <option>All Categories</option>
              <option>Electronics</option>
              <option>Fashion</option>
              <option>Home & Garden</option>
              <option>Gaming</option>
              <option>Cameras</option>
            </select>
            <button className="bg-yellow-400 px-5 py-2.5 hover:bg-yellow-500 transition-colors flex items-center justify-center">
              <i className="fas fa-search text-gray-900 text-sm"></i>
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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119.993zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
            </svg>
            <span>${cartTotal}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
