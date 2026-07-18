import { db } from "@/db";
import { orders } from "@/db/schema";
import { desc } from "drizzle-orm";
import { KeyVaultClient } from "@/components/KeyVaultClient";

export const dynamic = "force-dynamic";

export default async function KeyVaultPage() {
  const recentOrders = await db.select().from(orders).orderBy(desc(orders.createdAt)).limit(10);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-emerald-400 mb-2">
          <span>Key Vault & API Access</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Developer License & API Token Vault
        </h1>
        <p className="text-sm text-slate-400 mt-1 max-w-2xl">
          Manage your active SaaS licenses, view seat counts, copy production API gateway secrets, and review software subscriptions.
        </p>
      </div>

      <KeyVaultClient initialOrders={recentOrders as any} />
    </main>
  );
}
