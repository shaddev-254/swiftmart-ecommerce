// components/Footer.tsx

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
          {/* Company */}
          <div>
            <h5 className="font-bold mb-2">Company</h5>
            <ul>
              <li><Link href="/about" className="text-white hover:underline">About Us</Link></li>
              <li><Link href="/careers" className="text-white hover:underline">Careers</Link></li>
              <li><Link href="/privacy-policy" className="text-white hover:underline">Privacy Policy</Link></li>
              <li><Link href="/contact" className="text-white hover:underline">Contact Us</Link></li>
            </ul>
          </div>
          {/* Services */}
          <div>
            <h5 className="font-bold mb-2">Services</h5>
            <ul>
              <li><Link href="/sell" className="text-white hover:underline">Sell on Amazon</Link></li>
              <li><Link href="/affiliate" className="text-white hover:underline">Affiliate Marketing</Link></li>
              <li><Link href="/fulfillment" className="text-white hover:underline">Fulfillment Center</Link></li>
              <li><Link href="/advertise" className="text-white hover:underline">Advertise Your Product</Link></li>
            </ul>
          </div>
          {/* Help */}
          <div>
            <h5 className="font-bold mb-2">Let Us Help You</h5>
            <ul>
              <li><Link href="/covid-19" className="text-white hover:underline">COVID-19</Link></li>
              <li><Link href="/account" className="text-white hover:underline">Your Account</Link></li>
              <li><Link href="/returns" className="text-white hover:underline">Returns</Link></li>
              <li><Link href="/funding" className="text-white hover:underline">Funding</Link></li>
              <li><Link href="/help" className="text-white hover:underline">Help</Link></li>
            </ul>
          </div>
          {/* Social */}
          <div>
            <h5 className="font-bold mb-2">Connect with Us</h5>
            <ul>
              <li><Link href="https://www.facebook.com" className="text-white hover:underline">Facebook</Link></li>
              <li><Link href="https://www.twitter.com" className="text-white hover:underline">Twitter</Link></li>
              <li><Link href="https://www.instagram.com" className="text-white hover:underline">Instagram</Link></li>
              <li><Link href="https://www.linkedin.com" className="text-white hover:underline">LinkedIn</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-6 pt-4 text-center">
          <p>&copy; {new Date().getFullYear()} Swiftmart. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
