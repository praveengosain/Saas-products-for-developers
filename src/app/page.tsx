import { getProducts, getCategories } from "@/lib/data";
import { HomeHero } from "@/components/HomeHero";
import { ProductCard } from "@/components/ProductCard";
import Link from "next/link";
import {
  Cpu,
  Terminal,
  ShieldCheck,
  Rocket,
  Activity,
  ArrowRight,
  Zap,
  Star,
  CheckCircle2,
  Code2,
  Sparkles,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [featuredProducts, categories] = await Promise.all([
    getProducts({ sort: "featured" }),
    getCategories(),
  ]);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 space-y-16 pb-20">
      
      {/* 1. Hero Section with Live Terminal */}
      <HomeHero />

      {/* 2. Featured Category Pillars Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider block">
              Core Ecosystem Pillars
            </span>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              SaaS Solutions by Category
            </h2>
          </div>
          <Link
            href="/products"
            className="text-xs font-mono text-cyan-400 hover:underline flex items-center gap-1 font-semibold"
          >
            Explore All Categories <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?categorySlug=${cat.slug}`}
              className="bg-slate-900/60 border border-slate-800 hover:border-cyan-500/60 p-5 rounded-2xl transition-all duration-300 group hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-950/20 space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-cyan-950 border border-cyan-800/80 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                <Terminal className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Flagship Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Flagship Releases
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Featured SaaS Engines & SDKs
            </h2>
          </div>
          <Link
            href="/products"
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-cyan-300 text-xs font-mono font-bold rounded-xl flex items-center gap-2 transition-colors"
          >
            View Entire Directory <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.slice(0, 6).map((product) => (
            <ProductCard key={product.id} {...(product as any)} />
          ))}
        </div>
      </section>

      {/* 4. Architectural Specs & Code Guarantee Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-cyan-950/40 border border-cyan-800/50 rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 border border-cyan-800 text-cyan-300 text-xs font-mono">
                <ShieldCheck className="w-4 h-4" /> Production Architecture Standard
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                Built for High Throughput, Zero Lock-In, & Zero Latency
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Every software package on PG Tech Tech comes with verified source code repositories, white-label commercial licensing, Docker/Kubernetes helm values, and 24/7 API key key vault synchronization.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 font-mono text-xs">
                <div className="flex items-center gap-2 text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>100% Full Source Code Access</span>
                </div>
                <div className="flex items-center gap-2 text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Self-Hosted or Edge Managed</span>
                </div>
                <div className="flex items-center gap-2 text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Sub-millisecond P99 Performance</span>
                </div>
                <div className="flex items-center gap-2 text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Zero Vendor Lock-in White Label</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-4 font-mono text-xs">
              <div className="flex items-center justify-between text-cyan-400 border-b border-slate-800 pb-3 font-bold">
                <span className="flex items-center gap-1.5">
                  <Code2 className="w-4 h-4" /> Benchmark SLA Grid
                </span>
                <span className="text-emerald-400">99.99% Guaranteed</span>
              </div>

              <div className="space-y-2 text-slate-300">
                <div className="flex justify-between">
                  <span>Vector HNSW Search P99</span>
                  <span className="font-bold text-white">3.2 ms</span>
                </div>
                <div className="flex justify-between">
                  <span>LLM Gateway Router Overhead</span>
                  <span className="font-bold text-white">0.8 ms</span>
                </div>
                <div className="flex justify-between">
                  <span>Next.js App LightHouse Score</span>
                  <span className="font-bold text-emerald-400">99 / 100</span>
                </div>
                <div className="flex justify-between">
                  <span>Security Compliance Coverage</span>
                  <span className="font-bold text-white">SOC-2 Type II</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Enterprise Developer Reviews & Social Proof */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">
            Used by Lead Engineers Worldwide
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Loved by Developers Building Production SaaS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs text-slate-300 italic leading-relaxed">
              "VectorScale AI Engine gave our AI agents sub-5ms semantic memory lookup without needing expensive managed vector DB contracts. Code quality is top tier."
            </p>
            <div className="pt-3 border-t border-slate-800/80 font-mono text-xs">
              <span className="text-white font-bold block">Marcus Vance</span>
              <span className="text-[10px] text-slate-400">Staff Architect @ Datastream AI</span>
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs text-slate-300 italic leading-relaxed">
              "ShipFast SaaS starter saved us 3 full weeks of Stripe webhook and Next.js 15 auth setup. We launched our micro-SaaS in 48 hours."
            </p>
            <div className="pt-3 border-t border-slate-800/80 font-mono text-xs">
              <span className="text-white font-bold block">Elena Rostova</span>
              <span className="text-[10px] text-slate-400">Founder @ PromptForge</span>
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs text-slate-300 italic leading-relaxed">
              "VaultShield's SOC-2 auditor and secrets manager passed our security audit on the first try. Instant API key fulfillment right in the dashboard."
            </p>
            <div className="pt-3 border-t border-slate-800/80 font-mono text-xs">
              <span className="text-white font-bold block">David Kim</span>
              <span className="text-[10px] text-slate-400">VP Security @ CloudCore</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Licensing Policy FAQ */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Frequently Asked Licensing Questions
          </h2>
          <p className="text-xs text-slate-400">
            Everything you need to know about software licenses, repository access, and updates.
          </p>
        </div>

        <div className="space-y-3 font-mono text-xs">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-2">
            <h3 className="font-bold text-white text-sm">How do I get GitHub repository access after purchase?</h3>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              Upon checkout, your software license key and GitHub invite link are generated immediately. You can also access your tokens anytime in the Key Vault.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-2">
            <h3 className="font-bold text-white text-sm">Can I use the software for unlimited commercial client projects?</h3>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              Yes! The Team and Enterprise licenses grant complete white-label commercial usage, allowing you to build SaaS products or client solutions with zero additional royalties.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-2">
            <h3 className="font-bold text-white text-sm">What is your refund policy for developers?</h3>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              We offer a 14-day zero-friction developer refund policy. If the SDK or boilerplate does not meet your engineering requirements, contact support for a 100% refund.
            </p>
          </div>
        </div>
      </section>

    </main>
  );
}
