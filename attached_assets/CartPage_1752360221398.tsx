import { useState } from "react";

const mockCart = [
  {
    id: "1",
    name: "Apple Watch Series 9",
    price: 399.99,
    quantity: 1,
    image: "/watch.jpg",
    type: "internal"
  },
  {
    id: "2",
    name: "Sony WH-1000XM4 Wireless Headphones",
    price: 149.99,
    quantity: 2,
    image: "/headphones.jpg",
    type: "affiliate",
    externalUrl: "https://example.com"
  }
];

export default function CartPage() {
  const [cart] = useState(mockCart);

  const hasMixedTypes = new Set(cart.map(item => item.type)).size > 1;
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="max-w-5xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Shopping Cart ({cart.length} items)</h2>
      {cart.map(item => (
        <div key={item.id} className="flex items-center border-b py-4 gap-4">
          <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
          <div className="flex-1">
            <h4 className="font-semibold">{item.name}</h4>
            <p>${item.price.toFixed(2)}</p>
            <p className="text-xs text-gray-500 mt-1">{item.type === "affiliate" ? "Affiliate Product" : "In-House Product"}</p>
            {item.type === "affiliate" && item.externalUrl ? (
              <a href={item.externalUrl} target="_blank" className="text-blue-600 underline text-sm">Buy on Partner Site</a>
            ) : (
              <div className="flex items-center mt-2">
                <button className="px-2 border">-</button>
                <span className="px-4">{item.quantity}</span>
                <button className="px-2 border">+</button>
              </div>
            )}
          </div>
          <div className="font-semibold">${(item.price * item.quantity).toFixed(2)}</div>
        </div>
      ))}
      <div className="mt-6 p-4 border rounded bg-gray-50 max-w-md ml-auto">
        <h3 className="text-xl font-semibold mb-2">Order Summary</h3>
        <p>Subtotal: ${subtotal.toFixed(2)}</p>
        <p>Shipping: FREE</p>
        <p className="font-bold mt-2">Total: ${subtotal.toFixed(2)}</p>
        {hasMixedTypes ? (
          <p className="text-red-600 text-sm mt-4">⚠ Please purchase affiliate and internal products separately.</p>
        ) : (
          <button className="mt-4 w-full bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded">
            Proceed to Checkout
          </button>
        )}
      </div>
    </div>
  );
}