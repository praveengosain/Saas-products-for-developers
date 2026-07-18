import { getProducts, getCategories } from "@/lib/data";
import { CatalogView } from "@/components/CatalogView";

export const dynamic = "force-dynamic";

export default async function ProductsCatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedSearchParams = await searchParams;
  const categorySlug = (resolvedSearchParams.categorySlug as string) || "all";
  const search = (resolvedSearchParams.search as string) || "";

  const [products, categories] = await Promise.all([
    getProducts({ categorySlug, search }),
    getCategories(),
  ]);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-400 mb-2">
          <span>Catalog & License Directory</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Developer SaaS Products & Starters
        </h1>
        <p className="text-sm text-slate-400 mt-1 max-w-2xl">
          Explore production-certified cloud infrastructure blueprints, vector search databases, API gateways, and Next.js SaaS boilerplates.
        </p>
      </div>

      <CatalogView
        initialProducts={products as any}
        categories={categories}
        initialCategorySlug={categorySlug}
        initialSearch={search}
      />
    </main>
  );
}
