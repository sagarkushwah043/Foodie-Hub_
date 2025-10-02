'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useAppDispatch } from '@/store/hooks';
import { updateQuantity, removeItem } from '@/store/cartSlice';
import { CartItem as CartItemType } from '@/types';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const dispatch = useAppDispatch();

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity <= 0) {
      dispatch(removeItem(item.itemId));
    } else {
      dispatch(updateQuantity({ itemId: item.itemId, quantity: newQuantity }));
    }
  };

  const handleRemove = () => {
    dispatch(removeItem(item.itemId));
  };

  return (
    <motion.div
      layout
      className="bg-white dark:bg-gray-900 rounded-xl shadow-md p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-4 sm:space-y-0 transition-colors duration-300"
    >
      {/* Image */}
      <div className="flex-shrink-0 self-center sm:self-auto">
        <Image
          src={item.imageUrl}
          alt={item.name}
          width={80}
          height={80}
          className="w-20 h-20 object-cover rounded-lg"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://via.placeholder.com/80x80?text=No+Image';
          }}
        />
      </div>
      
      {/* Item Info */}
      <div className="flex-grow text-center sm:text-left">
        <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
          {item.name}
        </h3>
        <p className="text-orange-600 dark:text-orange-400 font-semibold text-sm sm:text-base">
          ${item.price.toFixed(2)}
        </p>
      </div>
      
      {/* Controls */}
      <div className="flex items-center justify-between sm:justify-end sm:space-x-4 w-full sm:w-auto">
        {/* Quantity Control */}
        <div className="flex items-center space-x-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => handleQuantityChange(item.quantity - 1)}
            className="w-8 h-8 sm:w-9 sm:h-9 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-full flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-200"
          >
            -
          </motion.button>
          
          <span className="w-8 text-center font-semibold text-gray-900 dark:text-gray-100">
            {item.quantity}
          </span>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => handleQuantityChange(item.quantity + 1)}
            className="w-8 h-8 sm:w-9 sm:h-9 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-full flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-200"
          >
            +
          </motion.button>
        </div>
        
        {/* Price */}
        <div className="text-right">
          <p className="text-sm sm:text-lg font-semibold text-gray-900 dark:text-gray-100">
            ${(item.price * item.quantity).toFixed(2)}
          </p>
        </div>
        
        {/* Remove Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleRemove}
          className="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors duration-200 ml-2"
        >
          🗑️
        </motion.button>
      </div>
    </motion.div>
  );
}
