import { bestSellerProducts, featuredProducts, hotProducts, flashSaleProducts } from "@/lib/products";

interface ProductSectionProps {
  isVisible: boolean;
}

export default function MobileMenuProductSection({ isVisible }: ProductSectionProps) {
  if (!isVisible) {
    return (
      <div className="border-t dark:border-gray-700 pt-4">
        <div className="text-center py-8">
          <button className="px-4 py-2 rounded-lg transition-colors hover-color-bg text-white font-medium">
            Load Product Sections
          </button>
          <p className="text-sm text-gray-500 mt-2">Browse our featured products and deals</p>
        </div>
      </div>
    );
  }

  return (
    <div className="border-t dark:border-gray-700 pt-4 space-y-4">
      {/* Browse Products Header */}
      <div className="text-center">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Browse Products</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">Discover amazing deals and new arrivals</p>
      </div>

      {/* Best Sellers */}
      <div>
        <div className="flex items-center mb-3">
          <h4 className="font-semibold text-gray-900 dark:text-white">Best Sellers</h4>
          <span className="ml-2 text-xs px-2 py-1 rounded-full text-white" style={{ backgroundColor: 'var(--primary-color)' }}>Popular</span>
        </div>
        <div className="space-y-3">
          {bestSellerProducts.map((product) => (
            <a key={product.id} href="#" className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-gray-200 dark:bg-gray-600 flex items-center justify-center">
                <span className="text-xs font-medium text-gray-500">IMG</span>
              </div>
              <div className="flex-1 min-w-0">
                <h5 className="text-sm font-medium text-gray-900 dark:text-white truncate">
                  {product.name}
                </h5>
                <p className="text-sm font-semibold" style={{ color: 'var(--primary-color)' }}>
                  ${product.price}
                </p>
              </div>
              <span className="text-xs font-medium" style={{ color: 'var(--primary-color)' }}>#1</span>
            </a>
          ))}
        </div>
      </div>

      {/* Flash Sale */}
      <div>
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-4 text-white mb-3">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-bold text-lg">⚡ Flash Sale</h4>
            <div className="bg-white/20 px-2 py-1 rounded text-xs font-mono">
              23:45:12
            </div>
          </div>
          <p className="text-sm opacity-90">Limited time offers - Don't miss out!</p>
        </div>
        <div className="space-y-3">
          {flashSaleProducts.map((product) => (
            <a key={product.id} href="#" className="flex items-center space-x-3 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors border border-purple-200 dark:border-purple-800">
              <div className="w-12 h-12 rounded-lg bg-gray-200 dark:bg-gray-600 flex items-center justify-center">
                <span className="text-xs font-medium text-gray-500">IMG</span>
              </div>
              <div className="flex-1 min-w-0">
                <h5 className="text-sm font-medium text-gray-900 dark:text-white truncate">
                  {product.name}
                </h5>
                <div className="flex items-center space-x-2">
                  <p className="text-sm text-purple-600 dark:text-purple-400 font-semibold">
                    ${product.price}
                  </p>
                  <span className="text-xs text-gray-500 line-through">
                    ${product.originalPrice}
                  </span>
                </div>
              </div>
              <span className="text-xs bg-purple-600 text-white px-2 py-1 rounded font-medium">
                -{product.discountPercentage}%
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}