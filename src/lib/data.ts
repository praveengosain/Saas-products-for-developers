import { db } from "@/db";
import { products, categories, productLicenses, reviews, coupons, orders, orderItems } from "@/db/schema";
import { eq, like, and, gte, lte, sql, desc, asc, inArray } from "drizzle-orm";
import { seed } from "@/db/seed";

// Ensure seed has run before returning data
async function ensureSeeded() {
  try {
    const count = await db.select({ count: sql<number>`count(*)` }).from(categories);
    if (Number(count[0]?.count || 0) === 0) {
      await seed();
    }
  } catch (e) {
    console.error("Error checking database seed:", e);
  }
}

export async function getCategories() {
  await ensureSeeded();
  return db.select().from(categories);
}

export type ProductFilterParams = {
  categorySlug?: string;
  search?: string;
  sort?: "featured" | "price_asc" | "price_desc" | "rating" | "newest";
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  tag?: string;
};

export async function getProducts(params: ProductFilterParams = {}) {
  await ensureSeeded();

  const conditions = [eq(products.isAvailable, true)];

  // Category filter
  if (params.categorySlug && params.categorySlug !== "all") {
    const category = await db
      .select({ id: categories.id })
      .from(categories)
      .where(eq(categories.slug, params.categorySlug))
      .limit(1);

    if (category.length > 0) {
      conditions.push(eq(products.categoryId, category[0].id));
    }
  }

  // Price filter (in cents)
  if (params.minPrice !== undefined && params.minPrice > 0) {
    conditions.push(gte(products.price, params.minPrice * 100));
  }
  if (params.maxPrice !== undefined && params.maxPrice < 1000) {
    conditions.push(lte(products.price, params.maxPrice * 100));
  }

  // Rating filter
  if (params.minRating !== undefined && params.minRating > 0) {
    conditions.push(gte(products.rating, params.minRating.toString()));
  }

  // Search filter (matches name, shortDescription, tags)
  if (params.search && params.search.trim() !== "") {
    const query = `%${params.search.trim()}%`;
    conditions.push(
      sql`(${products.name} ILIKE ${query} OR ${products.shortDescription} ILIKE ${query} OR ${products.fullDescription} ILIKE ${query})`
    );
  }

  let queryBuilder = db
    .select({
      id: products.id,
      name: products.name,
      slug: products.slug,
      shortDescription: products.shortDescription,
      fullDescription: products.fullDescription,
      categoryId: products.categoryId,
      rating: products.rating,
      reviewCount: products.reviewCount,
      featured: products.featured,
      badge: products.badge,
      imageUrl: products.imageUrl,
      additionalImages: products.additionalImages,
      tags: products.tags,
      features: products.features,
      techStack: products.techStack,
      codeSnippets: products.codeSnippets,
      architectureDiagram: products.architectureDiagram,
      price: products.price,
      isAvailable: products.isAvailable,
      createdAt: products.createdAt,
    })
    .from(products)
    .where(and(...conditions));

  // Sorting
  switch (params.sort) {
    case "price_asc":
      queryBuilder = queryBuilder.orderBy(asc(products.price)) as typeof queryBuilder;
      break;
    case "price_desc":
      queryBuilder = queryBuilder.orderBy(desc(products.price)) as typeof queryBuilder;
      break;
    case "rating":
      queryBuilder = queryBuilder.orderBy(desc(products.rating)) as typeof queryBuilder;
      break;
    case "newest":
      queryBuilder = queryBuilder.orderBy(desc(products.createdAt)) as typeof queryBuilder;
      break;
    case "featured":
    default:
      queryBuilder = queryBuilder.orderBy(desc(products.featured), desc(products.rating)) as typeof queryBuilder;
      break;
  }

  let productList = await queryBuilder;

  // Filter by tag client-side if array match needed
  if (params.tag && params.tag !== "all") {
    const selectedTag = params.tag.toLowerCase();
    productList = productList.filter((p) =>
      p.tags.some((t) => t.toLowerCase() === selectedTag)
    );
  }

  return productList;
}

export async function getProductBySlug(slug: string) {
  await ensureSeeded();

  const result = await db
    .select()
    .from(products)
    .where(eq(products.slug, slug))
    .limit(1);

  if (result.length === 0) return null;

  const product = result[0];

  // Fetch category details
  let categoryName = "Software";
  if (product.categoryId) {
    const cat = await db.select().from(categories).where(eq(categories.id, product.categoryId)).limit(1);
    if (cat.length > 0) categoryName = cat[0].name;
  }

  // Fetch Licenses
  const licenses = await db
    .select()
    .from(productLicenses)
    .where(eq(productLicenses.productId, product.id));

  // Fetch Reviews
  const productReviews = await db
    .select()
    .from(reviews)
    .where(eq(reviews.productId, product.id))
    .orderBy(desc(reviews.createdAt));

  // Fetch Related Products (same category or top rated)
  const related = await db
    .select()
    .from(products)
    .where(sql`${products.id} != ${product.id}`)
    .limit(4);

  return {
    ...product,
    categoryName,
    licenses,
    reviews: productReviews,
    relatedProducts: related,
  };
}

export async function validateCouponCode(code: string) {
  await ensureSeeded();
  const found = await db
    .select()
    .from(coupons)
    .where(and(eq(coupons.code, code.toUpperCase().trim()), eq(coupons.isActive, true)))
    .limit(1);

  if (found.length === 0) {
    return { valid: false, message: "Invalid or expired promo code" };
  }

  return {
    valid: true,
    coupon: found[0],
    message: `Promo code '${found[0].code}' applied successfully!`,
  };
}
