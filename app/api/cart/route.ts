import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    await dbConnect();
    const session = await getSession();
    if (!session) return NextResponse.json({ cart: [] });

    const user = await User.findById(session.user.id).populate("cart.product");
    return NextResponse.json({ cart: user?.cart || [] });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await dbConnect();
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { cart } = await req.json();
    
    // Transform cart items to DB format (only IDs for product field)
    const dbCart = cart.map((item: any) => ({
      product: item._id,
      quantity: item.quantity,
      size: item.size,
      color: item.color
    }));

    await User.findByIdAndUpdate(session.user.id, { cart: dbCart });
    return NextResponse.json({ message: "Cart synced" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
