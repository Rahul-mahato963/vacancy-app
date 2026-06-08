import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-slate-900 text-white shadow-md">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold">
          Vacancy In Nepal
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="hover:text-blue-400 transition">
            Home
          </Link>

          <Link href="/about" className="hover:text-blue-400 transition">
            About
          </Link>

          <Link href="/service" className="hover:text-blue-400 transition">
            Services
          </Link>

          <Link href="/suppliers" className="hover:text-blue-400 transition">
            Suppliers
          </Link>

          <Link href="/trainer" className="hover:text-blue-400 transition">
            Trainer
          </Link>

          <Link href="/contact" className="hover:text-blue-400 transition">
            Contact
          </Link>
        </div>

        {/* Button */}
        <Link
          href="/contact"
          className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Get Started
        </Link>
      </nav>
    </header>
  );
}