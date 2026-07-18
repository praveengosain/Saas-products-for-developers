import { getProductBySlug } from "@/lib/data";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { notFound } from "next/navigation";

export const revalidate = 60; // 60s cache revalidation

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <ProductDetailClient product={product as any} />
    </main>
  );
}
