
import "../styles/globals.css";

import Navbar from "@/components/Navbar";
import { ProductProvider } from "@/providers/product/ProductContext";
import { CartProvider } from "@/providers/cart/CartContext";
import { AuthProvider } from "@/providers/auth/AuthContext";

export const metadata = {
  title: "SwiftMart",
  description: "Kilimall-style eCommerce clone with M-Pesa integration",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#F9FAFB] text-gray-900">
        <AuthProvider>
          <ProductProvider>
            <CartProvider>
              {/* ✅ Global Navbar always visible */}
              <Navbar />
              {/* ✅ Page content */}
              <main>{children}</main>
            </CartProvider>
          </ProductProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
