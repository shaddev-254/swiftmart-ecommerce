"use client";

import { useState } from "react";
import {
  Menu,
  Phone,
  BookOpen,
  Briefcase,
  Gift,
  Watch,
  Headphones,
  Baby,
  Dumbbell,
  Layers,
  Sofa,
  ShoppingCart,
  ChevronRight,
  ChevronDown,
} from "lucide-react";

const categories = [
  { name: "Phones & Accessories", icon: <Phone />, subcategories: ["Smartphones", "Chargers", "Cables"] },
  { name: "Books & Stationery", icon: <BookOpen />, subcategories: ["Novels", "School Supplies", "Notebooks"] },
  { name: "Office Supplies", icon: <Briefcase />, subcategories: ["Desks", "Chairs", "Printers"] },
  { name: "Gifts & Occasions", icon: <Gift />, subcategories: ["Gift Cards", "Weddings", "Birthday Gifts"] },
  { name: "Watches & Jewelry", icon: <Watch />, subcategories: ["Wristwatches", "Necklaces", "Bracelets"] },
  { name: "Audio & Headphones", icon: <Headphones />, subcategories: ["Earbuds", "Speakers", "Headphones"] },
  { name: "Baby & Kids", icon: <Baby />, subcategories: ["Toys", "Clothing", "Diapers"] },
  { name: "Sports & Outdoors", icon: <Dumbbell />, subcategories: ["Fitness", "Camping", "Bicycles"] },
  { name: "Automobile", icon: <Layers />, subcategories: ["Car Accessories", "Lubricants", "Batteries"] },
  { name: "Furniture", icon: <Sofa />, subcategories: ["Sofas", "Tables", "Chairs"] },
  { name: "Supermarket", icon: <ShoppingCart />, subcategories: ["Groceries", "Beverages", "Snacks"] },
];

export default function CategoryMenu({ isOpen, toggleSidebar }) {
  const [openCategory, setOpenCategory] = useState(null);

  // Toggle subcategories when clicking on a category
  const handleCategoryClick = (index) => {
    setOpenCategory(openCategory === index ? null : index);
  };

  return (
    <>
      {/* Overlay for closing the sidebar */}
      {isOpen && <div className="fixed inset-0 bg-black opacity-50 z-40" onClick={toggleSidebar}></div>}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 w-64 bg-white shadow-md h-screen p-4 z-50 transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <h2 className="text-lg font-semibold text-teal-600 mb-3">Categories</h2>
        <ul className="space-y-2">
          {categories.map((category, index) => (
            <li key={index} className="group">
              {/* Category Item */}
              <div
                className="flex items-center justify-between px-3 py-2 rounded-md cursor-pointer hover:bg-grey-200"
                onClick={() => handleCategoryClick(index)}
              >
                <div className="flex items-center gap-3">
                  {category.icon}
                  <span>{category.name}</span>
                </div>
                {openCategory === index ? (
                  <ChevronDown className="w-4 h-4 text-orange group-hover:text-black" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-black" />
                )}
              </div>

              {/* Subcategories (only show if this category is open) */}
              {openCategory === index && (
                <ul className="ml-8 mt-1 space-y-1 transition-all duration-300 ease-in-out">
                  {category.subcategories.map((sub, subIndex) => (
                    <li key={subIndex} className="text-sm text-gray-700 hover:text-teal-600 cursor-pointer">
                      {sub}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
}
