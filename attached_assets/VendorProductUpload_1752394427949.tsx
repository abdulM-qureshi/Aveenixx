
import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function VendorProductUpload() {
  const [product, setProduct] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    image: ''
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    console.log('Submitting Product:', product);
    // Simulate API call or integration with backend
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Upload New Product</h1>
      <Input name="name" placeholder="Product Name" onChange={handleChange} className="mb-2" />
      <Input name="description" placeholder="Product Description" onChange={handleChange} className="mb-2" />
      <Input name="price" placeholder="Product Price" onChange={handleChange} className="mb-2" />
      <Input name="category" placeholder="Category" onChange={handleChange} className="mb-2" />
      <Input name="image" placeholder="Image URL" onChange={handleChange} className="mb-2" />
      <Button onClick={handleSubmit}>Submit</Button>
    </div>
  );
}
