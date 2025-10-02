import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Admin from "@/lib/models/Admin";

export async function GET() {
  try {
    await connectDB();

    // Check if admin already exists
    const existing = await Admin.findOne({ email: "admin@foodie" });
    if (existing) {
      return NextResponse.json({ message: "Admin already exists ✅" });
    }

    // Create new admin (password will be hashed by schema pre-save hook)
    await Admin.create({
      email: "admin@foodie",
      password: "foodie123",
      name: "Foodie Hub Admin",
    });

    return NextResponse.json({ message: "Admin seeded ✅" });
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
}
