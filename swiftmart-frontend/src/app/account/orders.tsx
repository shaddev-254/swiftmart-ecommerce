"use client";

export default function OrdersPage() {
  const mockOrders = [
    { id: "ORD123", date: "2025-03-25", total: 3200, status: "Delivered" },
    { id: "ORD124", date: "2025-03-26", total: 800, status: "Pending" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">📦 My Orders</h1>
      {mockOrders.map((order) => (
        <div key={order.id} className="bg-white p-4 rounded shadow mb-3">
          <p><strong>Order ID:</strong> {order.id}</p>
          <p><strong>Date:</strong> {order.date}</p>
          <p><strong>Total:</strong> KES {order.total}</p>
          <p><strong>Status:</strong> {order.status}</p>
        </div>
      ))}
    </div>
  );
}
