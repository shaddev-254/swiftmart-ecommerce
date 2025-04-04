import Link from "next/link";
import { Phone, Laptop, Shirt, Home, ShoppingBag, Gift, Watch } from "lucide-react";

const categories = [
  { name: "Phones", icon: <Phone />, link: "/products?category=Phones" },
  { name: "Laptops", icon: <Laptop />, link: "/products?category=Laptops" },
  { name: "Fashion", icon: <Shirt />, link: "/products?category=Fashion" },
  { name: "Home & Kitchen", icon: <Home />, link: "/products?category=Home" },
  { name: "Supermarket", icon: <ShoppingBag />, link: "/products?category=Supermarket" },
  { name: "Gifts", icon: <Gift />, link: "/products?category=Gifts" },
  { name: "Watches", icon: <Watch />, link: "/products?category=Watches" },
];

export default function PopularCategories() {
  return (
    <section className="bg-white py-8">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Popular Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
          {categories.map((category, index) => (
            <Link key={index} href={category.link} className="group flex flex-col items-center p-4 border rounded-lg hover:shadow-lg transition">
              <div className="text-teal-600 text-3xl mb-2 group-hover:text-orange-500">
                {category.icon}
              </div>
              <span className="text-gray-800 font-medium group-hover:text-teal-600">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
