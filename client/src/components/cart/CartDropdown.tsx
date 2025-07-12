import React, { useState, useEffect } from 'react';
import { X, Trash2, Plus, Minus, ShoppingCart, Heart, Eye, Tag, Calculator, CreditCard, Smartphone } from 'lucide-react';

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
  const [isAnimating, setIsAnimating] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [shippingCost, setShippingCost] = useState(0);
  const [selectedShipping, setSelectedShipping] = useState('standard');
  const [recentlyViewed] = useState([
    { id: 'rv1', name: 'Apple AirPods Max', price: 549.99, image: '/api/placeholder/60/60' },
    { id: 'rv2', name: 'Samsung 4K Monitor', price: 299.99, image: '/api/placeholder/60/60' },
    { id: 'rv3', name: 'Mechanical Keyboard', price: 129.99, image: '/api/placeholder/60/60' }
  ]);
  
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
      name: 'Smart Watch Series 7',
      price: 199.99,
      quantity: 2,
      image: '/api/placeholder/60/60'
    },
    {
      id: '3',
      name: 'Gaming Mouse Pro',
      price: 89.99,
      quantity: 1,
      image: '/api/placeholder/60/60'
    },
    {
      id: '4',
      name: 'iPhone 15 Pro Max',
      price: 1199.99,
      quantity: 1,
      image: '/api/placeholder/60/60'
    },
    {
      id: '5',
      name: 'MacBook Pro 16"',
      price: 2499.99,
      quantity: 1,
      image: '/api/placeholder/60/60'
    },
    {
      id: '6',
      name: 'AirPods Pro 2',
      price: 249.99,
      quantity: 3,
      image: '/api/placeholder/60/60'
    },
    {
      id: '7',
      name: 'iPad Air 5th Gen',
      price: 599.99,
      quantity: 2,
      image: '/api/placeholder/60/60'
    },
    {
      id: '8',
      name: 'Apple Watch Ultra',
      price: 799.99,
      quantity: 1,
      image: '/api/placeholder/60/60'
    },
    {
      id: '9',
      name: 'Sony WH-1000XM5',
      price: 399.99,
      quantity: 1,
      image: '/api/placeholder/60/60'
    },
    {
      id: '10',
      name: 'Samsung Galaxy S24',
      price: 899.99,
      quantity: 2,
      image: '/api/placeholder/60/60'
    },
    {
      id: '11',
      name: 'Dell XPS 13',
      price: 1299.99,
      quantity: 1,
      image: '/api/placeholder/60/60'
    },
    {
      id: '12',
      name: 'Nintendo Switch OLED',
      price: 349.99,
      quantity: 4,
      image: '/api/placeholder/60/60'
    }
  ]);

  // Add body scroll lock effects and animation timing
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('menu-open');
      setTimeout(() => setIsAnimating(true), 10);
    } else {
      setIsAnimating(false);
      document.body.classList.remove('menu-open');
    }
    
    return () => {
      document.body.classList.remove('menu-open');
    };
  }, [isOpen]);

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

  const moveToWishlist = (id: string) => {
    const item = cartItems.find(item => item.id === id);
    if (item) {
      // In a real app, this would save to wishlist
      console.log('Moving to wishlist:', item);
      removeItem(id);
    }
  };

  const applyPromoCode = () => {
    const validCodes = {
      'SAVE20': 20,
      'FIRST10': 10,
      'WELCOME15': 15
    };
    
    if (validCodes[promoCode as keyof typeof validCodes]) {
      setDiscount(validCodes[promoCode as keyof typeof validCodes]);
      setPromoApplied(true);
    }
  };

  const calculateShipping = (method: string) => {
    const shippingRates = {
      'standard': 0,
      'express': 9.99,
      'overnight': 19.99
    };
    setSelectedShipping(method);
    setShippingCost(shippingRates[method as keyof typeof shippingRates] || 0);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountAmount = (subtotal * discount) / 100;
  const total = subtotal - discountAmount + shippingCost;

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black bg-opacity-60 z-[110] transition-opacity duration-300 ${isAnimating ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
        style={{ touchAction: 'none' }}
      />
      
      {/* Cart Dropdown */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md sm:w-80 bg-white dark:bg-gray-800 shadow-2xl z-[120] transform transition-transform duration-300 ease-out flex flex-col ${isAnimating ? 'translate-x-0' : 'translate-x-full'}`}
        style={{ touchAction: 'pan-y' }}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b dark:border-gray-700 flex-shrink-0 bg-gray-100 dark:bg-gray-800">
          <div className="flex items-center">
            <span className="bg-red-500 text-white px-3 py-2 rounded mr-3 text-xl lg:text-2xl font-bold">A</span>
            <div className="flex flex-col">
              <span className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white leading-tight">AVEENIX</span>
              <span className="text-xs lg:text-sm text-gray-500 dark:text-gray-400 -mt-1 self-end">Cart</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="relative">
              <ShoppingCart className="w-6 h-6 text-gray-600 dark:text-gray-300 cursor-pointer hover:text-primary-color transition-colors" />
              {cartItems.length > 0 && (
                <span className="absolute -top-3 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                  {cartItems.reduce((sum, item) => sum + item.quantity, 0) > 99 ? '99+' : cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </div>
            <span className="text-sm font-semibold text-gray-900 dark:text-white">${total.toFixed(2)}</span>
            <button 
              onClick={onClose}
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Enhanced Free Shipping Banner */}
        {cartItems.length > 0 && total < 50 && (
          <div className="mx-3 mt-3 p-3 bg-gradient-to-r from-green-500 via-emerald-500 to-blue-500 rounded-lg text-white text-sm shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 cursor-pointer">
            <div className="flex items-center justify-between">
              <span className="font-medium">Add ${(50 - total).toFixed(2)} more for FREE shipping!</span>
              <div className="w-16 bg-white/20 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-white h-2 rounded-full transition-all duration-500 shadow-sm"
                  style={{ width: `${Math.min((total / 50) * 100, 100)}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 p-2 sm:p-4 space-y-3 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 280px)' }}>
          {cartItems.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 dark:text-gray-400">Your cart is empty</p>
            </div>
          ) : (
            cartItems.map((item, index) => (
              <div 
                key={item.id} 
                className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-600 hover:shadow-md group border border-transparent hover:border-gray-200 dark:hover:border-gray-600"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start space-x-3">
                  <div className="relative">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded-md bg-gray-200 dark:bg-gray-600 flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
                    />
                    {/* Subtle overlay on hover */}
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-5 rounded-md transition-all duration-300" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-1 line-clamp-2 group-hover:text-gray-700 dark:group-hover:text-gray-200 transition-colors">
                      {item.name}
                    </h3>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-semibold theme-color transition-all duration-300 group-hover:scale-105">
                        ${item.price.toFixed(2)}
                      </p>
                      <span className="text-xs text-gray-500 dark:text-gray-400 font-medium group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                    
                    {/* Enhanced Quantity Controls */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 rounded-full bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 transition-all duration-200 hover:scale-110 active:scale-95"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-3 h-3 transition-colors" />
                        </button>
                        <span className="text-sm font-medium min-w-[2rem] text-center bg-white dark:bg-gray-800 px-2 py-1 rounded border border-gray-200 dark:border-gray-600 group-hover:border-gray-300 dark:group-hover:border-gray-500 transition-all duration-300">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 rounded-full bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 transition-all duration-200 hover:scale-110 active:scale-95"
                        >
                          <Plus className="w-3 h-3 transition-colors" />
                        </button>
                      </div>
                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => moveToWishlist(item.id)}
                          className="p-1.5 text-pink-500 hover:bg-pink-50 dark:hover:bg-pink-900/20 rounded transition-all duration-200 hover:scale-110 active:scale-95 opacity-70 group-hover:opacity-100"
                          title="Save for later"
                        >
                          <Heart className="w-4 h-4 transition-transform duration-200 hover:scale-110" />
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-all duration-200 hover:scale-110 active:scale-95 opacity-70 group-hover:opacity-100"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4 transition-transform duration-200 hover:rotate-12" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Subtle divider line */}
                <div className="h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-600 to-transparent mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))
          )}
        </div>

        {/* Enhanced Footer with Multiple Features */}
        {cartItems.length > 0 && (
          <div className="border-t dark:border-gray-700 p-4 space-y-4 bg-gray-50 dark:bg-gray-800">
            
            {/* Recently Viewed Section */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                <Eye className="w-4 h-4 mr-1" />
                Recently Viewed
              </h3>
              <div className="flex space-x-2 overflow-x-auto">
                {recentlyViewed.map(item => (
                  <div key={item.id} className="flex-shrink-0 w-16 bg-white dark:bg-gray-700 rounded-lg p-2 hover:shadow-md transition-shadow cursor-pointer">
                    <img src={item.image} alt={item.name} className="w-full h-12 object-cover rounded mb-1" />
                    <p className="text-xs text-gray-600 dark:text-gray-400 truncate">${item.price}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Promo Code Section */}
            <div className="bg-white dark:bg-gray-700 rounded-lg p-3">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                <Tag className="w-4 h-4 mr-1" />
                Promo Code
              </h3>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Enter promo code"
                  className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
                />
                <button
                  onClick={applyPromoCode}
                  disabled={!promoCode || promoApplied}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                >
                  Apply
                </button>
              </div>
              {promoApplied && (
                <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                  Promo code applied! You save {discount}%
                </p>
              )}
            </div>

            {/* Shipping Calculator */}
            <div className="bg-white dark:bg-gray-700 rounded-lg p-3">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                <Calculator className="w-4 h-4 mr-1" />
                Shipping Options
              </h3>
              <div className="space-y-2">
                {['standard', 'express', 'overnight'].map(method => (
                  <label key={method} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="shipping"
                      value={method}
                      checked={selectedShipping === method}
                      onChange={() => calculateShipping(method)}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-sm text-gray-700 dark:text-gray-300 capitalize flex-1">
                      {method} shipping
                    </span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {method === 'standard' ? 'FREE' : method === 'express' ? '$9.99' : '$19.99'}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Express Payment Options */}
            <div className="bg-white dark:bg-gray-700 rounded-lg p-3">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                <Smartphone className="w-4 h-4 mr-1" />
                Express Checkout
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <button className="flex items-center justify-center space-x-2 px-3 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors">
                  <CreditCard className="w-4 h-4" />
                  <span className="text-sm font-medium">Apple Pay</span>
                </button>
                <button className="flex items-center justify-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <CreditCard className="w-4 h-4" />
                  <span className="text-sm font-medium">Google Pay</span>
                </button>
              </div>
            </div>

            {/* Updated Summary */}
            <div className="bg-white dark:bg-gray-700 rounded-lg p-3 space-y-2">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600 dark:text-gray-400">Subtotal ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items):</span>
                <span className="font-medium text-gray-900 dark:text-white">${subtotal.toFixed(2)}</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Discount ({discount}%):</span>
                  <span className="font-medium text-green-600 dark:text-green-400">-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600 dark:text-gray-400">Shipping:</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>
              <div className="border-t border-gray-200 dark:border-gray-600 pt-2">
                <div className="flex justify-between items-center">
                  <span className="text-base font-semibold text-gray-900 dark:text-white">Total:</span>
                  <span className="text-lg font-bold theme-color">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Enhanced Action Buttons */}
            <div className="space-y-3">
              <button 
                className="w-full py-3 text-white rounded-lg font-semibold transition-all text-sm hover-color-bg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0 active:shadow-lg"
                style={{ backgroundColor: 'var(--primary-color)' }}
              >
                Proceed to Checkout
              </button>
              <div className="flex space-x-2">
                <button 
                  onClick={onClose}
                  className="flex-1 py-2 text-xs text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all duration-200 border border-gray-300 dark:border-gray-600 rounded-lg hover:border-gray-400 dark:hover:border-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700 transform hover:scale-105 active:scale-95"
                >
                  View Cart
                </button>
                <button 
                  onClick={onClose}
                  className="flex-1 py-2 text-xs text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all duration-200 border border-gray-300 dark:border-gray-600 rounded-lg hover:border-gray-400 dark:hover:border-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700 transform hover:scale-105 active:scale-95"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Copyright Footer - Always visible at bottom */}
        <div className="flex-shrink-0 p-4 border-t dark:border-gray-700 bg-gray-50 dark:bg-gray-900 mt-auto">
          <div className="text-center text-xs text-gray-500 dark:text-gray-400">
            <p>© 2025 AVEENIX. All rights reserved.</p>
          </div>
        </div>
      </div>
    </>
  );
}