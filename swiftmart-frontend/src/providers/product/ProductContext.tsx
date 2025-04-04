"use client";

import { createContext, useState, useEffect, ReactNode } from "react";

// Define Product Type
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

// Define Context Type
interface ProductContextType {
  products: Product[];
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
}

// Create Context
export const ProductContext = createContext<ProductContextType | undefined>(undefined);

// Provider Props
interface ProductProviderProps {
  children: ReactNode;
}

// Product Provider
export const ProductProvider = ({ children }: ProductProviderProps) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        if (!res.ok) throw new Error("Failed to fetch");
        const data: Product[] = await res.json();
        setProducts(data);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };

    fetchProducts();
  }, []);

  return (
    <ProductContext.Provider value={{ products, selectedProduct, setSelectedProduct }}>
      {children}
    </ProductContext.Provider>
  );
};
