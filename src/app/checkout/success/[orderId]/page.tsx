import { db } from "@/db";
import { orders, orderItems } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  CheckCircle2,
  KeyRound,
  Download,
  Terminal,
  ArrowRight,
  ShieldCheck,
  Code2,
  Copy,
  Sparkles,
} from "lucide-react";
import { OrderSuccessClient } from "@/components/OrderSuccessClient";

export const dynamic = "force-dynamic";

export default async function OrderSuccessPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;

  let foundOrders;
  if (!isNaN(Number(orderId))) {
    foundOrders = await db.select().from(orders).where(eq(orders.id, Number(orderId))).limit(1);
  } else {
    foundOrders = await db.select().from(orders).where(eq(orders.orderNumber, orderId)).limit(1);
  }

  if (foundOrders.length === 0) {
    notFound();
  }

  const order = foundOrders[0];
  const items = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id));

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <OrderSuccessClient order={order as any} items={items as any} />
    </main>
  );
}
