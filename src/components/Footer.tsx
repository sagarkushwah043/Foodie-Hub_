"use client";

import Link from "next/link";
import { Facebook, Instagram, Twitter, Heart, MapPin, Mail } from "lucide-react";
import { motion, Variants } from "framer-motion";

export default function Footer() {
  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const, // ✅ literal type fix
        stiffness: 100,
        damping: 12,
      },
    },
  };

  const socialLinks = [
    { Icon: Facebook, href: "#", label: "Facebook", color: "hover:text-blue-500" },
    { Icon: Instagram, href: "#", label: "Instagram", color: "hover:text-pink-500" },
    { Icon: Twitter, href: "#", label: "Twitter", color: "hover:text-sky-500" },
  ];

  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Menu" },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-white to-orange-50 dark:from-gray-900 dark:to-black text-gray-700 dark:text-gray-300 py-8 md:py-12 mt-8 md:mt-12 transition-colors duration-300 overflow-hidden">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-10 left-10 w-32 h-32 bg-amber-200 rounded-full blur-3xl opacity-20 dark:bg-amber-900"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 20, 0],
          y: [0, -10, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-40 h-40 bg-orange-200 rounded-full blur-3xl opacity-20 dark:bg-orange-900"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -20, 0],
          y: [0, 10, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="max-w-6xl mx-auto px-4 md:px-6 relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="grid gap-6 md:grid-cols-3 md:gap-8 mb-8">
          {/* Brand / About */}
          <motion.div variants={itemVariants}>
            <motion.h2
              className="text-xl md:text-2xl font-bold mb-3 bg-gradient-to-r from-amber-600 to-orange-500 bg-clip-text text-transparent"
              whileHover={{ scale: 1.02 }}
            >
              🍽️ Foodie Hub
            </motion.h2>
            <motion.p
              className="leading-relaxed text-sm md:text-base mb-3"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Serving authentic flavors with{" "}
              <motion.span
                className="inline-block"
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  repeatDelay: 2,
                }}
              >
                <Heart className="inline w-4 h-4 text-red-500 fill-red-500" />
              </motion.span>
              .
            </motion.p>
            <motion.p
              className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              Order easily by scanning QR code at your table.
            </motion.p>
            <motion.div
              className="flex gap-2 mt-3 flex-wrap"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              {["Fresh", "Fast", "Delicious"].map((tag, i) => (
                <motion.span
                  key={tag}
                  className="px-3 py-1 text-xs font-semibold rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + i * 0.1, type: "spring" }}
                  whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
                >
                  {tag}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h3 className="text-base md:text-lg font-semibold mb-3 text-gray-800 dark:text-gray-200">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{ x: 5 }}
                >
                  <Link
                    href={link.href}
                    className="group inline-flex items-center text-sm md:text-base hover:text-amber-600 dark:hover:text-amber-500 transition-colors relative"
                  >
                    <motion.span
                      className="absolute -left-4 opacity-0 group-hover:opacity-100 transition-opacity"
                      initial={{ x: -10 }}
                      whileHover={{ x: 0 }}
                    >
                      →
                    </motion.span>
                    <span className="relative">
                      {link.label}
                      <motion.span
                        className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-500 group-hover:w-full transition-all duration-300"
                      />
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact & Socials */}
          <motion.div variants={itemVariants}>
            <h3 className="text-base md:text-lg font-semibold mb-3 text-gray-800 dark:text-gray-200">
              Get in Touch
            </h3>
            <motion.div
              className="space-y-2 mb-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <motion.p
                className="flex items-center gap-2 text-sm md:text-base"
                whileHover={{ x: 5 }}
              >
                <MapPin className="w-4 h-4 text-amber-600 dark:text-amber-500 flex-shrink-0" />
                <span>Gwalior, Madhya Pradesh</span>
              </motion.p>
              <motion.a
                href="mailto:sagarkushwah043@gmail.com"
                className="flex items-center gap-2 text-sm md:text-base hover:text-amber-600 dark:hover:text-amber-500 transition-colors group"
                whileHover={{ x: 5 }}
              >
                <Mail className="w-4 h-4 text-amber-600 dark:text-amber-500 flex-shrink-0" />
                <span className="relative">
                  sagarkushwah043@gmail.com
                  <motion.span
                    className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-500 group-hover:w-full transition-all duration-300"
                  />
                </span>
              </motion.a>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              className="flex gap-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              {socialLinks.map((social, index) => (
                <motion.div
                  key={social.label}
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: 0.6 + index * 0.1,
                    type: "spring",
                    stiffness: 200,
                  }}
                >
                  <Link
                    href={social.href}
                    aria-label={social.label}
                    className={`block p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 ${social.color} transition-all duration-300 hover:shadow-lg group`}
                  >
                    <motion.div
                      whileHover={{
                        rotate: [0, -10, 10, -10, 0],
                        scale: 1.1,
                      }}
                      transition={{ duration: 0.5 }}
                    >
                      <social.Icon className="w-5 h-5" />
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Decorative divider */}
        <motion.div
          className="relative h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent mb-6"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-amber-500 rounded-full"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [1, 0.5, 1],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          className="text-center text-xs md:text-sm text-gray-600 dark:text-gray-400"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
        >
          <p>
            © {new Date().getFullYear()} Foodie Hub | Developed with{" "}
            <motion.span
              className="inline-block"
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                repeatDelay: 3,
              }}
            >
              <Heart className="inline w-3 h-3 text-red-500 fill-red-500" />
            </motion.span>{" "}
            by{" "}
            <motion.span
              className="text-amber-600 dark:text-amber-500 font-semibold"
              whileHover={{ scale: 1.05 }}
              style={{ display: "inline-block" }}
            >
              Sagar Kushwah
            </motion.span>
          </p>
          <motion.a
            href="mailto:sagarkushwah043@gmail.com"
            className="inline-flex items-center gap-1 mt-1 hover:text-amber-500 dark:hover:text-amber-400 transition-colors group"
            whileHover={{ scale: 1.02 }}
          >
            <Mail className="w-3 h-3" />
            <span className="relative">
              sagarkushwah043@gmail.com
              <motion.span
                className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-500 group-hover:w-full transition-all duration-300"
              />
            </span>
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Floating decoration */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 opacity-50"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.8 }}
      />
    </footer>
  );
}
