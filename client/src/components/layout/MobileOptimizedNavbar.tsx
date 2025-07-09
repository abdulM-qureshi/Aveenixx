import { useState } from "react";
import { ShoppingCart, Bell, User } from "lucide-react";
import MobileMenu from "./MobileMenu";
import CartDropdown from "../cart/CartDropdown";
import LoginModal from "../auth/LoginModal";
import { useAuth } from "../providers/AuthProvider";

export default function MobileOptimizedNavbar() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [notificationCount] = useState(3);
  const [cartTotal] = useState("1,299.99");
  const { user, isLoggedIn } = useAuth();



  return (
    <>
      <div className="sticky top-0 z-50 bg-gray-100 dark:bg-gray-800 px-4 py-4 shadow-md">
        <div className="mx-auto flex justify-between items-center max-w-full">
          <div className="flex items-center">
            <MobileMenu />
            <div className="flex items-center ml-2">
              <span className="bg-red-500 text-white px-3 py-2 rounded mr-3 text-xl font-bold">A</span>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-gray-900 dark:text-white leading-tight">AVEENIX</span>
                <div className="flex items-center space-x-2 -mt-1 self-end">
                  <span className="text-xs text-gray-500 dark:text-gray-400">Express</span>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile-optimized right side with cart value */}
          <div className="flex items-center space-x-1.5">
            {/* Notification icon */}
            <div className="relative">
              <Bell className="w-5 h-5 text-gray-600 dark:text-gray-300 cursor-pointer hover:text-primary-color transition-colors" />
              {notificationCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-medium">
                  {notificationCount}
                </span>
              )}
            </div>

            {/* User icon */}
            <div className="flex items-center cursor-pointer" onClick={() => setIsLoginOpen(true)}>
              <User className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </div>

            {/* Cart Icon with value display */}
            <div className="relative flex items-center">
              <ShoppingCart 
                className="w-5 h-5 text-gray-600 dark:text-gray-300 cursor-pointer hover:text-primary-color transition-colors"
                onClick={() => setIsCartOpen(true)}
              />
              <span className="ml-1 text-xs font-semibold text-gray-900 dark:text-white">${cartTotal}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile-optimized Cart Dropdown */}
      <CartDropdown 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
      />
      
      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
      />
    </>
  );
}