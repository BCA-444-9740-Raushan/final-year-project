import { auth } from "@/auth";
import connectDb from "@/lib/db";
import emitEventHandler from "@/lib/emitEventHandler";
import DeliveryAssignment from "@/models/deliveryAssignment.model";
import Order from "@/models/order.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDb();
    const session = await auth();
    const deliveryBoyId = session?.user?.id;
    if (!deliveryBoyId) {
      return NextResponse.json({ message: "unauthorize" }, { status: 401 });
    }

    const { orderId } = await req.json();
    if (!orderId) {
      return NextResponse.json({ message: "orderId not found" }, { status: 400 });
    }

    const assignment = await DeliveryAssignment.findOne({ order: orderId, status: "assigned" });
    if (!assignment || String(assignment.assignedTo) !== String(deliveryBoyId)) {
      return NextResponse.json({ message: "not assigned to this order" }, { status: 403 });
    }

    const order = await Order.findById(orderId);
    if (!order) {
      return NextResponse.json({ message: "order not found" }, { status: 404 });
    }

    order.status = "delivered";
    order.deliveryOtp = null;
    order.deliveryOtpVerification = true;
    order.deliveredAt = new Date();
    await order.save();

    assignment.status = "completed";
    assignment.assignedTo = null;
    await assignment.save();

    await emitEventHandler("order-status-update", { orderId: order._id, status: order.status });

    return NextResponse.json({ message: "Delivery successfully completed" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: `mark delivered error ${error}` }, { status: 500 });
  }
}

