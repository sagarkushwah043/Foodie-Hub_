'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useAppDispatch } from '@/store/hooks';
import { addItem } from '@/store/cartSlice';
import { MenuItem } from '@/types';

interface MenuCardProps {
  item: MenuItem;
}

export default function MenuCard({ item }: MenuCardProps) {
  const dispatch = useAppDispatch();

  const handleAddToCart = () => {
    dispatch(
      addItem({
        itemId: item._id,
        name: item.name,
        price: item.price,
        imageUrl: item.imageUrl,
      })
    );
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-gray-900 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-gray-200 dark:border-gray-700"
    >
      {/* Image */}
      <div className="relative h-48">
        <Image
          src={item.imageUrl || 'https://via.placeholder.com/400x300?text=No+Image'}
          alt={item.name}
          width={400}
          height={300}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-amber-600 text-white px-3 py-1 rounded-full text-xs font-medium capitalize shadow">
            {item.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
          {item.name}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
          {item.description}
        </p>

        {/* Price + Button */}
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-amber-600 dark:text-amber-400">
            ${item.price.toFixed(2)}
          </span>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className="bg-amber-600 hover:bg-amber-700 dark:bg-amber-500 dark:hover:bg-amber-600 text-white px-5 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2 shadow-sm"
          >
            <span>Add</span>
            <span>🛒</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
