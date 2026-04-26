"use client";

import { useCart } from "@/components/CartContext";

export default function CartPage() {
  const { cart, removeFromCart } = useCart();

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-6">Your Cart 🛒</h1>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <div className="flex flex-col gap-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 border p-4 rounded"
            >
              <img
                src={item.image}
                className="w-20 h-20 object-cover rounded"
              />

              <div className="flex-1">
                <h2>{item.title}</h2>
                <p>{item.price}</p>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}