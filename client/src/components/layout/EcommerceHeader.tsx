import { useState } from 'react';
import LoginModal from '../auth/LoginModal';

export default function EcommerceHeader() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <>
      <header className="bg-yellow-500 text-black shadow">
        <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center">
          <div className="font-bold text-xl">AVEENIX Express</div>
          <div className="space-x-4 text-sm">
            <a href="/compare">Compare</a>
            <a href="/wishlist">Wishlist</a>
            <a href="/notifications">Notifications</a>
            <button onClick={() => setIsLoginOpen(true)}>Login</button>
            <a href="/cart">Cart</a>
          </div>
        </div>
        <div className="bg-yellow-600 px-4 py-2">
          <nav className="max-w-7xl mx-auto flex gap-4 text-sm">
            <a href="/category/phones">Phones</a>
            <a href="/category/laptops">Laptops</a>
            <a href="/category/watches">Watches</a>
            <a href="/category/home">Home & Garden</a>
            <a href="/category/fashion">Fashion</a>
          </nav>
        </div>
      </header>
      
      {/* Login Modal */}
      <LoginModal 
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
      />
    </>
  );
}