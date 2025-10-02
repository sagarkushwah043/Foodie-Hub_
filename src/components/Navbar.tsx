"use client";

import Link from "next/link";
import { useAppSelector } from "@/store/hooks";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import { useState } from "react";

export default function Navbar() {
  const { totalItems } = useAppSelector((state) => state.cart);
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 border-b bg-white dark:bg-gray-900 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <motion.span
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold tracking-tight text-amber-500"
            >
              🍽️ FoodieHub
            </motion.span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {["Home", "Menu", "Admin"].map((item) => (
              <Link
                key={item}
                href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                className="text-sm font-medium text-gray-800 dark:text-gray-200 hover:text-amber-500 transition"
              >
                {item}
              </Link>
            ))}
            <ThemeToggle />

            {/* Cart */}
            <Link href="/cart" className="relative">
              <motion.div
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 rounded-lg flex items-center space-x-2 font-medium 
                           shadow-md bg-amber-500 text-white"
              >
                <span>🛒</span>
                <span>Cart</span>
                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 text-xs font-bold rounded-full h-5 w-5 
                               flex items-center justify-center shadow-md bg-red-500 text-white"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </motion.div>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            {/* Cart */}
            <Link href="/cart" className="relative">
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="px-3 py-2 rounded-lg flex items-center gap-2 shadow-md 
                           bg-amber-500 text-white"
              >
                <span>🛒</span>
                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-white text-[10px] font-semibold rounded-full h-4 w-4 
                               flex items-center justify-center bg-red-500"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </motion.div>
            </Link>

            {/* Toggle */}
            <button
              aria-label="Open menu"
              onClick={() => setOpen((v) => !v)}
              className="p-2 rounded-lg border text-gray-800 dark:text-gray-200 
                         border-gray-300 dark:border-gray-700"
            >
              {open ? "✖" : "☰"}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-40"
              onClick={() => setOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 left-0 w-4/5 max-w-sm h-full z-50 shadow-2xl 
                         flex flex-col bg-white dark:bg-gray-900 
                         border-r border-gray-200 dark:border-gray-700 
                         overflow-y-auto"
            >
              {/* Header */}
              <div className="flex justify-between items-center px-4 py-4 border-b 
                              border-gray-200 dark:border-gray-700">
                <span className="text-lg font-bold text-amber-500">🍽️ FoodieHub</span>
                <button
                  onClick={() => setOpen(false)}
                  className="text-2xl text-gray-800 dark:text-gray-200"
                >
                  ✖
                </button>
              </div>

              {/* Links */}
              <div className="flex flex-col px-6 py-6 space-y-6 text-lg font-medium">
                {["Home", "Menu", "Admin"].map((item) => (
                  <Link
                    key={item}
                    href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                    onClick={() => setOpen(false)}
                    className="hover:text-amber-500 transition text-gray-800 dark:text-gray-200"
                  >
                    {item}
                  </Link>
                ))}

                {/* Theme Switch */}
                <div className="pt-6 flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Appearance
                  </span>
                  <ThemeToggle />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
