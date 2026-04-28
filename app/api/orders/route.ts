import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Order from "@/models/Order";
import { getSession } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized. Please login to place an order." }, { status: 401 });
    }

    const body = await req.json();
    await dbConnect();

    // Ensure cart is not empty
    if (!body.orderItems || body.orderItems.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    const order = await Order.create({
      user: session.user.id,
      orderItems: body.orderItems.map((x: any) => {
        // Remove the original _id to let Mongoose generate a unique ID for each order item sub-document
        const { _id, ...rest } = x;
        return {
          ...rest,
          product: _id,
        };
      }),
      shippingAddress: body.shippingAddress,
      paymentMethod: body.paymentMethod,
      itemsPrice: body.itemsPrice,
      shippingPrice: body.shippingPrice,
      totalPrice: body.totalPrice,
      status: "pending",
      isPaid: false,
      isDelivered: false,
    });

    console.log("Order created successfully:", order._id);
    return NextResponse.json(order, { status: 201 });
  } catch (error: any) {
    console.error("ORDER_CREATE_ERROR:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    const orders = await Order.find({ user: session.user.id }).sort({ createdAt: -1 });
    return NextResponse.json(orders);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
