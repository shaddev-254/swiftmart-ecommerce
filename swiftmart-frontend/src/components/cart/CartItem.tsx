'use client';

import { CartItem as ItemType } from "@/providers/cart/CartContext";
import useCart from "@/providers/cart/useCart";

export default function CartItem({ item }: { item: ItemType }) {
  const { removeFromCart } = useCart();

  return (
    <div className="bg-white rounded-xl p-4 shadow border flex items-center justify-between">
      <div className="flex items-center gap-4">
        <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
        <div>
          <h2 className="text-gray-800 font-medium">{item.name}</h2>
          <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
        </div>
      </div>
      <div className="flex flex-col items-end">
        <p className="text-lg font-semibold text-teal-600">Ksh {item.price * item.quantity}</p>
        <button
          onClick={() => removeFromCart(item.id)}
          className="text-sm text-orange-500 hover:underline mt-2"
        >
          Remove
        </button>
      </div>
    </div>
  );
}
