"use client";

import useProduct from "@/providers/product/useProduct";

const ProductDetails = () => {
  const { selectedProduct } = useProduct();

  if (!selectedProduct) {
    return (
      <p className="text-center py-10 text-gray-600">
        No product selected.
      </p>
    );
  }

  const { title, price, description, image } = selectedProduct;

  return (
    <div className="max-w-5xl mx-auto p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-2xl shadow-md">
        <div className="relative w-full h-[400px] rounded overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-contain"
          />
        </div>
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
            <p className="text-2xl text-teal-600 font-semibold mb-4">
              ${price}
            </p>
            <p className="text-gray-700 leading-relaxed">{description}</p>
          </div>
          <button className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-xl hover:bg-orange-600 transition duration-300 ease-in-out">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
