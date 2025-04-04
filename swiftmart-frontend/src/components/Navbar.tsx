'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Menu,
  ChevronRight,
  ChevronDown,
  Home,
  Shirt,
  Monitor,
  ShoppingCart,
} from "lucide-react";
import useCart from "@/providers/cart/useCart";
import { useAuth } from "@/providers/auth/useAuth";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState<number | null>(null);
  const [showAccountDropdown, setShowAccountDropdown] = useState(false);

  const router = useRouter();
  const { cartItems } = useCart();
  const { user, logout } = useAuth(); // ✅ Access AuthContext

  const toggleSidebar = () => setIsOpen(!isOpen);

  const handleCategoryClick = (index: number) => {
    setOpenCategory(openCategory === index ? null : index);
  };

  const goToCategory = (categoryName: string) => {
    router.push(`/products?category=${encodeURIComponent(categoryName)}`);
    setIsOpen(false);
  };

  const handleAccountClick = () => {
    if (!user) {
      router.push('/login');
    } else {
      setShowAccountDropdown((prev) => !prev);
    }
  };

  const handleLogout = () => {
    logout();
    setShowAccountDropdown(false);
    router.push('/');
  };

  const categories = [
    {
      name: "Electronics",
      icon: <Monitor />,
      subcategories: ["Smartphones", "Laptops", "Cameras"],
    },
    {
      name: "Fashion",
      icon: <Shirt />,
      subcategories: ["Men's Clothing", "Women's Clothing", "Accessories"],
    },
    {
      name: "Home & Kitchen",
      icon: <Home />,
      subcategories: ["Furniture", "Decor", "Appliances"],
    },
    {
      name: "Supermarket",
      icon: <ShoppingCart />,
      subcategories: ["Groceries", "Beverages", "Snacks"],
    },
  ];

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-40"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 w-64 bg-white shadow-md h-screen p-4 z-50 transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <h2 className="text-lg font-semibold text-gray-900 mb-3">
          Categories
        </h2>
        <ul className="space-y-2">
          {categories.map((category, index) => (
            <li key={index} className="group">
              <div
                className="flex items-center justify-between px-3 py-2 rounded-md cursor-pointer hover:bg-teal-100"
                onClick={() => handleCategoryClick(index)}
              >
                <div className="flex items-center gap-3">
                  {category.icon}
                  <span>{category.name}</span>
                </div>
                {openCategory === index ? (
                  <ChevronDown className="w-4 h-4 text-gray-500 group-hover:text-teal-600" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-teal-600" />
                )}
              </div>
              {openCategory === index && (
                <ul className="ml-8 mt-1 space-y-1 transition-all duration-300 ease-in-out">
                  {category.subcategories.map((sub, subIndex) => (
                    <li
                      key={subIndex}
                      className="text-sm text-gray-700 hover:text-teal-600 cursor-pointer"
                      onClick={() => goToCategory(sub)}
                    >
                      {sub}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </aside>

      {/* Navbar */}
      <nav className="bg-[#0D9488] text-white shadow-md py-2 px-4 relative z-30">
        {/* Top Bar */}
        <div className="flex items-center justify-between text-sm text-white font-medium">
          <div className="flex gap-4 items-center">
            <Link href="/" className="hover:text-gray-300">
              <Home className="w-6 h-6" />
            </Link>
            <a href="#" className="hover:text-gray-300">Seller Center</a>
            <a href="#" className="hover:text-gray-300">Download App</a>
            <a href="#" className="hover:text-gray-300">Help Center</a>
          </div>
          <div>
            <select className="bg-transparent text-white border-none outline-none">
              <option value="us">🇺🇸 USA</option>
              <option value="ke">🇰🇪 Kenya</option>
            </select>
          </div>
        </div>

        {/* Logo Row */}
        <div className="flex items-center mt-3 relative">
          <img
            src="/logo-transparent-png.png"
            alt="SwiftMart Logo"
            className="h-10 w-auto mr-2"
          />
          <h1
            className="absolute left-1/2 transform -translate-x-1/2 text-3xl font-bold text-white"
            style={{ fontFamily: "Pacifico, cursive" }}
          >
            SwiftMart
          </h1>
        </div>

        {/* Main Nav */}
        <div className="flex items-center justify-between mt-3 relative">
          <button
            onClick={toggleSidebar}
            className="flex items-center gap-2 font-semibold"
          >
            <Menu />
            <span>Categories</span>
          </button>

          {/* Search */}
          <div className="flex flex-1 mx-4">
            <input
              type="text"
              placeholder="Search for products..."
              className="w-full h-10 px-4 border border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 text-gray-900 placeholder-gray-600"
            />
          </div>

          {/* Cart & Account */}
          <div className="flex items-center gap-6 text-white font-medium relative">
            {/* ✅ Dynamic Cart */}
            <Link
              href="/cart"
              className="relative flex items-center gap-1 cursor-pointer"
            >
              🛒 <span>Cart</span>
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-3 bg-orange-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0)}
                </span>
              )}
            </Link>

            {/* ✅ Account Dropdown */}
            <div
              className="relative cursor-pointer flex items-center gap-1"
              onClick={handleAccountClick}
            >
              👤 <span>Account</span>

              {user && showAccountDropdown && (
                <div className="absolute right-0 top-8 mt-2 bg-white text-gray-800 rounded shadow-lg w-40 z-50">
                  <ul className="py-2 text-sm">
                    <li>
                      <Link
                        href="/orders"
                        className="block px-4 py-2 hover:bg-gray-100"
                        onClick={() => setShowAccountDropdown(false)}
                      >
                        My Orders
                      </Link>
                    </li>
                    <li>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100"
                      >
                        Logout
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
