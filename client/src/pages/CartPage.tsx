import { useState } from "react";
import { useLocation } from "wouter";
import MainEcommerceLayout from "@/components/layout/MainEcommerceLayout";

const mockCart = [
  {
    id: "1",
    name: "Apple Watch Series 9",
    price: 399.99,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&h=500&fit=crop",
    type: "internal"
  },
  {
    id: "2",
    name: "Sony WH-1000XM4 Wireless Headphones",
    price: 149.99,
    quantity: 2,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop",
    type: "affiliate",
    externalUrl: "https://example.com"
  }
];

function CartContent() {
  const [cart, setCart] = useState(mockCart);
  const [, navigate] = useLocation();

  const updateQuantity = (id: string, delta: number) => {
    setCart(cart.map(item =>
      item.id === id
        ? { ...item, quantity: Math.max(1, item.quantity + delta) }
        : item
    ));
  };

  const removeItem = (id: string) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const hasMixedTypes = new Set(cart.map(item => item.type)).size > 1;
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 50 ? 0 : 9.99;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="max-w-5xl mx-auto p-4 text-center py-16">
        <h2 className="text-2xl font-bold mb-4">Your Cart is Empty</h2>
        <p className="text-gray-600 mb-8">Add some products to get started!</p>
        <button 
          onClick={() => navigate("/")}
          className="bg-yellow-500 hover:bg-yellow-600 text-white py-2 px-6 rounded"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Shopping Cart ({cart.length} items)</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {cart.map(item => (
            <div key={item.id} className="flex items-center border-b py-4 gap-4">
              <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
              <div className="flex-1">
                <h4 className="font-semibold">{item.name}</h4>
                <p className="text-gray-600 dark:text-gray-400">${item.price.toFixed(2)}</p>
                <p className="text-xs text-gray-500 mt-1">{item.type === "affiliate" ? "Affiliate Product" : "In-House Product"}</p>
                
                {item.type === "affiliate" && item.externalUrl ? (
                  <a 
                    href={item.externalUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 underline text-sm mt-2 inline-block"
                  >
                    Buy on Partner Site
                  </a>
                ) : (
                  <div className="flex items-center mt-2 gap-2">
                    <button 
                      onClick={() => updateQuantity(item.id, -1)} 
                      className="px-3 py-1 border rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      -
                    </button>
                    <span className="px-4 py-1 border rounded bg-gray-50 dark:bg-gray-800">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, 1)} 
                      className="px-3 py-1 border rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      +
                    </button>
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="ml-4 text-red-500 hover:text-red-700 text-sm"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>
              <div className="font-semibold">${(item.price * item.quantity).toFixed(2)}</div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="p-6 border rounded bg-gray-50 dark:bg-gray-800 sticky top-4">
            <h3 className="text-xl font-semibold mb-4">Order Summary</h3>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping:</span>
                <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
              </div>
              {subtotal < 50 && (
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Add ${(50 - subtotal).toFixed(2)} more for free shipping!
                </p>
              )}
              <div className="border-t pt-2">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {hasMixedTypes && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                <p className="text-yellow-800 text-sm">
                  ⚠️ Please purchase affiliate and internal products separately.
                </p>
              </div>
            )}

            <button 
              onClick={() => navigate("/checkout")}
              disabled={hasMixedTypes}
              className={`w-full py-3 rounded font-semibold ${
                hasMixedTypes
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-yellow-500 hover:bg-yellow-600 text-white"
              }`}
            >
              Proceed to Checkout
            </button>
            <button 
              onClick={() => navigate("/")}
              className="block w-full text-center mt-4 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CartPage() {
  return (
    <MainEcommerceLayout>
      <CartContent />
    </MainEcommerceLayout>
  );
}