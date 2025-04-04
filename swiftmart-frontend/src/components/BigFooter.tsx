"use client";

export default function BigFooter() {
  return (
    <footer className="bg-gray-800 text-white pt-10">
      <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* Column 1: Shop & Learn */}
        <div>
          <h3 className="text-lg font-bold mb-4">Shop & Learn</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Your Account</a></li>
            <li><a href="#" className="hover:underline">Your Orders</a></li>
            <li><a href="#" className="hover:underline">Returns & Replacements</a></li>
            <li><a href="#" className="hover:underline">Gift Cards</a></li>
          </ul>
        </div>

        {/* Column 2: Make Money with Us */}
        <div>
          <h3 className="text-lg font-bold mb-4">Make Money with Us</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Sell on SwiftMart</a></li>
            <li><a href="#" className="hover:underline">Sell Your Services</a></li>
            <li><a href="#" className="hover:underline">SwiftMart Business</a></li>
            <li><a href="#" className="hover:underline">Sell Your Apps</a></li>
          </ul>
        </div>

        {/* Column 3: About Us */}
        <div>
          <h3 className="text-lg font-bold mb-4">About Us</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">About SwiftMart</a></li>
            <li><a href="#" className="hover:underline">Careers</a></li>
            <li><a href="#" className="hover:underline">Press Releases</a></li>
            <li><a href="#" className="hover:underline">Blog</a></li>
          </ul>
        </div>

        {/* Column 4: Let Us Help You */}
        <div>
          <h3 className="text-lg font-bold mb-4">Let Us Help You</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Your Account</a></li>
            <li><a href="#" className="hover:underline">Returns Centre</a></li>
            <li><a href="#" className="hover:underline">100% Purchase Protection</a></li>
            <li><a href="#" className="hover:underline">Help</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-6 pb-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} SwiftMart. All rights reserved.
      </div>
    </footer>
  );
}
