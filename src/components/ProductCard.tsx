"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import {
  Star,
  Zap,
  Check,
  ShoppingBag,
  ArrowRight,
  Code2,
  Cpu,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export type ProductCardProps = {
  id: number;
  name: string;
  slug: string;
  shortDescription: string;
  badge?: string | null;
  imageUrl: string;
  rating: string | number;
  reviewCount: number;
  tags: string[];
  features?: string[];
  price: number; // cents
  featured?: boolean;
  viewMode?: "grid" | "list";
};

export function ProductCard({
  id,
  name,
  slug,
  shortDescription,
  badge,
  imageUrl,
  rating,
  reviewCount,
  tags,
  features,
  price,
  featured,
  viewMode = "grid",
}: ProductCardProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const formattedPrice = (price / 100).toFixed(2);
  const numRating = Number(rating);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    addToCart({
      productId: id,
      productName: name,
      slug,
      tierName: "Developer License",
      price,
      imageUrl,
      quantity: 1,
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (viewMode === "list") {
    return (
      <div className="bg-slate-900/60 border border-slate-800/80 hover:border-cyan-500/50 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-5 transition-all duration-300 group hover:shadow-xl hover:shadow-cyan-950/30">
        <div className="sm:w-56 h-40 sm:h-auto rounded-xl overflow-hidden relative border border-slate-800 shrink-0">
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {badge && (
            <span className="absolute top-2.5 left-2.5 bg-cyan-950/90 text-cyan-300 border border-cyan-700/60 font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full backdrop-blur-md">
              {badge}
            </span>
          )}
        </div>

        <div className="flex-1 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between gap-2">
              <Link href={`/products/${slug}`} className="group-hover:text-cyan-400 transition-colors">
                <h3 className="text-base font-bold text-white tracking-tight">{name}</h3>
              </Link>

              <div className="flex items-center gap-1 bg-slate-950 border border-slate-800/80 px-2 py-0.5 rounded-full text-xs font-mono text-amber-400">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="font-bold text-white">{numRating.toFixed(1)}</span>
                <span className="text-slate-500">({reviewCount})</span>
              </div>
            </div>

            <p className="text-xs text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
              {shortDescription}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mt-3">
              {tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 bg-slate-950/80 border border-slate-800/80 text-[10px] font-mono text-slate-300 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-800/60">
            <div>
              <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider">Starts at</span>
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-bold font-mono text-white">${formattedPrice}</span>
                <span className="text-xs text-slate-500 font-mono">USD</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href={`/products/${slug}`}
                className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-lg transition-colors border border-slate-700"
              >
                Inspect Specs
              </Link>
              <button
                onClick={handleQuickAdd}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 ${
                  added
                    ? "bg-emerald-600 text-white"
                    : "bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold shadow-lg shadow-cyan-500/20"
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-3.5 h-3.5" /> Quick License
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Standard Grid Mode
  return (
    <div className="bg-slate-900/60 border border-slate-800/80 hover:border-cyan-500/50 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 group hover:shadow-xl hover:shadow-cyan-950/20 hover:-translate-y-1">
      <div>
        {/* Image Box */}
        <div className="h-48 w-full relative overflow-hidden border-b border-slate-800/80 bg-slate-950">
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

          {/* Top Badges */}
          <div className="absolute top-3 left-3 right-3 flex justify-between items-center">
            {badge ? (
              <span className="bg-slate-950/90 border border-cyan-500/40 text-cyan-400 font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full backdrop-blur-md shadow-md">
                {badge}
              </span>
            ) : (
              <span />
            )}

            <div className="flex items-center gap-1 bg-slate-950/90 border border-slate-800 backdrop-blur-md px-2 py-0.5 rounded-full text-xs font-mono text-amber-400 shadow-md">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="font-bold text-white">{numRating.toFixed(1)}</span>
            </div>
          </div>

          {/* Tech Tag Overlay Pills */}
          <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1">
            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-slate-300 rounded backdrop-blur-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Info Box */}
        <div className="p-5 space-y-2.5">
          <Link href={`/products/${slug}`} className="block group-hover:text-cyan-400 transition-colors">
            <h3 className="text-base font-bold text-white tracking-tight line-clamp-1">{name}</h3>
          </Link>

          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
            {shortDescription}
          </p>

          {/* Bullet features */}
          {features && features.length > 0 && (
            <ul className="space-y-1 pt-1">
              {features.slice(0, 2).map((f, i) => (
                <li key={i} className="text-[11px] text-slate-300 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-cyan-400 shrink-0" />
                  <span className="line-clamp-1">{f}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Footer / CTA */}
      <div className="px-5 pb-5 pt-3 border-t border-slate-800/60 flex items-center justify-between">
        <div>
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Starts at</span>
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-bold font-mono text-white">${formattedPrice}</span>
            <span className="text-[10px] text-slate-500 font-mono">USD</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <Link
            href={`/products/${slug}`}
            className="p-2 bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg transition-colors border border-slate-700/80"
            title="View Architecture & Playground"
          >
            <Code2 className="w-4 h-4" />
          </Link>
          <button
            onClick={handleQuickAdd}
            className={`px-3 py-2 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 ${
              added
                ? "bg-emerald-600 text-white"
                : "bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold shadow-md shadow-cyan-500/20"
            }`}
          >
            {added ? (
              <>
                <Check className="w-3.5 h-3.5" /> Added
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" /> Buy License
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
