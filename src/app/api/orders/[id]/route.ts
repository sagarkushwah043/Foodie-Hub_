import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Order from '@/lib/models/Order';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const { id } = await params;
    const order = await Order.findById(id).lean() as Record<string, unknown>;
    
    if (!order) {
      return NextResponse.json(
        { error: 'Order not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      _id: String(order._id),
      tableNumber: order.tableNumber,
      items: order.items,
      totalAmount: order.totalAmount,
      status: order.status,
      createdAt: (order.createdAt as Date)?.toISOString?.() ?? null,
      updatedAt: (order.updatedAt as Date)?.toISOString?.() ?? null,
    });
  } catch (error) {
    console.error('Error fetching order:', error);
    return NextResponse.json(
      { error: 'Failed to fetch order' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const body = await request.json();
    const { id } = await params;
    
    const order = await Order.findByIdAndUpdate(
      id,
      body,
      { new: true, runValidators: true }
    ) as Record<string, unknown>;
    
    if (!order) {
      return NextResponse.json(
        { error: 'Order not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      _id: String(order._id),
      tableNumber: order.tableNumber,
      items: order.items,
      totalAmount: order.totalAmount,
      status: order.status,
      createdAt: (order.createdAt as Date)?.toISOString?.() ?? null,
      updatedAt: (order.updatedAt as Date)?.toISOString?.() ?? null,
    });
  } catch (error) {
    console.error('Error updating order:', error);
    return NextResponse.json(
      { error: 'Failed to update order' },
      { status: 500 }
    );
  }
}
