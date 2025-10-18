"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Layout from "@/components/Layout";
import OrderCard from "@/components/OrderCard";
import { motion, AnimatePresence } from "framer-motion";
import { Order } from "@/types";
import { LogOut, ClipboardList, Clock, UtensilsCrossed, CheckCircle, TrendingUp } from "lucide-react";

export default function AdminDashboard() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<{ id: string; email: string; name: string } | null>(null);
  const [filter, setFilter] = useState<"all" | "pending" | "preparing" | "served">("all");

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (user) {
      fetchOrders();
      const interval = setInterval(fetchOrders, 5000);
      return () => clearInterval(interval);
    }
  }, [user]);

  const checkAuth = async () => {
    try {
      const response = await fetch("/api/auth/me");
      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
      } else {
        router.push("/admin/login");
      }
    } catch {
      router.push("/admin/login");
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await fetch("/api/orders");
      if (response.ok) {
        const data = await response.json();
        setOrders(data);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/admin/login");
    } catch {}
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-amber-200 border-t-amber-600 rounded-full mb-4"
        />
        <motion.p
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-amber-600 font-medium"
        >
          Loading orders...
        </motion.p>
      </div>
    );
  }

  if (!user) return null;

  const filteredOrders =
    filter === "all" ? orders : orders.filter((order) => order.status === filter);

  const stats = [
    { label: "Total Orders", value: orders.length, icon: ClipboardList, color: "from-blue-500 to-blue-600", bgColor: "bg-blue-50 dark:bg-blue-900/20" },
    { label: "Pending", value: orders.filter((o) => o.status === "pending").length, icon: Clock, color: "from-yellow-500 to-yellow-600", bgColor: "bg-yellow-50 dark:bg-yellow-900/20" },
    { label: "Preparing", value: orders.filter((o) => o.status === "preparing").length, icon: UtensilsCrossed, color: "from-purple-500 to-purple-600", bgColor: "bg-purple-50 dark:bg-purple-900/20" },
    { label: "Served", value: orders.filter((o) => o.status === "served").length, icon: CheckCircle, color: "from-green-500 to-green-600", bgColor: "bg-green-50 dark:bg-green-900/20" },
  ];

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
    hidden: { opacity: 0 as const, y: 20, scale: 0.95 as const },
    visible: (i: number) => ({
      opacity: 1 as const,
      y: 0,
      scale: 1 as const,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 12,
        delay: i * 0.05,
      },
    }),
    exit: { opacity: 0 as const, y: -20, scale: 0.95 as const },
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-gray-900 dark:text-gray-100 flex flex-col">
        {/* Admin Navbar with enhanced design */}
        <motion.header
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-md sticky top-0 z-40 backdrop-blur-sm bg-opacity-95 dark:bg-opacity-95"
        >
          <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex items-center gap-3"
            >
              <motion.div
                animate={{ rotate: [0, -5, 5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-3xl"
              >
                👨‍💼
              </motion.div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-amber-500 bg-clip-text text-transparent">
                  FoodieHub Admin
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">Management Portal</p>
              </div>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.05, x: 5 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSignOut}
              className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-500 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all font-medium"
            >
              <LogOut size={18} />
              Sign Out
            </motion.button>
          </div>
        </motion.header>

        {/* Content */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 overflow-y-auto">
          {/* Welcome Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-10"
          >
            <p className="text-lg text-gray-700 dark:text-gray-300">
              Welcome back, <span className="font-bold bg-gradient-to-r from-amber-600 to-amber-500 bg-clip-text text-transparent">{user?.name}</span>
            </p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-sm text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-2"
            >
              <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }}>
                📊
              </motion.span>
              Real-time order management dashboard
            </motion.p>
          </motion.div>

          {/* Stats with enhanced design */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-10"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {stats.map((s, idx) => (
              <motion.div
                key={s.label}
                custom={idx}
                variants={itemVariants}
                whileHover={{ 
                  y: -8,
                  transition: { type: "spring", stiffness: 300 }
                }}
                className={`${s.bgColor} p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all group cursor-pointer overflow-hidden relative`}
              >
                {/* Animated background gradient */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${s.color} opacity-0 group-hover:opacity-5 transition-opacity`}
                />

                <div className="relative z-10 flex items-center justify-between">
                  <div>
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 + idx * 0.1 }}
                      className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2"
                    >
                      {s.label}
                    </motion.p>
                    <motion.p
                      key={s.value}
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                      className={`text-4xl font-bold bg-gradient-to-r ${s.color} bg-clip-text text-transparent`}
                    >
                      {s.value}
                    </motion.p>
                  </div>

                  <motion.div
                    whileHover={{ rotate: 20, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className={`p-4 rounded-xl bg-gradient-to-br ${s.color} text-white shadow-lg`}
                  >
                    <s.icon size={28} />
                  </motion.div>
                </div>

                {/* Trend indicator */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + idx * 0.1 }}
                  className="mt-4 text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1"
                >
                  <TrendingUp size={14} /> Live updates every 5s
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* Filters with enhanced animations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex gap-4 mb-8 flex-wrap p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-md w-fit"
          >
            {["all", "pending", "preparing", "served"].map((f, idx) => (
              <motion.button
                key={f}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.4 }}
                whileHover={{ scale: 1.08, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setFilter(f as typeof filter)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all relative group overflow-hidden ${
                  filter === f
                    ? "bg-gradient-to-r from-amber-600 to-amber-500 text-white shadow-lg shadow-amber-600/30"
                    : "bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-amber-400 dark:hover:border-amber-400"
                }`}
              >
                <span className="relative z-10">{f.charAt(0).toUpperCase() + f.slice(1)}</span>
                {filter === f && (
                  <motion.div
                    layoutId="activeFilter"
                    className="absolute inset-0 bg-gradient-to-r from-amber-600 to-amber-500 -z-10"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </motion.div>

          {/* Orders Grid with staggered animation */}
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
            >
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order, index) => (
                  <motion.div
                    key={order._id}
                    custom={index}
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -30, scale: 0.95 }}
                    transition={{
                      type: "spring" as const,
                      stiffness: 100,
                      damping: 12,
                      delay: index * 0.05,
                    }}
                    layout
                  >
                    <OrderCard order={order} onStatusUpdate={fetchOrders} />
                  </motion.div>
                ))
              ) : (
                <motion.div
                  className="col-span-full"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-600">
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="mx-auto w-16 h-16 text-gray-400 mb-4"
                    >
                      <ClipboardList size={64} />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No orders found</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-lg">
                      {filter === "all"
                        ? "No orders have been placed yet. Check back soon!"
                        : `No "${filter}" orders at the moment.`}
                    </p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </Layout>
  );
}