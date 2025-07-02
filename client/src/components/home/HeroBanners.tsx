export default function HeroBanners() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-8">
      {/* Main Banner */}
      <div className="lg:col-span-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-2">BLACK FRIDAY</h2>
          <p className="text-lg mb-4">UP TO 50% OFF</p>
          <span className="text-3xl font-bold text-yellow-300">$79.99</span>
          <button className="block mt-4 bg-white text-gray-900 px-6 py-2 rounded font-medium hover:bg-gray-100 transition-colors">
            Shop Now
          </button>
        </div>
        <img 
          src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=200" 
          alt="Gaming Controller" 
          className="absolute right-0 bottom-0 w-40 h-32 object-cover opacity-30" 
        />
      </div>

      {/* Smaller Banners */}
      <div className="bg-gradient-to-r from-green-500 to-teal-500 rounded-xl p-4 text-white">
        <h3 className="font-bold mb-1">SUPER DEALS</h3>
        <p className="text-sm">on Gaming</p>
        <span className="text-lg font-bold">UP TO 30% OFF</span>
      </div>

      <div className="bg-gradient-to-r from-red-500 to-pink-500 rounded-xl p-4 text-white">
        <h3 className="font-bold mb-1">FLASH SALE</h3>
        <p className="text-sm">Electronics</p>
        <span className="text-lg font-bold">LIMITED TIME</span>
      </div>
    </div>
  );
}
