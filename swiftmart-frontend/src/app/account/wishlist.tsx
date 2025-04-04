"use client";

export default function WishlistPage() {
  const wishlist = [
    { id: 1, name: "Samsung Galaxy A15", price: 17999 },
    { id: 2, name: "Oraimo Power Bank 20000mAh", price: 2499 },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">❤️ My Wishlist</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {wishlist.map((item) => (
          <div key={item.id} className="bg-white p-4 rounded shadow">
            <p className="font-medium">{item.name}</p>
            <p>KES {item.price}</p>
            <button className="mt-2 text-sm text-red-500 hover:underline">
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
