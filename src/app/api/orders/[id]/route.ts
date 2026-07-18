import { db } from "@/db";
import { orders, orderItems } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    let foundOrder;
    if (isNaN(Number(id))) {
      // search by orderNumber
      foundOrder = await db.select().from(orders).where(eq(orders.orderNumber, id)).limit(1);
    } else {
      foundOrder = await db.select().from(orders).where(eq(orders.id, Number(id))).limit(1);
    }

    if (foundOrder.length === 0) {
      return NextResponse.json({ success: false, message: "Order not found" }, { status: 404 });
    }

    const order = foundOrder[0];
    const items = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id));

    return NextResponse.json({ success: true, order, items });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error fetching order details" }, { status: 500 });
  }
}
