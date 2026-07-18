import { db } from "@/db";
import { reviews, products } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { productId, authorName, authorRole, company, rating, title, content } = body;

    if (!productId || !authorName || !rating || !title || !content) {
      return NextResponse.json({ success: false, message: "Missing required fields" }, { status: 400 });
    }

    const numRating = Number(rating);
    if (numRating < 1 || numRating > 5) {
      return NextResponse.json({ success: false, message: "Rating must be between 1 and 5" }, { status: 400 });
    }

    // Insert new review
    const [newReview] = await db
      .insert(reviews)
      .values({
        productId: Number(productId),
        authorName: authorName.trim(),
        authorRole: authorRole?.trim() || "Software Engineer",
        company: company?.trim() || "Independent Developer",
        rating: numRating,
        title: title.trim(),
        content: content.trim(),
        verifiedBuyer: true,
        helpfulCount: 0,
      })
      .returning();

    // Recalculate average rating & total count for product
    const allProductReviews = await db
      .select({ rating: reviews.rating })
      .from(reviews)
      .where(eq(reviews.productId, Number(productId)));

    const totalCount = allProductReviews.length;
    const avgRating = (
      allProductReviews.reduce((acc, curr) => acc + curr.rating, 0) / totalCount
    ).toFixed(2);

    await db
      .update(products)
      .set({
        reviewCount: totalCount,
        rating: avgRating,
      })
      .where(eq(products.id, Number(productId)));

    return NextResponse.json({ success: true, review: newReview, avgRating, totalCount });
  } catch (error) {
    console.error("Error submitting review:", error);
    return NextResponse.json({ success: false, message: "Failed to submit review" }, { status: 500 });
  }
}
