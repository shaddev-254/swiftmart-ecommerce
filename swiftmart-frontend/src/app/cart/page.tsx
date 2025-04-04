'use client';

import CartItem from "@/components/cart/CartItem";
import CartSummary from "@/components/cart/CartSummary";
import YouMayAlsoLike from "@/components/cart/YouMayAlsoLike";
import  useCart  from "@/providers/cart/useCart";

export default function CartPage() {
  const { cartItems } = useCart();

  return (
    <div className="min-h-screen bg-gray-50 px-4 md:px-10 lg:px-20 py-6">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
        My Shopping Cart
      </h1>

      {cartItems.length === 0 ? (
        <div className="text-center text-gray-600 text-lg py-20">
          Your cart is empty 🛒
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Cart Items List */}
          <div className="flex-1 space-y-4">
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          {/* Cart Summary */}
          <CartSummary />
        </div>
      )}

      {/* You May Also Like Section */}
      <div className="mt-16">
        <YouMayAlsoLike />
      </div>
    </div>
  );
}
