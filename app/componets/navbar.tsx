// import Link from "next/link";

// export default function Navbar() {
//   return (
//     <header className="fixed top-0 left-0 w-full z-50 bg-slate-900 text-white shadow-md">
//       <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between ">
//         {/* Logo */}
//         <img
//             src="/logos/nepal.jpeg"
//             alt="Company Logo"
//             className="h-12 w-20 object-contain flex"
//           />
//         <Link href="/" className="text-2xl font-bold">
//           Vacancy In Nepal
//         </Link>

//         {/* Navigation Links */}
//         <div className="hidden md:flex items-center gap-8">
//           <Link href="/" className="hover:text-blue-400 transition">
//             Home
//           </Link>

//           <Link href="/about" className="hover:text-blue-400 transition">
//             About
//           </Link>

//           <Link href="/service" className="hover:text-blue-400 transition">
//             Services
//           </Link>

//           <Link href="/suppliers" className="hover:text-blue-400 transition">
//             Suppliers
//           </Link>

//           <Link href="/trainer" className="hover:text-blue-400 transition">
//             Trainer
//           </Link>

//           <Link href="/contact" className="hover:text-blue-400 transition">
//             Contact
//           </Link>
//         </div>

//         {/* Button */}
//         <Link
//           href="/contact"
//           className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition"
//         >
//           Get Started
//         </Link>
//         <Link
//           href="/admin"
//           className=" flex flex-end bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition "
//         >
//           Post job
//         </Link>
//       </nav>
//     </header>
//   );
// }

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-slate-900 text-white shadow-md">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center">
        
        {/* Logo Section */}
        <div className="flex items-center gap-3">
          <img
            src="/logos/nepal.jpeg"
            alt="Company Logo"
            className="h-12 w-20 object-contain"
          />

          <Link href="/" className="text-2xl font-bold">
            Vacancy In Nepal
          </Link>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 ml-12">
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

        {/* Right Side Buttons */}
        <div className="flex items-center gap-3 ml-auto">
          <Link
            href="/contact"
            className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Get Started
          </Link>

          <Link
            href="/admin"
            className="bg-green-600 px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            Post Job
          </Link>
        </div>
      </nav>
    </header>
  );
}