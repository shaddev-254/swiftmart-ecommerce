'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import useProduct from '@/providers/product/useProduct';
import ProductCard from '@/components/ProductCard';
import CategoryMenu from '@/components/CategoryMenu';

const ProductsPage = () => {
  const { products, loading } = useProduct();
  const searchParams = useSearchParams();
  const category = searchParams.get('category');

  // Filter products by category (case insensitive)
  const filteredProducts = category
    ? products.filter(product =>
        product.category?.toLowerCase() === category.toLowerCase()
      )
    : products;

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-full md:w-1/5 p-4 hidden md:block border-r border-gray-200 bg-white">
        <CategoryMenu />
      </aside>

      {/* Main Product Grid */}
      <main className="flex-1 p-4">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          {category ? decodeURIComponent(category) : 'All Products'}
        </h2>

        {loading ? (
          <div className="text-center text-gray-500">Loading products...</div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-500">No products found.</div>
        )}
      </main>
    </div>
  );
};

export default ProductsPage;
