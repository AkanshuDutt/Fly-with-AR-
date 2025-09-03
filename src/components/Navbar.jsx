"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react"; // hamburger icons

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Visa", href: "/visa" },
    { name: "Packages", href: "/packages" },
    { name: "About", href: "/about" },
  ];

  return (
    <nav className="bg-[#2B7775] text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <img
              src="/logo.jpg" // apna logo public/ folder me daal dena
              alt="Company Logo"
              className="h-10 w-auto"
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="relative group transition"
              >
                <span className="px-2 py-1">
                  {item.name}
                </span>
                {/* Hover underline animation */}
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </div>

          {/* Contact Us Button */}
          <div className="hidden md:block">
            <Link
              href="/contact"
              className="bg-white text-[#2B7775] font-semibold px-4 py-2 rounded-lg shadow hover:scale-105 hover:bg-gray-100 transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setOpen(!open)} className="focus:outline-none">
              {open ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#2B7775] px-4 pb-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="block py-2 px-3 rounded hover:bg-[#256964] transition"
            >
              {item.name}
            </Link>
          ))}
          <Link
            href="/contact"
            className="block bg-white text-[#2B7775] font-semibold px-4 py-2 rounded-lg shadow hover:scale-105 hover:bg-gray-100 transition-all duration-300 text-center"
          >
            Contact Us
          </Link>
        </div>
      )}
    </nav>
  );
}
