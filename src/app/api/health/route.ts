import { db } from "@/db";
import { sql } from "drizzle-orm";
import { seed } from "@/db/seed";

export const dynamic = "force-dynamic";

let isSeeded = false;

export async function GET() {
  try {
    await db.execute(sql`select 1`);
    
    if (!isSeeded) {
      try {
        await seed();
        isSeeded = true;
      } catch (err) {
        console.error("Auto-seed error:", err);
      }
    }

    return Response.json({ ok: true, seeded: isSeeded });
  } catch (error) {
    console.error("Health check failed:", error);
    return Response.json({ ok: false, error: String(error) }, { status: 500 });
  }
}
