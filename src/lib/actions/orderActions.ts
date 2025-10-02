'use server';

import connectDB from '@/lib/mongodb';
import Order from '@/lib/models/Order';
import { OrderItem } from '@/types';

export async function placeOrder(
  tableNumber: number,
  items: OrderItem[],
  totalAmount: number
) {
  try {
    await connectDB();
    
    const order = new Order({
      tableNumber,
      items,
      totalAmount,
      status: 'pending'
    });
    
    await order.save();
    // Return only serializable primitives
    return { success: true, orderId: String(order._id) };
  } catch (error) {
    console.error('Error placing order:', error);
    return { success: false, error: 'Failed to place order' };
  }
}

export async function updateOrderStatus(
  orderId: string,
  status: 'pending' | 'preparing' | 'served'
) {
  try {
    await connectDB();
    
    const order = await Order.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );
    
    if (!order) {
      return { success: false, error: 'Order not found' };
    }
    // Return a plain serializable object
    return { success: true, order: {
      _id: String(order._id),
      tableNumber: order.tableNumber,
      items: order.items,
      totalAmount: order.totalAmount,
      status: order.status,
      createdAt: order.createdAt?.toISOString?.() ?? null,
      updatedAt: order.updatedAt?.toISOString?.() ?? null,
    }};
  } catch (error) {
    console.error('Error updating order status:', error);
    return { success: false, error: 'Failed to update order status' };
  }
}
