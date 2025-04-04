"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
};

export default function YouMayAlsoLike() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("https://fakestoreapi.com/products?limit=4");
      const data = await res.json();
      setProducts(data);
    };
    fetchData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto mt-10">
      <h2 className="text-xl font-bold text-gray-800 mb-4 px-2">
        You may also like
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-2">
        {products.map((item) => (
          <Link
            key={item.id}
            href={`/product/${item.id}`}
            className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer p-2 block"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-48 object-contain mb-2 rounded-xl"
            />
            <div className="text-sm text-gray-700 font-medium truncate">
              {item.title}
            </div>
            <div className="text-teal-600 font-semibold mt-1">
              ${item.price}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
