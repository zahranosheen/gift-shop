import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-black text-white p-4 flex justify-between">
      <h1 className="text-xl font-bold">🎁 Gift Shop</h1>

      <ul className="flex gap-6">
        <li>
          <Link href="/" className="hover:text-gray-300">
            Home
          </Link>
        </li>

        <li>
          <Link href="/products" className="hover:text-gray-300">
            Products
          </Link>
        </li>

        <li>
          <Link href="/cart" className="hover:text-gray-300">
            Cart
          </Link>
        </li>

        <li>
          <Link href="/contact" className="hover:text-gray-300">
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}