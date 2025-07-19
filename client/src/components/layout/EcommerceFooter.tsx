import { Link } from 'wouter';

export default function EcommerceFooter() {
  return (
    <footer className="bg-gray-900 text-white py-8 mt-10">
      <div className="max-w-7xl mx-auto px-4 text-sm grid grid-cols-2 md:grid-cols-5 gap-4">
        <div>
          <h4 className="font-semibold mb-2">Company</h4>
          <ul>
            <li>
              <Link href="/about">
                <a className="hover:text-gray-300 transition-colors">About Us</a>
              </Link>
            </li>
            <li>
              <Link href="/community">
                <a className="hover:text-gray-300 transition-colors">Community</a>
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Services</h4>
          <ul>
            <li>My Account</li>
            <li>Returns/Exchange</li>
            <li>
              <Link href="/contact">
                <a className="hover:text-gray-300 transition-colors">Contact</a>
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Customers</h4>
          <ul>
            <li>Affiliate Program</li>
            <li>Buyer Protection</li>
            <li>Shipping Policy</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Policy</h4>
          <ul>
            <li>Cookie Policy</li>
            <li>Privacy Policy</li>
            <li>Security</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Download</h4>
          <ul>
            <li>App Store</li>
            <li>Google Play</li>
          </ul>
        </div>
      </div>
      <div className="text-center mt-6 text-xs">
        &copy; 2025 AVEENIX. All rights reserved.
      </div>
    </footer>
  );
}