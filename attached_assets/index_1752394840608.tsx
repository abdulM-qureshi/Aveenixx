
import React, { useState } from "react";

export default function VendorUploadPage() {
  const [form, setForm] = useState({
    name: "",
    sku: "",
    price: "",
    stock: "",
    category: "",
    image: "",
    description: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.category) {
      setMessage("Please fill out all required fields.");
      return;
    }
    setMessage("Product submitted successfully!");
    console.log("Product Data:", form);
  };

  return (
    <div className="p-4 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Upload New Product</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" placeholder="Product Name" onChange={handleChange} className="w-full p-2 border rounded" />
        <input name="sku" placeholder="SKU" onChange={handleChange} className="w-full p-2 border rounded" />
        <input name="price" type="number" placeholder="Price" onChange={handleChange} className="w-full p-2 border rounded" />
        <input name="stock" type="number" placeholder="Stock Quantity" onChange={handleChange} className="w-full p-2 border rounded" />
        <select name="category" onChange={handleChange} className="w-full p-2 border rounded">
          <option value="">Select Category</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Books">Books</option>
          <option value="Home">Home</option>
          <option value="Beauty">Beauty</option>
        </select>
        <input name="image" placeholder="Image URL" onChange={handleChange} className="w-full p-2 border rounded" />
        <textarea name="description" placeholder="Product Description" onChange={handleChange} className="w-full p-2 border rounded" />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Submit</button>
      </form>
      {message && <p className="mt-4 text-green-600">{message}</p>}
    </div>
  );
}
