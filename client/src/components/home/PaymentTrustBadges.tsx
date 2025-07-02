export default function PaymentTrustBadges() {
  return (
    <div className="bg-gray-50 dark:bg-gray-800 py-8 mb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Trusted & Secure Shopping</h3>
          <p className="text-gray-600 dark:text-gray-400">Your security is our priority</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6 items-center">
          {/* Payment Methods */}
          <div className="flex flex-col items-center p-3">
            <i className="fab fa-cc-visa text-4xl text-blue-600 mb-2"></i>
            <span className="text-xs text-gray-600 dark:text-gray-400">Visa</span>
          </div>
          
          <div className="flex flex-col items-center p-3">
            <i className="fab fa-cc-mastercard text-4xl text-red-500 mb-2"></i>
            <span className="text-xs text-gray-600 dark:text-gray-400">Mastercard</span>
          </div>
          
          <div className="flex flex-col items-center p-3">
            <i className="fab fa-cc-paypal text-4xl text-blue-500 mb-2"></i>
            <span className="text-xs text-gray-600 dark:text-gray-400">PayPal</span>
          </div>
          
          <div className="flex flex-col items-center p-3">
            <i className="fab fa-cc-apple-pay text-4xl text-gray-800 dark:text-gray-200 mb-2"></i>
            <span className="text-xs text-gray-600 dark:text-gray-400">Apple Pay</span>
          </div>
          
          {/* Trust Badges */}
          <div className="flex flex-col items-center p-3">
            <i className="fas fa-shield-alt text-4xl text-green-500 mb-2"></i>
            <span className="text-xs text-gray-600 dark:text-gray-400">SSL Secure</span>
          </div>
          
          <div className="flex flex-col items-center p-3">
            <i className="fas fa-truck text-4xl text-orange-500 mb-2"></i>
            <span className="text-xs text-gray-600 dark:text-gray-400">Free Shipping</span>
          </div>
          
          <div className="flex flex-col items-center p-3">
            <i className="fas fa-undo text-4xl text-purple-500 mb-2"></i>
            <span className="text-xs text-gray-600 dark:text-gray-400">Easy Returns</span>
          </div>
          
          <div className="flex flex-col items-center p-3">
            <i className="fas fa-headset text-4xl text-teal-500 mb-2"></i>
            <span className="text-xs text-gray-600 dark:text-gray-400">24/7 Support</span>
          </div>
        </div>
        
        <div className="text-center mt-6">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            <i className="fas fa-lock mr-2"></i>
            Your information is protected by 256-bit SSL encryption
          </p>
        </div>
      </div>
    </div>
  );
}