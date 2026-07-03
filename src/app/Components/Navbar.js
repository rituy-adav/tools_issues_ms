"use client";

import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="bg-black text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-bold">
            Tools<span className="text-yellow-300"> Issues MS</span>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <Link href="/"
              className="hover:text-yellow-300 transition duration-300">
              Home </Link>

            <Link href="" className="hover:text-yellow-300 transition duration-300">
             About
            </Link>

            <Link href="/login" className="hover:text-yellow-300 transition duration-300">
            Login</Link>

            <Link href="/admin/login" className="bg-yellow-400 text-black px-4 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition">
              Admin Login</Link>
          </div>

          <button className="md:hidden">
            <svg  className="w-7 h-7" fill="none" stroke="currentColor"
              strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;