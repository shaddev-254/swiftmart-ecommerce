'use client'; // Ensure this is at the top

import useCart from "@/providers/cart/useCart";
import { useRouter } from 'next/navigation'; // Import from next/navigation for Next.js 13+

const CartSummary = () => {
  const { cartItems, clearCart } = useCart();
  const router = useRouter(); // Initialize useRouter

  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleCheckout = () => {
    router.push('/checkout'); // Navigate to the checkout page
  };

  return (
    <div className="w-full lg:w-[300px] bg-white p-6 rounded-xl shadow-md border">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Order Summary</h2>

      <div className="flex justify-between text-sm mb-2">
        <span>Items:</span>
        <span>{cartItems.length}</span>
      </div>

      <div className="flex justify-between font-medium text-gray-700 mb-4">
        <span>Total:</span>
        <span>${total.toFixed(2)}</span>
      </div>

      <button
        className="w-full bg-teal-600 text-white py-2 px-4 rounded hover:bg-teal-700 transition-colors mb-2"
        onClick={handleCheckout} // Call handleCheckout on click
      >
        Checkout
      </button>
       
      <button
        className="w-full border border-red-500 text-red-500 py-2 px-4 rounded hover:bg-red-50 transition-colors"
        onClick={clearCart}
      >
        Clear Cart
      </button>
    </div>
  );
};

export default CartSummary;
