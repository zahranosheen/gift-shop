import ProductCard from "@/components/ProductCard";

export default function ProductsPage() {
  const products = [
    {
      id: 1,
      title: "Teddy Bear",
      price: "$20",
      image: "/teddy.jpg",
    },
    {
      id: 2,
      title: "Gift Box",
      price: "$15",
      image: "/gift.jpg",
    },
    {
      id: 3,
      title: "Flower Bouquet",
      price: "$25",
      image: "/fiower.jfif",
    },
  ];

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-6">All Products</h1>

      <div className="flex gap-6 flex-wrap">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            id={p.id}
            title={p.title}
            price={p.price}
            image={p.image}
          />
        ))}
      </div>
    </main>
  );
}