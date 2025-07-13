import React from 'react';

const sampleProducts = [
  { id: 1, name: "Smartphone", price: "$499", stock: 12 },
  { id: 2, name: "Wireless Headphones", price: "$199", stock: 30 },
  { id: 3, name: "Gaming Mouse", price: "$59", stock: 20 },
];

export default function VendorProductList() {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">My Products</h2>
      <table className="min-w-full bg-white shadow rounded-lg overflow-hidden">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-3">Product</th>
            <th className="p-3">Price</th>
            <th className="p-3">Stock</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {sampleProducts.map((product) => (
            <tr key={product.id} className="border-t">
              <td className="p-3">{product.name}</td>
              <td className="p-3">{product.price}</td>
              <td className="p-3">{product.stock}</td>
              <td className="p-3">
                <button className="text-blue-600 hover:underline">Edit</button>
                <button className="ml-4 text-red-600 hover:underline">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}