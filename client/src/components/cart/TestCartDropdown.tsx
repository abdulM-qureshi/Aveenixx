import { useState } from "react";
import { X, Plus, Minus } from "lucide-react";

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface TestCartDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TestCartDropdown({ isOpen, onClose }: TestCartDropdownProps) {
  // Reduced cart items for testing - no overflow issues
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: '1',
      name: 'Wireless Headphones',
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
    },
    {
      id: '3',
      name: 'Gaming Mouse',
      price: 89.99,
      quantity: 1,
      image: '/api/placeholder/60/60'
    }
  ]);

  const removeItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity === 0) {
      removeItem(id);
      return;
    }
    setCartItems(prev => 
      prev.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop with lower z-index */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-[30]"
        onClick={onClose}
      />
      
      {/* Cart Dropdown with lower z-index and mobile optimization */}
      <div className="fixed top-0 right-0 h-full w-80 bg-white dark:bg-gray-800 shadow-2xl z-[40] transform transition-transform duration-300 ease-out translate-x-0 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b dark:border-gray-700 flex-shrink-0 bg-gray-100 dark:bg-gray-800">
          <div className="flex items-center">
            <span className="bg-red-500 text-white px-3 py-2 rounded mr-3 text-xl font-bold">A</span>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-gray-900 dark:text-white leading-tight">AVEENIX</span>
              <div className="flex items-center space-x-2 -mt-1 self-end">
                <span className="text-xs text-gray-500 dark:text-gray-400">Cart</span>
                {cartItems.length > 0 && (
                  <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full min-w-[18px] flex items-center justify-center">
                    {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                )}
              </div>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 dark:text-gray-400">Your cart is empty</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div 
                  key={item.id} 
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-12 h-12 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium text-sm text-gray-900 dark:text-white">{item.name}</h4>
                    <p className="text-sm theme-color">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <button 
                    onClick={() => removeItem(item.id)}
                    className="p-1 hover:bg-red-100 dark:hover:bg-red-900 rounded text-red-500"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t dark:border-gray-700 p-4 bg-gray-50 dark:bg-gray-900">
            <div className="flex justify-between items-center mb-4">
              <span className="font-semibold text-gray-900 dark:text-white">Total:</span>
              <span className="font-bold text-xl theme-color">${total.toFixed(2)}</span>
            </div>
            <button className="w-full bg-primary-color text-white py-2 px-4 rounded-lg hover:opacity-90 transition-opacity">
              Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}