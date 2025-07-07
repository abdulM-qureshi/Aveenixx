import { useState } from "react";
import { ShoppingCart, Scale, Search, Bell, User } from "lucide-react";
import MobileMenu from "./MobileMenu";
import CartDropdown from "../cart/CartDropdown";
import LoginModal from "../auth/LoginModal";
import { useAuth } from "../providers/AuthProvider";
import { useCart } from "../providers/CartProvider";

export default function MainNavbar() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [notificationCount] = useState(3); // Example notification count
  const { user, isLoggedIn } = useAuth();
  const { getCartTotal, getCartItemCount } = useCart();

  return (
    <>
      <div className="sticky top-0 z-50 bg-gray-100 dark:bg-gray-800 px-4 py-4 shadow-md">
        <div className="mx-auto flex justify-between items-center" style={{ maxWidth: '1500px' }}>
          <div className="flex items-center">
            <MobileMenu />
            <div className="flex items-center ml-2 lg:ml-0">
              <span className="bg-red-500 text-white px-3 py-2 rounded mr-3 text-xl lg:text-2xl font-bold">A</span>
              <div className="flex flex-col">
                <span className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white leading-tight">AVEENIX</span>
                <span className="text-xs lg:text-sm text-gray-500 dark:text-gray-400 -mt-1 self-end">Express</span>
              </div>
            </div>
          </div>
          <div className="hidden md:flex flex-grow mx-4 max-w-2xl">
            <div className="flex rounded-full p-1 w-full" style={{ backgroundColor: 'var(--primary-color)' }}>
              <input
                type="text"
                placeholder="Search for Products"
                className="flex-1 px-4 py-3 bg-white dark:bg-gray-700 rounded-full text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 text-sm focus:outline-none"
              />
              <button className="px-5 py-3 rounded-full transition-colors flex items-center justify-center hover:bg-white/20">
                <i className="fas fa-search text-white hover:text-white/80 text-sm transition-colors"></i>
              </button>
            </div>
          </div>
          <div className="flex space-x-3 md:space-x-5 items-center text-gray-900 dark:text-white text-sm font-medium">
            <a href="#" className="hidden md:flex transition-colors items-center hover-color-text">
              <Scale className="w-4 h-4 mr-1" />
              <span>Compare</span>
            </a>
            <a href="#" className="hidden md:flex transition-colors items-center hover-color-text">
              <i className="far fa-heart mr-1"></i>
              <span>Wishlist</span>
            </a>
            <button 
              onClick={() => console.log('Notifications clicked')}
              className="relative transition-colors flex items-center hover-color-text"
            >
              <Bell className="w-4 h-4 mr-1" />
              <span className="hidden md:block">Notifications</span>
              {/* Notification badge */}
              {notificationCount > 0 && (
                <span className="absolute -top-1 right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center font-medium">
                  {notificationCount}
                </span>
              )}
            </button>
            <button 
              onClick={() => isLoggedIn ? console.log('User menu clicked') : setIsLoginOpen(true)}
              className="transition-colors flex items-center hover-color-text"
            >
              {isLoggedIn ? (
                <>
                  {user?.avatar ? (
                    <img 
                      src={user.avatar} 
                      alt={user.name}
                      className="w-4 h-4 mr-1 rounded-full"
                    />
                  ) : (
                    <User className="w-4 h-4 mr-1" />
                  )}
                  <span className="hidden md:block">Hi, {user?.name}</span>
                </>
              ) : (
                <>
                  <User className="w-4 h-4 mr-1" />
                  <span className="hidden md:block">Login</span>
                </>
              )}
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="transition-colors flex items-center hover-color-text"
            >
              <div className="relative">
                <ShoppingCart className="w-4 h-4 mr-1" />
                {getCartItemCount() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center font-medium min-w-[16px]">
                    {getCartItemCount() > 99 ? '99+' : getCartItemCount()}
                  </span>
                )}
              </div>
              <span className="hidden md:block">Shopping Cart</span>
              <span className="ml-1 text-xs md:text-sm">${getCartTotal().toFixed(2)}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Cart Dropdown */}
      <CartDropdown 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
      />
      
      {/* Login Modal */}
      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
      />
    </>
  );
}
