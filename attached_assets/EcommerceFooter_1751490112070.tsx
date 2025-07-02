export default function EcommerceFooter() {
  return (
    <footer className="bg-gray-200 dark:bg-gray-900 text-sm py-6 mt-12 border-t dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 text-gray-700 dark:text-gray-300">
        <div><h4 className="font-semibold">Company</h4><ul><li>About Us</li><li>Blogs</li><li>Community</li></ul></div>
        <div><h4 className="font-semibold">Services</h4><ul><li>My Account</li><li>Customer Service</li><li>FAQs</li></ul></div>
        <div><h4 className="font-semibold">Customers</h4><ul><li>Affiliate Program</li><li>Returns Policy</li><li>Shipping Info</li></ul></div>
        <div><h4 className="font-semibold">Legal</h4><ul><li>Cookie Policy</li><li>Privacy Policy</li><li>Terms of Service</li></ul></div>
        <div><h4 className="font-semibold">Get the App</h4><ul><li>📱 App Store</li><li>📲 Google Play</li></ul></div>
      </div>
      <div className="text-center mt-4 text-xs text-gray-500 dark:text-gray-400">© 2025 AVEENIX. All rights reserved.</div>
    </footer>
  );
}
