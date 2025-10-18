'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useAppDispatch } from '@/store/hooks';
import { addItem } from '@/store/cartSlice';
import { MenuItem } from '@/types';
import { ShoppingCart, Heart } from 'lucide-react';
import { useState } from 'react';

interface MenuCardProps {
  item: MenuItem;
}

export default function MenuCard({ item }: MenuCardProps) {
  const dispatch = useAppDispatch();
  const [isLiked, setIsLiked] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    dispatch(
      addItem({
        itemId: item._id,
        name: item.name,
        price: item.price,
        imageUrl: item.imageUrl,
      })
    );
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const imageVariants = {
    initial: { opacity: 0 as const, scale: 1.1 as const },
    animate: { opacity: 1 as const, scale: 1 as const },
    hover: { scale: 1.08 as const },
  };

  const contentVariants = {
    hidden: { opacity: 0 as const, y: 20 },
    visible: (i: number) => ({
      opacity: 1 as const,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 15,
        delay: i * 0.05,
      },
    }),
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 100, damping: 15 }}
      className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700 relative"
    >
      {/* Image Container */}
      <motion.div
        className="relative h-52 bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-700 dark:to-gray-800 overflow-hidden"
        whileHover={{ scale: 1.08 as const }}
        initial={{ scale: 1 as const }}
        animate={{ scale: 1 as const }}
      >
        {/* Placeholder shimmer effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20"
          animate={{ x: ['100%', '-100%'] }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        <Image
          src={item.imageUrl || 'https://via.placeholder.com/400x300?text=No+Image'}
          alt={item.name}
          width={400}
          height={300}
          className="w-full h-full object-cover"
        />

        {/* Category Badge with enhanced animation */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="absolute top-4 left-4"
        >
          <motion.span
            whileHover={{ scale: 1.1 }}
            className="bg-gradient-to-r from-amber-600 to-amber-500 dark:from-amber-500 dark:to-amber-400 text-white px-3 py-1.5 rounded-full text-xs font-bold capitalize shadow-lg hover:shadow-xl transition-all"
          >
            {item.category}
          </motion.span>
        </motion.div>

        {/* Favorite Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsLiked(!isLiked)}
          className="absolute top-4 right-4 p-2 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all"
        >
          <motion.div
            animate={{ scale: isLiked ? [1, 1.3, 1] : 1 }}
            transition={{ duration: 0.3 }}
          >
            <Heart
              size={20}
              className={`transition-all ${
                isLiked
                  ? 'fill-red-500 text-red-500'
                  : 'text-gray-600 dark:text-gray-400 hover:text-red-500'
              }`}
            />
          </motion.div>
        </motion.button>

        {/* Discount Badge (optional) */}
        {(item as MenuItem & { discount?: number }).discount !== undefined && (
          <motion.div
            initial={{ opacity: 0, rotate: -45 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ delay: 0.4, type: 'spring' }}
            className="absolute bottom-0 right-0 bg-red-500 text-white px-3 py-1 text-xs font-bold rounded-tl-xl shadow-lg"
          >
            {(item as MenuItem & { discount?: number }).discount}% OFF
          </motion.div>
        )}
      </motion.div>

      {/* Content */}
      <motion.div
        className="p-5 space-y-3"
        variants={contentVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Title */}
        <motion.div custom={0} variants={contentVariants}>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white line-clamp-1 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
            {item.name}
          </h3>
        </motion.div>

        {/* Description */}
        <motion.div custom={1} variants={contentVariants}>
          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </motion.div>

        {/* Rating (optional) */}
        {(item as MenuItem & { rating?: number }).rating && (
          <motion.div custom={2} variants={contentVariants} className="flex items-center gap-1">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 + i * 0.05 }}
                  className="text-lg"
                >
                  {i < Math.floor((item as MenuItem & { rating?: number }).rating || 0) ? '★' : '☆'}
                </motion.span>
              ))}
            </div>
            <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">
              ({(item as MenuItem & { rating?: number }).rating})
            </span>
          </motion.div>
        )}

        {/* Price + Button */}
        <motion.div
          custom={3}
          variants={contentVariants}
          className="flex items-center justify-between pt-2 border-t border-gray-200 dark:border-gray-700"
        >
          <motion.div
            animate={{ scale: isAdded ? [1, 1.1, 1] : 1 }}
            transition={{ duration: 0.3 }}
            className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-500 bg-clip-text text-transparent"
          >
            ${item.price.toFixed(2)}
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.08, x: 3 }}
            whileTap={{ scale: 0.92 }}
            onClick={handleAddToCart}
            animate={{
              backgroundColor: isAdded
                ? ['rgb(217, 119, 6)', 'rgb(34, 197, 94)', 'rgb(217, 119, 6)']
                : 'rgb(217, 119, 6)',
            }}
            transition={{ duration: isAdded ? 0.6 : 0.2 }}
            className={`${
              isAdded
                ? 'bg-green-600 dark:bg-green-500'
                : 'bg-amber-600 hover:bg-amber-700 dark:bg-amber-500 dark:hover:bg-amber-600'
            } text-white px-5 py-2.5 rounded-lg font-semibold transition-all duration-200 flex items-center gap-2 shadow-md hover:shadow-lg relative overflow-hidden group`}
          >
            <motion.span
              animate={{ rotate: isAdded ? 360 : 0 }}
              transition={{ duration: 0.6, repeat: isAdded ? 1 : 0 }}
              className="inline-block"
            >
              <ShoppingCart size={18} />
            </motion.span>
            <span>
              {isAdded ? 'Added!' : 'Add'}
            </span>
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Success Notification */}
      <AnimatePresence>
        {isAdded && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-green-500/90 dark:bg-green-600/90 rounded-2xl flex items-center justify-center backdrop-blur-sm"
          >
            <motion.div
              animate={{ scale: [0.8, 1, 0.95] }}
              transition={{ duration: 0.4 }}
              className="text-center"
            >
              <div className="text-5xl mb-2">✓</div>
              <p className="text-white font-bold text-lg">Added to Cart!</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}