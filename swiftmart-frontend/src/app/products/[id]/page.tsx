
export const dynamic = "force-dynamic";

import { notFound } from "next/navigation";
import Link from "next/link";

// Type for Product (from fakestoreapi)
type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
};

// Fetch a single product
const fetchFakeProduct = async (id: string): Promise<Product | null> => {
  try {
    const res = await fetch(`https://fakestoreapi.com/products/${id}`);
    if (!res.ok) return null;
    return res.json();
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
};

// Fetch recommended products
const fetchRecommendedProducts = async (): Promise<Product[]> => {
  try {
    const res = await fetch("https://fakestoreapi.com/products?limit=4");
    if (!res.ok) return [];
    return res.json();
  } catch (error) {
    console.error("Error fetching recommended products:", error);
    return [];
  }
};

export default async function ProductDetailsPage({ params }: { params: { id: string } }) {
  console.log("Product ID:", params.id); // Debug

  const product = await fetchFakeProduct(params.id);
  if (!product) return notFound();

  const recommendedProducts = await fetchRecommendedProducts();

  return (
    <div className="bg-[#F9FAFB] py-10 px-4 min-h-screen animate-fadeIn">
      {/* Product Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 bg-white rounded-2xl shadow-md p-6">
        <div className="flex flex-col gap-4">
          <div className="w-full h-[400px] bg-gray-100 rounded-lg overflow-hidden group relative">
            <img
              src={product.image}
              alt={product.title}
              className="object-contain h-full max-h-full transform group-hover:scale-105 transition-transform duration-300 ease-in-out"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 md:sticky md:top-20">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.title}</h1>

            <div className="flex items-center gap-2 text-sm text-yellow-500 mb-3">
              {Array.from({ length: Math.round(product.rating.rate) }, (_, i) => (
                <span key={i}>⭐</span>
              ))}
              <span className="text-gray-600 ml-2">({product.rating.count} reviews)</span>
            </div>

            <p className="text-2xl text-teal-600 font-semibold mb-2">${product.price}</p>

            <div className="flex gap-2 mb-4">
              <span className="bg-green-100 text-green-600 text-xs font-semibold px-3 py-1 rounded-full">
                In Stock
              </span>
              <span className="bg-orange-100 text-orange-600 text-xs font-semibold px-3 py-1 rounded-full">
                Fast Delivery
              </span>
            </div>

            <table className="w-full text-sm text-gray-700 border rounded-lg overflow-hidden mb-6">
              <tbody>
                <tr className="border-b">
                  <td className="font-medium p-2 bg-gray-50">Category</td>
                  <td className="capitalize p-2">{product.category}</td>
                </tr>
                <tr className="border-b">
                  <td className="font-medium p-2 bg-gray-50">Rating</td>
                  <td className="p-2">{product.rating.rate} / 5</td>
                </tr>
                <tr>
                  <td className="font-medium p-2 bg-gray-50">Reviews</td>
                  <td className="p-2">{product.rating.count}</td>
                </tr>
              </tbody>
            </table>

            <div className="flex flex-col md:flex-row gap-4">
              <button className="bg-orange-500 hover:bg-orange-600 text-white py-3 px-6 rounded-xl font-semibold w-full md:w-auto">
                Add to Cart
              </button>
              <button className="border border-orange-500 text-orange-500 hover:bg-orange-50 py-3 px-6 rounded-xl font-semibold w-full md:w-auto">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Product Description */}
      <div className="max-w-7xl mx-auto mt-10 bg-white rounded-2xl shadow-md border border-gray-100">
        <div className="border-b px-6 py-4">
          <h2 className="text-xl font-bold text-gray-800">Product Description</h2>
        </div>
        <div className="p-6 text-gray-700 space-y-4 text-sm leading-relaxed">
          <p>{product.description}</p>

          <div>
            <h3 className="text-lg font-semibold mb-2 text-gray-800">Key Features</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-600">
              <li>High-quality material</li>
              <li>Modern and stylish design</li>
              <li>Durable and long-lasting</li>
              <li>Perfect for everyday use</li>
            </ul>
          </div>

          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2 text-gray-800">Specifications</h3>
            <table className="w-full text-sm border rounded overflow-hidden">
              <tbody>
                <tr className="border-b">
                  <td className="bg-gray-50 font-medium p-2 w-1/3">Category</td>
                  <td className="p-2 capitalize">{product.category}</td>
                </tr>
                <tr className="border-b">
                  <td className="bg-gray-50 font-medium p-2">Rating</td>
                  <td className="p-2">{product.rating.rate} / 5</td>
                </tr>
                <tr>
                  <td className="bg-gray-50 font-medium p-2">Reviews</td>
                  <td className="p-2">{product.rating.count}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* You May Also Like */}
      {/* You May Also Like */}
<div className="max-w-7xl mx-auto mt-10">
  <h2 className="text-xl font-bold text-gray-800 mb-4 px-2">You may also like</h2>
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-2">
    {recommendedProducts.map((item) => (
      <Link key={item.id} href={`/products/${item.id}`}>
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer p-2">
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
        </div>
      </Link>
    ))}
  </div>
</div>

    </div>
  );
}
