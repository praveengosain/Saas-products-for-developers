import { db } from "@/db";
import { orders, orderItems, coupons } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { NextResponse } from "next/server";

function generateLicenseKey(prefix: string) {
  const parts = Array.from({ length: 4 }, () =>
    Math.random().toString(36).substring(2, 6).toUpperCase()
  );
  return `${prefix.substring(0, 3).toUpperCase()}-${parts.join("-")}`;
}

function generateApiSecret() {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let secret = "pg_live_";
  for (let i = 0; i < 32; i++) {
    secret += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return secret;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      customerName,
      customerEmail,
      companyName,
      vatNumber,
      items, // Array of { productId, productName, tierName, price, quantity }
      couponCode,
      paymentMethod,
    } = body;

    if (!customerName || !customerEmail || !items || items.length === 0) {
      return NextResponse.json({ success: false, message: "Required order details missing" }, { status: 400 });
    }

    // Calculate subtotal
    const subtotal = items.reduce((sum: number, item: any) => sum + item.price * (item.quantity || 1), 0);

    // Coupon discount logic
    let discountAmount = 0;
    if (couponCode) {
      const foundCoupon = await db
        .select()
        .from(coupons)
        .where(and(eq(coupons.code, couponCode.toUpperCase().trim()), eq(coupons.isActive, true)))
        .limit(1);

      if (foundCoupon.length > 0) {
        const c = foundCoupon[0];
        if (c.discountType === "percent") {
          discountAmount = Math.round((subtotal * c.discountValue) / 100);
        } else if (c.discountType === "fixed") {
          discountAmount = Math.min(subtotal, c.discountValue);
        }
      }
    }

    const subtotalAfterDiscount = Math.max(0, subtotal - discountAmount);
    // 0% software export tax or standard 8% processing/VAT simulation
    const taxAmount = Math.round(subtotalAfterDiscount * 0.08);
    const finalAmount = subtotalAfterDiscount + taxAmount;

    // Generate keys for items
    const licenseKeys = items.map((item: any) => ({
      productName: item.productName,
      tier: item.tierName,
      key: generateLicenseKey(item.productName),
      apiSecret: generateApiSecret(),
    }));

    const orderNum = `ORD-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;

    // Insert Order
    const [insertedOrder] = await db
      .insert(orders)
      .values({
        orderNumber: orderNum,
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim(),
        companyName: companyName?.trim() || null,
        vatNumber: vatNumber?.trim() || null,
        totalAmount: subtotal,
        discountAmount,
        taxAmount,
        finalAmount,
        couponCode: couponCode ? couponCode.toUpperCase() : null,
        paymentMethod: paymentMethod || "credit_card",
        status: "completed",
        licenseKeys,
      })
      .returning();

    // Insert Order Items
    for (const item of items) {
      await db.insert(orderItems).values({
        orderId: insertedOrder.id,
        productId: Number(item.productId),
        productName: item.productName,
        tierName: item.tierName,
        price: item.price,
        quantity: item.quantity || 1,
      });
    }

    return NextResponse.json({
      success: true,
      orderNumber: insertedOrder.orderNumber,
      orderId: insertedOrder.id,
      finalAmount,
      licenseKeys,
    });
  } catch (error) {
    console.error("Checkout processing error:", error);
    return NextResponse.json({ success: false, message: "Failed to process checkout" }, { status: 500 });
  }
}
