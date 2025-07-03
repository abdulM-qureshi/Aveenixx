import { useState } from "react";
import { Mail, Gift, Users, Shield, Star } from "lucide-react";

export default function NewsletterBanner() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup
    console.log("Newsletter signup:", email);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setEmail("");
      setIsSubmitted(false);
    }, 3000);
  };

  return (
    <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 dark:from-yellow-500 dark:to-yellow-600 text-center py-12 mt-12 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-4 left-4 w-16 h-16 border-2 border-white/20 rounded-full"></div>
        <div className="absolute top-8 right-8 w-12 h-12 border-2 border-white/20 rounded-full"></div>
        <div className="absolute bottom-4 left-1/4 w-8 h-8 border-2 border-white/20 rounded-full"></div>
        <div className="absolute bottom-8 right-1/4 w-20 h-20 border-2 border-white/20 rounded-full"></div>
      </div>
      
      <div className="max-w-5xl mx-auto px-4 relative z-10">
        {/* Main Content */}
        <div className="flex items-center justify-center mb-4">
          <Mail className="w-8 h-8 text-gray-900 dark:text-gray-100 mr-3" />
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Join Our Newsletter</h2>
          <Gift className="w-8 h-8 text-orange-600 dark:text-orange-400 ml-3" />
        </div>
        
        <p className="text-lg text-gray-700 dark:text-gray-200 mb-2">
          Sign up today and receive an exclusive
        </p>
        <p className="mb-6">
          <strong className="text-4xl text-orange-600 dark:text-orange-400 font-extrabold">$20 COUPON</strong>
          <span className="text-lg text-gray-700 dark:text-gray-200 ml-2">for your first purchase!</span>
        </p>
        
        {/* Form */}
        <form onSubmit={handleSubmit} className="flex justify-center max-w-lg mx-auto mb-6">
          <div className="flex rounded-full p-1 w-full bg-white dark:bg-gray-700 shadow-lg">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-5 py-4 bg-transparent border-none outline-none text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-0 text-base rounded-full" 
              required
            />
            <button 
              type="submit"
              disabled={isSubmitted}
              className="bg-orange-500 hover:bg-orange-600 disabled:bg-green-500 text-white px-8 py-4 rounded-full font-bold transition-all duration-300 shadow-lg hover:shadow-xl text-base flex-shrink-0"
            >
              {isSubmitted ? (
                <span className="flex items-center">
                  <Star className="w-5 h-5 mr-2 fill-current" />
                  Success!
                </span>
              ) : (
                "Get My $20 Coupon"
              )}
            </button>
          </div>
        </form>
        
        {/* Trust Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
          <div className="flex items-center justify-center text-gray-700 dark:text-gray-300">
            <Users className="w-5 h-5 mr-2" />
            <span className="text-sm font-medium">100,000+ Happy Subscribers</span>
          </div>
          <div className="flex items-center justify-center text-gray-700 dark:text-gray-300">
            <Shield className="w-5 h-5 mr-2" />
            <span className="text-sm font-medium">Your Privacy is Protected</span>
          </div>
          <div className="flex items-center justify-center text-gray-700 dark:text-gray-300">
            <Gift className="w-5 h-5 mr-2" />
            <span className="text-sm font-medium">Exclusive Deals & Offers</span>
          </div>
        </div>
        
        <p className="text-xs text-gray-600 dark:text-gray-400 mt-4">
          * Coupon valid for 30 days. Minimum purchase $50. Unsubscribe anytime.
        </p>
      </div>
    </div>
  );
}
