export default function Footer() {
  return (
    <footer className="bg-gray-200 dark:bg-gray-800 text-sm py-12 mt-0 border-t dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 text-gray-700 dark:text-gray-300 mb-8">
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-orange-500 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Blogs</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Community</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Press Kit</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-4">Services</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-orange-500 transition-colors">My Account</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Track your Order</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Customer Service</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Returns/Exchange</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Product Support</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-4">Customers</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-orange-500 transition-colors">Affiliate Program</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Become a Seller</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Returns Policy</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Bulk Orders</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Gift Cards</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-orange-500 transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Refund Policy</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Accessibility</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Site Map</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-4">Get the App</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-orange-500 transition-colors flex items-center"><i className="fab fa-apple mr-2"></i> App Store</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors flex items-center"><i className="fab fa-google-play mr-2"></i> Google Play</a></li>
            </ul>
            <div className="mt-4">
              <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Follow Us</h5>
              <div className="flex space-x-3">
                <a href="#" className="text-gray-500 hover:text-orange-500 transition-colors"><i className="fab fa-facebook text-xl"></i></a>
                <a href="#" className="text-gray-500 hover:text-orange-500 transition-colors"><i className="fab fa-twitter text-xl"></i></a>
                <a href="#" className="text-gray-500 hover:text-orange-500 transition-colors"><i className="fab fa-instagram text-xl"></i></a>
                <a href="#" className="text-gray-500 hover:text-orange-500 transition-colors"><i className="fab fa-youtube text-xl"></i></a>
                <a href="#" className="text-gray-500 hover:text-orange-500 transition-colors"><i className="fab fa-linkedin text-xl"></i></a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-300 dark:border-gray-600 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left text-gray-500 dark:text-gray-400 mb-4 md:mb-0">
              <p>&copy; 2025 AVEENIX. All rights reserved.</p>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-500 dark:text-gray-400">We Accept:</span>
              <div className="flex space-x-2">
                <i className="fab fa-cc-visa text-2xl text-blue-600"></i>
                <i className="fab fa-cc-mastercard text-2xl text-red-500"></i>
                <i className="fab fa-cc-paypal text-2xl text-blue-500"></i>
                <i className="fab fa-cc-apple-pay text-2xl text-gray-800 dark:text-gray-200"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
