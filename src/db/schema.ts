import { pgTable, serial, varchar, text, integer, boolean, timestamp, json, numeric } from "drizzle-orm/pg-core";

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  description: text("description").notNull(),
  icon: varchar("icon", { length: 100 }).notNull().default("code"),
});

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  shortDescription: text("short_description").notNull(),
  fullDescription: text("full_description").notNull(),
  categoryId: integer("category_id").references(() => categories.id, { onDelete: "cascade" }),
  rating: numeric("rating", { precision: 3, scale: 2 }).notNull().default("5.00"),
  reviewCount: integer("review_count").notNull().default(0),
  featured: boolean("featured").notNull().default(false),
  badge: varchar("badge", { length: 100 }), // e.g. "Trending", "Hot", "New Release", "Staff Pick"
  imageUrl: text("image_url").notNull(),
  additionalImages: json("additional_images").$type<string[]>().default([]),
  tags: json("tags").$type<string[]>().notNull().default([]), // e.g. ["TypeScript", "Rust", "Docker", "AWS"]
  features: json("features").$type<string[]>().notNull().default([]),
  techStack: json("tech_stack").$type<{ name: string; category: string }[]>().default([]),
  codeSnippets: json("code_snippets").$type<{ lang: string; title: string; code: string }[]>().default([]),
  architectureDiagram: text("architecture_diagram"),
  price: integer("price").notNull(), // starting price in cents (USD)
  isAvailable: boolean("is_available").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const productLicenses = pgTable("product_licenses", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").notNull().references(() => products.id, { onDelete: "cascade" }),
  tierName: varchar("tier_name", { length: 100 }).notNull(), // "Developer", "Team", "Enterprise"
  price: integer("price").notNull(), // price in cents
  billingCycle: varchar("billing_cycle", { length: 50 }).notNull().default("one_time"), // "one_time" | "monthly" | "yearly"
  popular: boolean("popular").notNull().default(false),
  featuresIncluded: json("features_included").$type<string[]>().notNull().default([]),
  maxSeats: integer("max_seats").default(1),
  apiLimit: varchar("api_limit", { length: 100 }).default("10,000 req/mo"),
});

export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").notNull().references(() => products.id, { onDelete: "cascade" }),
  authorName: varchar("author_name", { length: 255 }).notNull(),
  authorRole: varchar("author_role", { length: 255 }), // e.g. "Senior DevOps Engineer @ Vercel"
  company: varchar("company", { length: 255 }),
  rating: integer("rating").notNull(), // 1 to 5
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(),
  verifiedBuyer: boolean("verified_buyer").notNull().default(true),
  helpfulCount: integer("helpful_count").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const coupons = pgTable("coupons", {
  id: serial("id").primaryKey(),
  code: varchar("code", { length: 50 }).notNull().unique(),
  discountType: varchar("discount_type", { length: 20 }).notNull(), // "percent" or "fixed"
  discountValue: integer("discount_value").notNull(), // percent off or cents off
  minPurchase: integer("min_purchase").default(0),
  description: text("description"),
  isActive: boolean("is_active").notNull().default(true),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  orderNumber: varchar("order_number", { length: 50 }).notNull().unique(),
  customerName: varchar("customer_name", { length: 255 }).notNull(),
  customerEmail: varchar("customer_email", { length: 255 }).notNull(),
  companyName: varchar("company_name", { length: 255 }),
  vatNumber: varchar("vat_number", { length: 100 }),
  totalAmount: integer("total_amount").notNull(), // cents
  discountAmount: integer("discount_amount").notNull().default(0), // cents
  taxAmount: integer("tax_amount").notNull().default(0), // cents
  finalAmount: integer("final_amount").notNull(), // cents
  couponCode: varchar("coupon_code", { length: 50 }),
  paymentMethod: varchar("payment_method", { length: 50 }).notNull(), // "credit_card", "stripe", "github_pay", "crypto"
  status: varchar("status", { length: 50 }).notNull().default("completed"),
  licenseKeys: json("license_keys").$type<{ productName: string; tier: string; key: string; apiSecret: string }[]>().default([]),
  createdAt: timestamp("created_at").defaultNow(),
});

export const orderItems = pgTable("order_items", {
  id: serial("id").primaryKey(),
  orderId: integer("order_id").notNull().references(() => orders.id, { onDelete: "cascade" }),
  productId: integer("product_id").notNull().references(() => products.id),
  productName: varchar("product_name", { length: 255 }).notNull(),
  tierName: varchar("tier_name", { length: 100 }).notNull(),
  price: integer("price").notNull(), // cents
  quantity: integer("quantity").notNull().default(1),
});
