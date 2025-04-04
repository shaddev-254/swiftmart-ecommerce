"use client";

import useProduct from "@/providers/product/useProduct";
import ProductCard from "./ProductCard";

const ProductList = () => {
  const { products } = useProduct();

  // Handle loading or empty state
  if (!products) {
    return (
      <p className="text-center py-10 text-gray-500">
        Loading products...
      </p>
    );
  }

  if (products.length === 0) {
    return (
      <p className="text-center py-10 text-gray-500">
        No products available.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4 py-8">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;
