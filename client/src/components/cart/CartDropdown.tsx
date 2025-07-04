import { useState } from 'react';
import { X, Trash2 } from 'lucide-react';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface CartDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDropdown({ isOpen, onClose }: CartDropdownProps) {
  // Mock cart items - in a real app, this would come from state management
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: '1',
      name: 'Wireless Bluetooth Headphones',
      price: 79.99,
      quantity: 1,
      image: '/api/placeholder/60/60'
    },
    {
      id: '2',
      name: 'Smart Watch',
      price: 199.99,
      quantity: 1,
      image: '/api/placeholder/60/60'
    }
  ]);

  const removeItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={onClose}
      />
      
      {/* Cart Dropdown */}
      <div className="fixed top-0 right-0 h-full w-full sm:w-80 max-w-sm bg-white dark:bg-gray-800 shadow-2xl z-50 transform transition-transform duration-300">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Shopping Cart</h2>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 p-3 sm:p-4 space-y-3 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 200px)' }}>
          {cartItems.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 dark:text-gray-400">Your cart is empty</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex items-center space-x-3 p-2 sm:p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-10 h-10 sm:w-12 sm:h-12 object-cover rounded bg-gray-200 dark:bg-gray-600 flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-gray-900 dark:text-white truncate">
                    {item.name}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Qty: {item.quantity}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row items-end sm:items-center space-y-1 sm:space-y-0 sm:space-x-2">
                  <span className="text-sm font-semibold text-[var(--hover-color)]">
                    ${item.price.toFixed(2)}
                  </span>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-1 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t dark:border-gray-700 p-3 sm:p-4 space-y-3 sm:space-y-4">
            {/* Total */}
            <div className="flex justify-between items-center">
              <span className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Total:</span>
              <span className="text-lg sm:text-xl font-bold text-[var(--hover-color)]">
                ${total.toFixed(2)}
              </span>
            </div>

            {/* Buttons */}
            <div className="space-y-2">
              <button 
                className="w-full py-2.5 sm:py-3 rounded-lg font-medium transition-colors text-sm sm:text-base"
                style={{ 
                  backgroundColor: 'var(--hover-color)', 
                  color: 'white' 
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.opacity = '0.9';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.opacity = '1';
                }}
              >
                Checkout
              </button>
              <button 
                onClick={onClose}
                className="w-full py-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                View Full Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}