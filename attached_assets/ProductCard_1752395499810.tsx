import React from "react";

export function ProductCard({ product }) {
  return (
    <div className="border rounded-lg shadow p-4 bg-white">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-40 object-cover mb-4 rounded"
      />
      <h2 className="text-lg font-semibold">{product.name}</h2>
      <p className="text-gray-600">${product.price.toFixed(2)}</p>
      <p className="text-sm text-gray-500">{product.category}</p>
      <div className="mt-2 flex justify-end">
        <button className="text-sm text-blue-600 hover:underline">Edit</button>
      </div>
    </div>
  );
}
