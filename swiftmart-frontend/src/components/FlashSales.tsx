"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ShoppingCart } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Smartphone XYZ",
    image: "/hero3.jpg",
    oldPrice: 300,
    newPrice: 199,
    discount: 34, // Discount percentage
  },
  {
    id: 2,
    name: "Wireless Headphones",
    image: "/iphone12.jpg",
    oldPrice: 150,
    newPrice: 99,
    discount: 34,
  },
  {
    id: 3,
    name: "Gaming Mouse",
    image: "/ban 2.jpg",
    oldPrice: 80,
    newPrice: 49,
    discount: 38,
  },
  {
    id: 4,
    name: "Smart TV 55”",
    image: "/furniture.jpg",
    oldPrice: 700,
    newPrice: 499,
    discount: 28,
  },
];

export default function FlashSales() {
  const [timeLeft, setTimeLeft] = useState(3599); // 1 hour countdown

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <section className="bg-white p-6 rounded-lg shadow-md mt-6">
      {/* Header */}
      <div className="flex justify-between items-center border-b pb-3">
        <h2 className="text-2xl font-bold text-orange-600">🔥 Flash Sales</h2>
        <div className="flex flex-col items-center">
          <span className="text-lg font-semibold text-gray-800">Time Left:</span>
          <div className="relative flex items-center bg-black text-white px-3 py-1 rounded-md">
            <span className="text-xl font-bold">{formatTime(timeLeft)}</span>
            {/* Red Line under seconds */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-red-500 animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Product Carousel */}
      <div className="overflow-x-auto flex gap-6 mt-4 pb-3">
        {products.map((product) => (
          <div key={product.id} className="min-w-[200px] bg-white shadow-md rounded-lg p-3 relative">
            {/* Discount Badge */}
            <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-md">
              -{product.discount}%
            </div>

            {/* Product Image */}
            <Image src={product.image} alt={product.name} width={150} height={150} className="rounded-lg mx-auto" />

            {/* Product Details */}
            <h3 className="text-sm font-medium mt-2">{product.name}</h3>
            <div className="flex items-center gap-2">
              <span className="text-gray-500 line-through text-sm">${product.oldPrice}</span>
              <span className="text-orange-600 font-bold text-lg">${product.newPrice}</span>
            </div>

            {/* Add to Cart Button */}
            <button className="w-full bg-teal-600 text-white px-4 py-2 rounded-md mt-3 flex items-center justify-center gap-2 hover:bg-teal-700">
              <ShoppingCart size={16} />
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
