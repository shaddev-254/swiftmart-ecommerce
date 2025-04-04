"use client";

import Link from "next/link";
import useCart from "@/providers/cart/useCart";

const ProductCard = ({ product }: { product: any }) => {
  const { addToCart } = useCart();

  return (
    <div className="border rounded-lg p-4 shadow bg-white flex flex-col hover:shadow-md transition">
      <Link href={`/products/${product.id}`}>
        <div className="relative h-40 w-full mb-2 cursor-pointer">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-contain rounded-md"
          />
        </div>
        <h2 className="text-lg font-semibold text-gray-800 truncate">
          {product.title}
        </h2>
        <p className="text-xl font-bold text-teal-600 mt-1">${product.price}</p>
      </Link>

      <button
        onClick={() => addToCart(product)}
        className="mt-auto bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-md transition"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
