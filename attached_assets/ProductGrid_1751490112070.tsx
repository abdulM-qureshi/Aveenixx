export default function ProductGrid() {
  return (
    <div className="w-full lg:w-3/4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="border p-4 rounded shadow bg-white dark:bg-gray-800">
          <div className="h-40 bg-gray-200 dark:bg-gray-700 mb-2"></div>
          <h3 className="text-sm font-semibold">Product Title</h3>
          <p className="text-xs text-gray-500">$99.00</p>
        </div>
      ))}
    </div>
  );
}
