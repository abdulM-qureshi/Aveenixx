import { useState } from "react";

export default function NewsletterBanner() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup
    console.log("Newsletter signup:", email);
    // Reset form
    setEmail("");
  };

  return (
    <div className="bg-yellow-400 text-center py-8 mt-12">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Sign up to Newsletter and receive</h2>
        <p className="text-lg text-gray-700 mb-6">
          <strong className="text-3xl text-orange-500">$20 coupon</strong> for first shopping
        </p>
        <form onSubmit={handleSubmit} className="flex justify-center max-w-md mx-auto">
          <input 
            type="email" 
            placeholder="Enter your email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-4 py-3 rounded-l-lg border-none outline-none text-gray-900" 
            required
          />
          <button 
            type="submit"
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-r-lg font-medium transition-colors"
          >
            Get My $20 Coupon
          </button>
        </form>
        <p className="text-sm text-gray-600 mt-3">Join over 100,000+ subscribers and never miss deals!</p>
      </div>
    </div>
  );
}
