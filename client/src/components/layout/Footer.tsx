export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white">
      {/* Newsletter Section */}
      <div className="bg-yellow-400 text-gray-900 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center mb-4 md:mb-0">
              <div className="w-8 h-8 bg-red-500 rounded flex items-center justify-center mr-3">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <span className="text-xl font-bold mr-8">AVEENIX</span>
              <div className="flex items-center">
                <i className="fas fa-envelope mr-2"></i>
                <span className="font-medium">Sign up to Newsletter</span>
                <span className="ml-2">...and receive <strong>$20 coupon</strong> for first shopping</span>
              </div>
            </div>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email address"
                className="px-4 py-2 rounded-l border-none focus:outline-none focus:ring-2 focus:ring-yellow-600 w-64"
              />
              <button className="bg-gray-800 text-white px-6 py-2 rounded-r hover:bg-gray-700 transition-colors font-medium">
                Get My $20 Coupon
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            
            {/* Company */}
            <div>
              <h3 className="text-lg font-semibold mb-6 text-gray-900 dark:text-white">Company</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">About Us</a></li>
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Blogs</a></li>
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Community</a></li>
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Contact Us</a></li>
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Help Center</a></li>
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Track your Order</a></li>
              </ul>
            </div>

            {/* Services Column 1 */}
            <div>
              <h3 className="text-lg font-semibold mb-6 text-gray-900 dark:text-white">Services</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Business</a></li>
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Digital</a></li>
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Domains</a></li>
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Hosting</a></li>
              </ul>
            </div>

            {/* Services Column 2 */}
            <div>
              <h3 className="text-lg font-semibold mb-6 text-gray-900 dark:text-white">Services</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">My Account</a></li>
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Track your Order</a></li>
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Customer Service</a></li>
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Returns/Exchange</a></li>
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">FAQs</a></li>
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Product Support</a></li>
              </ul>
            </div>

            {/* Services Column 3 */}
            <div>
              <h3 className="text-lg font-semibold mb-6 text-gray-900 dark:text-white">Services</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">My Account</a></li>
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Track your Order</a></li>
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Customer Service</a></li>
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Returns/Exchange</a></li>
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">FAQs</a></li>
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Product Support</a></li>
              </ul>
            </div>

            {/* Customers */}
            <div>
              <h3 className="text-lg font-semibold mb-6 text-gray-900 dark:text-white">Customers</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Affiliate Program</a></li>
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Become a Seller</a></li>
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Buyer Protection</a></li>
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Cashback Program</a></li>
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Returns Policy</a></li>
                <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Shipping Policy</a></li>
              </ul>
            </div>
          </div>

          {/* Social Media & App Store */}
          <div className="mt-12 pt-8 border-t border-gray-300 dark:border-gray-600">
            <div className="flex flex-col md:flex-row justify-between items-center">
              
              {/* Social Media Icons */}
              <div className="flex space-x-4 mb-6 md:mb-0">
                <a href="#" className="w-10 h-10 bg-gray-800 dark:bg-gray-600 rounded-full flex items-center justify-center text-white hover:bg-yellow-600 transition-colors">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 dark:bg-gray-600 rounded-full flex items-center justify-center text-white hover:bg-yellow-600 transition-colors">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 dark:bg-gray-600 rounded-full flex items-center justify-center text-white hover:bg-yellow-600 transition-colors">
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 dark:bg-gray-600 rounded-full flex items-center justify-center text-white hover:bg-yellow-600 transition-colors">
                  <i className="fab fa-pinterest-p"></i>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 dark:bg-gray-600 rounded-full flex items-center justify-center text-white hover:bg-yellow-600 transition-colors">
                  <i className="fab fa-tiktok"></i>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 dark:bg-gray-600 rounded-full flex items-center justify-center text-white hover:bg-yellow-600 transition-colors">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 dark:bg-gray-600 rounded-full flex items-center justify-center text-white hover:bg-yellow-600 transition-colors">
                  <i className="fab fa-youtube"></i>
                </a>
              </div>

              {/* App Store Badges */}
              <div className="flex space-x-3">
                <a href="#" className="bg-black text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-gray-800 transition-colors">
                  <i className="fab fa-apple text-xl"></i>
                  <div className="text-left">
                    <div className="text-xs">Download on the</div>
                    <div className="text-sm font-semibold">App Store</div>
                  </div>
                </a>
                <a href="#" className="bg-black text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-gray-800 transition-colors">
                  <i className="fab fa-google-play text-xl"></i>
                  <div className="text-left">
                    <div className="text-xs">Get it on</div>
                    <div className="text-sm font-semibold">Google Play</div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-white dark:bg-gray-900 border-t border-gray-300 dark:border-gray-600 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <div className="flex space-x-6 mb-4 md:mb-0">
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Cookie Policy</a>
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Security Policy</a>
            </div>
            
            <div className="text-center">
              <p className="text-gray-600 dark:text-gray-400">
                © 2025 AVEENIX. All rights reserved.
              </p>
            </div>
            
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Seller Policy</a>
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Site Map</a>
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
