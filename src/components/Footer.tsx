"use client";

import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white text-gray-700 dark:bg-gray-900 dark:text-gray-300 py-4 md:py-6 mt-6 md:mt-8 transition-colors duration-300 text-xs md:text-sm">
      <div className="max-w-6xl mx-auto px-4 md:px-6 grid gap-4 md:grid-cols-3 md:gap-6">
        
        {/* Brand / About */}
        <div>
          <h2 className="text-lg md:text-xl font-bold text-amber-600 dark:text-amber-500 mb-1 md:mb-2">
            Foodie Hub
          </h2>
          <p className="leading-relaxed">
            Serving authentic flavors with love ❤️.  
            Order easily by scanning QR code at your table.  
            Fresh. Fast. Delicious.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-sm md:text-base font-semibold mb-1 md:mb-2">Quick Links</h3>
          <ul className="space-y-1">
            <li>
              <Link href="/" className="hover:text-amber-600 dark:hover:text-amber-500 transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/menu" className="hover:text-amber-600 dark:hover:text-amber-500 transition">
                Menu
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact & Socials */}
        <div>
          <h3 className="text-sm md:text-base font-semibold mb-1 md:mb-2">Get in Touch</h3>
          <p>📍 Gwalior, Madhya Pradesh</p>
          <p className="mb-1">✉️ sagarkushwah043@gmail.com</p>

          <div className="flex space-x-2 md:space-x-3">
            <Link href="#" className="hover:text-amber-600 dark:hover:text-amber-500 transition">
              <Facebook size={18} className="md:w-4 md:h-4" />
            </Link>
            <Link href="#" className="hover:text-amber-600 dark:hover:text-amber-500 transition">
              <Instagram size={18} className="md:w-4 md:h-4" />
            </Link>
            <Link href="#" className="hover:text-amber-600 dark:hover:text-amber-500 transition">
              <Twitter size={18} className="md:w-4 md:h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="text-center text-[10px] md:text-xs text-gray-500 dark:text-gray-400 mt-4 md:mt-6 border-t border-gray-200 dark:border-gray-700 pt-2 md:pt-3">
        © {new Date().getFullYear()} Foodie Hub | Developed by{" "}
        <span className="text-amber-600 dark:text-amber-500 font-semibold">Sagar Kushwah</span> | ✉️{" "}
        <a
          href="mailto:sagarkushwah043@gmail.com"
          className="hover:text-amber-500 dark:hover:text-amber-400"
        >
          sagarkushwah043@gmail.com
        </a>
      </div>
    </footer>
  );
}
