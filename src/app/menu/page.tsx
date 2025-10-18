'use client';

import { useState, useEffect } from 'react';
import Layout from '@/components/Layout';
import MenuCard from '@/components/MenuCard';
import { motion } from 'framer-motion';
import { MenuItem } from '@/types';

export default function MenuPage() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<MenuItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  const categories = [
    { value: 'all', label: 'All Items' },
    { value: 'appetizers', label: 'Appetizers' },
    { value: 'mains', label: 'Main Courses' },
    { value: 'desserts', label: 'Desserts' },
    { value: 'beverages', label: 'Beverages' },
    { value: 'soups', label: 'Soups' },
    { value: 'salads', label: 'Salads' },
  ];

  useEffect(() => {
    fetchMenuItems();
  }, []);

  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredItems(menuItems);
    } else {
      setFilteredItems(menuItems.filter((item) => item.category === selectedCategory));
    }
  }, [selectedCategory, menuItems]);

  const fetchMenuItems = async () => {
    try {
      const response = await fetch('/api/menu');
      if (response.ok) {
        const data = await response.json();
        setMenuItems(data);
        setFilteredItems(data);
      }
    } catch (error) {
      console.error('Error fetching menu items:', error);
    } finally {
      setLoading(false);
    }
  };

  // Loading skeleton component
  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-950">
          <div className="flex flex-col items-center gap-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="w-12 h-12 border-4 border-amber-200 border-t-amber-600 rounded-full"
            />
            <motion.p
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-amber-600 font-medium"
            >
              Loading delicious dishes...
            </motion.p>
          </div>
        </div>
      </Layout>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 12,
        delay: i * 0.1,
      },
    }),
  };

  const categoryVariants = {
    initial: { opacity: 0 as const, x: -10 as const },
    animate: { opacity: 1 as const, x: 0 as const },
    exit: { opacity: 0 as const, x: 10 as const },
  };

  return (
    <Layout>
      <div className="min-h-screen py-12 bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header with enhanced animations */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-block mb-4"
            >
              <span className="text-5xl">🍽️</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-4 text-gray-900 dark:text-white tracking-tight">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="bg-gradient-to-r from-amber-600 to-amber-500 dark:from-amber-500 dark:to-amber-400 bg-clip-text text-transparent"
              >
                Our Menu
              </motion.span>
            </h1>
            
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-lg md:text-xl max-w-2xl mx-auto text-gray-600 dark:text-gray-400 leading-relaxed"
            >
              Discover our delicious selection of carefully crafted dishes
            </motion.p>
          </motion.div>

          {/* Category Filter with improved animations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-14"
          >
            <div className="flex flex-wrap justify-center gap-3 p-4 rounded-2xl bg-white/40 dark:bg-gray-800/20 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/30 w-fit mx-auto">
              {categories.map((category, idx) => (
                <motion.button
                  key={category.value}
                  variants={categoryVariants}
                  initial="initial"
                  animate="animate"
                  transition={{ delay: idx * 0.05, duration: 0.4 }}
                  whileHover={{ scale: 1.08, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSelectedCategory(category.value)}
                  className={`px-6 py-3 rounded-xl text-sm md:text-base font-semibold shadow-sm transition-all duration-200 relative group
                    ${
                      selectedCategory === category.value
                        ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/50'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700 hover:shadow-md'
                    }`}
                >
                  <span className="relative z-10">{category.label}</span>
                  {selectedCategory === category.value && (
                    <motion.div
                      layoutId="activeCategory"
                      className="absolute inset-0 bg-gradient-to-r from-amber-600 to-amber-500 rounded-xl -z-0"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Menu Items Grid with staggered animations */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
          >
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item._id}
                custom={idx}
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                layout
              >
                <MenuCard item={item} />
              </motion.div>
            ))}
          </motion.div>

          {/* Empty State with enhanced animations */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: filteredItems.length === 0 ? 1 : 0, scale: filteredItems.length === 0 ? 1 : 0.9 }}
            transition={{ duration: 0.4 }}
            className={`${filteredItems.length === 0 ? 'block' : 'hidden'}`}
          >
            <div className="text-center py-20 px-6">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-7xl mb-6"
              >
                🍽️
              </motion.div>
              
              <motion.h3
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-2xl font-bold mb-3 text-gray-900 dark:text-white"
              >
                No items found
              </motion.h3>
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-gray-600 dark:text-gray-400 text-lg"
              >
                We&apos;re working on adding more delicious items to this category.
              </motion.p>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}