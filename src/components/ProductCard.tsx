"use client";

import { useCart } from "./CartContext";

type Props = {
  id: number;
  title: string;
  price: string;
  image: string;
};

export default function ProductCard({ id, title, price, image }: Props) {
  const { addToCart } = useCart();

  return (
    <div className="border rounded-xl p-4 shadow w-64">
      <img
        src={image}
        alt={title}
        className="w-full h-40 object-cover rounded"
      />
      <h2 className="text-lg font-semibold mt-2">{title}</h2>
      <p>{price}</p>

      <button
        onClick={() => addToCart({ id, title, price, image })}
        className="mt-2 bg-black text-white px-4 py-1 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
}