"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Mail, Lock, LogIn, Eye, EyeOff } from "lucide-react";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        router.push("/admin");
      } else {
        setError("Invalid credentials");
      }
    } catch {
      setError("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 as const },
    visible: {
      opacity: 1 as const,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0 as const, y: 30 },
    visible: (i: number) => ({
      opacity: 1 as const,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
        delay: i * 0.1,
      },
    }),
  };

  const floatingBgVariants = {
    animate: {
      y: [0, 20, 0],
      x: [0, 10, 0],
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut" as const,
      },
    },
  };

  return (
    <div className="min-h-screen flex flex-col justify-center px-4 py-10 bg-gradient-to-br from-gray-50 via-white to-orange-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300 relative overflow-hidden">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-20 left-10 w-40 h-40 bg-orange-200 rounded-full blur-3xl opacity-20 dark:bg-orange-900/30"
        variants={floatingBgVariants}
        animate="animate"
      />
      <motion.div
        className="absolute bottom-20 right-10 w-52 h-52 bg-amber-200 rounded-full blur-3xl opacity-20 dark:bg-amber-900/30"
        variants={floatingBgVariants}
        animate="animate"
        transition={{ delay: 1, duration: 10 }}
      />

      {/* Content */}
      <motion.div
        className="mx-auto w-full max-w-md relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div
          custom={0}
          variants={itemVariants}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="inline-block mb-4 text-5xl"
          >
            👨‍💼
          </motion.div>

          <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-amber-600 to-orange-500 bg-clip-text text-transparent">
            Admin Portal
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-lg text-gray-600 dark:text-gray-400 font-medium"
          >
            Welcome back to FoodieHub
          </motion.p>
        </motion.div>
      </motion.div>

      {/* Card */}
      <div className="mt-8 mx-auto w-full max-w-md relative z-10">
        <motion.div
          custom={1}
          variants={itemVariants}
          className="p-8 bg-white dark:bg-gray-800/50 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700 backdrop-blur-sm"
        >
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Email Field */}
            <motion.div
              custom={2}
              variants={itemVariants}
              className="relative"
            >
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"
              >
                Email Address
              </label>

              <motion.div
                animate={{ scale: focusedField === "email" ? 1.02 : 1 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative"
              >
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-600 dark:text-amber-400 z-10 transition-colors"
                />
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="admin@restaurant.com"
                  className="w-full pl-12 pr-4 py-3 rounded-xl border-2 text-base font-medium
                             bg-gray-50 dark:bg-gray-700/50 
                             border-gray-300 dark:border-gray-600
                             text-gray-900 dark:text-gray-100
                             placeholder:text-gray-500 dark:placeholder:text-gray-400
                             focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 focus:outline-none
                             transition-all duration-200"
                />
              </motion.div>
            </motion.div>

            {/* Password Field */}
            <motion.div
              custom={3}
              variants={itemVariants}
              className="relative"
            >
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"
              >
                Password
              </label>

              <motion.div
                animate={{ scale: focusedField === "password" ? 1.02 : 1 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative"
              >
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-600 dark:text-amber-400 z-10 transition-colors"
                />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusedField("password")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-3 rounded-xl border-2 text-base font-medium
                             bg-gray-50 dark:bg-gray-700/50 
                             border-gray-300 dark:border-gray-600
                             text-gray-900 dark:text-gray-100
                             placeholder:text-gray-500 dark:placeholder:text-gray-400
                             focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 focus:outline-none
                             transition-all duration-200"
                />

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800 flex items-center gap-3"
              >
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.5 }}
                  className="text-2xl"
                >
                  ⚠️
                </motion.span>
                <span className="text-sm font-medium text-red-600 dark:text-red-400">
                  {error}
                </span>
              </motion.div>
            )}

            {/* Submit Button */}
            <motion.button
              custom={4}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 rounded-xl text-base font-bold 
                         text-white bg-gradient-to-r from-amber-600 to-orange-500 
                         hover:shadow-lg hover:shadow-amber-600/40
                         disabled:opacity-50 disabled:cursor-not-allowed 
                         transition-all shadow-md relative overflow-hidden group"
            >
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-amber-500 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity"
              />
              <span className="relative z-10 flex items-center justify-center gap-2">
                {isLoading ? (
                  <>
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="inline-block"
                    >
                      ⏳
                    </motion.span>
                    Signing in...
                  </>
                ) : (
                  <>
                    <LogIn size={20} />
                    Sign In
                  </>
                )}
              </span>
            </motion.button>
          </form>

          {/* Divider */}
          <motion.div
            custom={5}
            variants={itemVariants}
            className="mt-8 relative"
          >
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300 dark:border-gray-600" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-3 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 font-semibold">
                Demo Credentials
              </span>
            </div>
          </motion.div>

          {/* Demo Credentials */}
          <motion.div
            custom={6}
            variants={itemVariants}
            className="mt-6 p-4 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border border-amber-200 dark:border-amber-900/40"
          >
            <div className="space-y-3">
              <motion.div
                className="flex items-center gap-3"
                whileHover={{ x: 5 }}
              >
                <Mail size={18} className="text-amber-600 dark:text-amber-400 flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-gray-600 dark:text-gray-400">Email</p>
                  <p className="font-mono text-sm font-bold text-gray-900 dark:text-gray-100">
                    admin@restaurant.com
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="flex items-center gap-3"
                whileHover={{ x: 5 }}
              >
                <Lock size={18} className="text-amber-600 dark:text-amber-400 flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-gray-600 dark:text-gray-400">Password</p>
                  <p className="font-mono text-sm font-bold text-gray-900 dark:text-gray-100">
                    admin123
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating elements decoration */}
      <motion.div
        className="fixed bottom-10 left-10 text-4xl opacity-20"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        🔐
      </motion.div>

      <motion.div
        className="fixed top-10 right-10 text-4xl opacity-20"
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        🍽️
      </motion.div>
    </div>
  );
}