'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Order } from '@/types';

interface OrderCardProps {
  order: Order;
  onStatusUpdate: () => void;
}

export default function OrderCard({ order, onStatusUpdate }: OrderCardProps) {
  const [isUpdating, setIsUpdating] = useState(false);
  const [showBill, setShowBill] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'preparing':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'served':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  const getNextStatus = (currentStatus: string) => {
    switch (currentStatus) {
      case 'pending':
        return 'preparing';
      case 'preparing':
        return 'served';
      default:
        return null;
    }
  };

  const handleStatusUpdate = async (newStatus: 'pending' | 'preparing' | 'served') => {
    setIsUpdating(true);
    try {
      const response = await fetch(`/api/orders/${order._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      if (response.ok) {
        onStatusUpdate();
      } else {
        const errorData = await response.json();
        console.error('Failed to update order status:', errorData);
        alert(`Failed: ${errorData.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error updating order status:', error);
      alert('Failed to update order status');
    } finally {
      setIsUpdating(false);
    }
  };

  const calculateBill = () => {
    const subtotal = order.totalAmount;
    const tax = subtotal * 0.08;
    const serviceCharge = subtotal * 0.10;
    const total = subtotal + tax + serviceCharge;
    return { subtotal, tax, serviceCharge, total };
  };

  const bill = calculateBill();

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-gray-900 rounded-xl shadow-md overflow-hidden transition-colors duration-300"
    >
      <div className="p-4 sm:p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4 gap-2">
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-gray-100">
              Table {order.tableNumber}
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
              Order #{order._id.slice(-6)}
            </p>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium capitalize ${getStatusColor(
              order.status
            )}`}
          >
            {order.status}
          </span>
        </div>

        {/* Items */}
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Items:
          </h4>
          <div className="space-y-1">
            {order.items.map((item, index) => (
              <div key={index} className="flex justify-between text-xs sm:text-sm">
                <span className="text-gray-600 dark:text-gray-400">
                  {item.name} × {item.quantity}
                </span>
                <span className="font-medium text-gray-900 dark:text-gray-100">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Total */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-3 mb-4">
          <div className="flex justify-between text-base sm:text-lg font-semibold">
            <span className="text-gray-900 dark:text-gray-100">Total:</span>
            <span className="text-orange-600 dark:text-orange-400">
              ${order.totalAmount.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-2">
          {getNextStatus(order.status) && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                handleStatusUpdate(
                  getNextStatus(order.status) as 'pending' | 'preparing' | 'served'
                )
              }
              disabled={isUpdating}
              className="flex-1 bg-orange-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-orange-700 dark:hover:bg-orange-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isUpdating ? 'Updating...' : `Mark as ${getNextStatus(order.status)}`}
            </motion.button>
          )}

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowBill(!showBill)}
            className="flex-1 bg-gray-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-gray-700 dark:hover:bg-gray-500 transition-colors duration-200"
          >
            {showBill ? 'Hide Bill' : 'View Bill'}
          </motion.button>
        </div>

        {/* Bill */}
        {showBill && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg text-xs sm:text-sm"
          >
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Bill Details:
            </h4>
            <div className="space-y-1">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>${bill.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (8%):</span>
                <span>${bill.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Service (10%):</span>
                <span>${bill.serviceCharge.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-semibold border-t pt-1">
                <span>Total:</span>
                <span>${bill.total.toFixed(2)}</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Footer */}
        <div className="mt-4 text-xs text-gray-500 dark:text-gray-400">
          Ordered: {new Date(order.createdAt).toLocaleString()}
        </div>
      </div>
    </motion.div>
  );
}
