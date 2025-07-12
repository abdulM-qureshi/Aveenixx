import { useEffect, useState } from "react";
import { useParams } from "wouter";

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
};

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((res) => res.json())
      .then(setProduct)
      .catch(() => setProduct(null));
  }, [id]);

  if (!product) {
    return (
      <div className="p-4 max-w-5xl mx-auto">
        <p>Loading product...</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-4 grid grid-cols-1 md:grid-cols-2 gap-6">
      <img src={product.image || '/placeholder.jpg'} alt={product.name} className="w-full rounded bg-gray-100" />
      <div>
        <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
        <p className="text-lg text-gray-600 mb-4">${Number(product.price || 0).toFixed(2)}</p>
        <p className="mb-6">{product.description || "No description available."}</p>
        <button className="px-6 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded">
          Add to Cart
        </button>
      </div>
    </div>
  );
}