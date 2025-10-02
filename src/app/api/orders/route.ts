import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Order, { IOrder } from "@/lib/models/Order";

export async function GET() {
  try {
    await connectDB();

    // ✅ Tell Mongoose to return plain objects matching IOrder
    const orders = await Order.find().sort({ createdAt: -1 }).lean<IOrder[]>();

    const plain = orders.map((o) => ({
      ...o,
      _id: String(o._id),
      createdAt: o.createdAt instanceof Date ? o.createdAt.toISOString() : null,
      updatedAt: o.updatedAt instanceof Date ? o.updatedAt.toISOString() : null,
    }));

    return NextResponse.json(plain);
  } catch (error) {
    console.error("Error fetching orders:", error);
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    // ✅ request body should match order creation input, not full IOrder
    const body: {
      tableNumber: number;
      items: { itemId: string; name: string; price: number; quantity: number }[];
      totalAmount: number;
      status?: "pending" | "preparing" | "served";
    } = await request.json();

    // ✅ Create and save
    const order = new Order(body);
    await order.save();

    return NextResponse.json(
      {
        success: true,
        order: {
          _id: String(order._id),
          tableNumber: order.tableNumber,
          items: order.items,
          totalAmount: order.totalAmount,
          status: order.status,
          createdAt: order.createdAt instanceof Date ? order.createdAt.toISOString() : null,
          updatedAt: order.updatedAt instanceof Date ? order.updatedAt.toISOString() : null,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}
