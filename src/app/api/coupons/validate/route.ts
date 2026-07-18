import { validateCouponCode } from "@/lib/data";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { code } = await req.json();
    if (!code) {
      return NextResponse.json({ valid: false, message: "Code is required" }, { status: 400 });
    }

    const result = await validateCouponCode(code);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ valid: false, message: "Server error checking promo code" }, { status: 500 });
  }
}
