import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Edit } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow duration-300">
      <CardContent className="p-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-40 object-cover mb-4 rounded"
        />
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          {product.name}
        </h2>
        <p className="text-xl font-bold text-gray-900 dark:text-white mb-1">
          ${product.price.toFixed(2)}
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          {product.category}
        </p>
        <div className="flex justify-end">
          <Button
            variant="outline"
            size="sm"
            className="flex items-center gap-1"
          >
            <Edit className="w-4 h-4" />
            Edit
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}