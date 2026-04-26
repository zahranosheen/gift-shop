import ProductCard from "@/components/ProductCard";

export default function Home() {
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
      {/* Hero Section */}
      <div className="bg-pink-100 p-8 rounded-xl mb-8 text-center">
        <h1 className="text-3xl font-bold mb-2">
          Welcome to Gift Shop 🎁
        </h1>
        <p className="text-gray-600">
          Best gifts for your loved ones
        </p>
      </div>

      {/* Products */}
      <h2 className="text-2xl font-bold mb-6">Our Products</h2>

      <div className="flex gap-6 flex-wrap">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            title={product.title}
            price={product.price}
            image={product.image} id={0}          />
        ))}
      </div>
    </main>
  );
}
