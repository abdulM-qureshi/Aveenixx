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
    <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 dark:from-yellow-500 dark:to-yellow-600 text-center py-2 mt-8 relative overflow-hidden">

      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Responsive Layout */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Left side - Newsletter text */}
          <div className="flex items-center space-x-2 md:space-x-4 text-center md:text-left">
            <Mail className="w-4 h-4 md:w-5 md:h-5 text-gray-900 dark:text-gray-100" />
            <span className="text-base md:text-lg font-medium text-gray-900 dark:text-gray-100">Sign up to Newsletter</span>
            <span className="text-base md:text-lg text-gray-700 dark:text-gray-200">...and receive</span>
            <span className="text-base md:text-lg font-bold text-orange-600 dark:text-orange-400">$20 coupon</span>
            <span className="hidden md:inline text-lg text-gray-700 dark:text-gray-200">for first shopping</span>
          </div>
          
          {/* Right side - Form */}
          <form onSubmit={handleSubmit} className="flex justify-center md:justify-end">
            <div className="flex rounded-full p-1 bg-white dark:bg-gray-700 shadow-lg">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-3 md:px-4 py-1.5 bg-transparent border-none outline-none text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-0 text-sm w-48 md:w-64 rounded-full" 
                required
              />
              <button 
                type="submit"
                disabled={isSubmitted}
                className="bg-gray-800 hover:bg-gray-700 disabled:bg-green-500 text-white px-4 md:px-6 py-1.5 rounded-full font-medium transition-all duration-300 text-sm"
              >
                {isSubmitted ? (
                  <span className="flex items-center">
                    <Star className="w-4 h-4 mr-1 fill-current" />
                    Success!
                  </span>
                ) : (
                  "Get My $20 Coupon"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
