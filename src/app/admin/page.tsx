"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Layout from "@/components/Layout";
import OrderCard from "@/components/OrderCard";
import { motion } from "framer-motion";
import { Order } from "@/types";
import { LogOut, ClipboardList, Clock, UtensilsCrossed, CheckCircle } from "lucide-react";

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
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!user) return null;

  const filteredOrders =
    filter === "all" ? orders : orders.filter((order) => order.status === filter);

  const stats = [
    { label: "Total Orders", value: orders.length, icon: ClipboardList, color: "text-gray-900 dark:text-gray-200" },
    { label: "Pending", value: orders.filter((o) => o.status === "pending").length, icon: Clock, color: "text-yellow-500" },
    { label: "Preparing", value: orders.filter((o) => o.status === "preparing").length, icon: UtensilsCrossed, color: "text-blue-400" },
    { label: "Served", value: orders.filter((o) => o.status === "served").length, icon: CheckCircle, color: "text-green-500" },
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex flex-col">
        {/* Admin Navbar */}
        <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm sticky top-0 z-40">
          <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
            <h1 className="text-2xl font-bold text-amber-600">FoodieHub Admin</h1>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
            >
              <LogOut size={18} />
              Sign Out
            </button>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 overflow-y-auto">
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            Welcome back, <span className="font-semibold">{user?.name}</span>
          </p>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-10">
            {stats.map((s, idx) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-xl transition"
              >
                <div className="flex items-center">
                  <s.icon className={`w-8 h-8 mr-4 ${s.color}`} />
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{s.label}</p>
                    <p className="text-2xl font-bold">{s.value}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Filters */}
          <div className="flex gap-4 mb-8 flex-wrap">
            {["all", "pending", "preparing", "served"].map((f) => (
              <motion.button
                key={f}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(f as typeof filter)}
                className={`px-6 py-2 rounded-lg font-medium transition ${
                  filter === f
                    ? "bg-amber-600 text-white"
                    : "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-amber-50 dark:hover:bg-gray-700"
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </motion.button>
            ))}
          </div>

          {/* Orders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredOrders.map((order, index) => (
              <motion.div
                key={order._id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              >
                <OrderCard order={order} onStatusUpdate={fetchOrders} />
              </motion.div>
            ))}
          </div>

          {filteredOrders.length === 0 && (
            <div className="text-center py-12">
              <ClipboardList className="mx-auto w-14 h-14 text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold">No orders found</h3>
              <p className="text-gray-600 dark:text-gray-400">
                {filter === "all"
                  ? "No orders have been placed yet."
                  : `No "${filter}" orders found.`}
              </p>
            </div>
          )}
        </main>
      </div>
    </Layout>
  );
}
