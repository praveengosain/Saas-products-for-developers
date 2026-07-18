"use client";

import React, { useState, useTransition } from "react";
import { ProductCard } from "./ProductCard";
import {
  Search,
  SlidersHorizontal,
  LayoutGrid,
  List,
  RotateCcw,
  Sparkles,
  Star,
  Check,
  Tag,
} from "lucide-react";

export type ProductItem = {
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
  price: number;
  featured?: boolean;
  categoryId?: number | null;
};

export type CategoryItem = {
  id: number;
  name: string;
  slug: string;
  description: string;
  icon: string;
};

type CatalogViewProps = {
  initialProducts: ProductItem[];
  categories: CategoryItem[];
  initialCategorySlug?: string;
  initialSearch?: string;
};

const ALL_TAGS = [
  "TypeScript",
  "Python",
  "Rust",
  "Go",
  "Next.js",
  "Docker",
  "Kubernetes",
  "AWS",
  "GraphQL",
  "Security",
  "Vector DB",
  "AI Proxy",
];

export function CatalogView({
  initialProducts,
  categories,
  initialCategorySlug = "all",
  initialSearch = "",
}: CatalogViewProps) {
  const [products, setProducts] = useState<ProductItem[]>(initialProducts);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategorySlug);
  const [searchTerm, setSearchTerm] = useState<string>(initialSearch);
  const [sortBy, setSortBy] = useState<string>("featured");
  const [selectedTag, setSelectedTag] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState<number>(150); // $150 max slider default
  const [minRating, setMinRating] = useState<number>(0);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [isPending, startTransition] = useTransition();

  // Client-side instant filtering & sorting over initialProducts
  const filteredProducts = products.filter((item) => {
    // Search query
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase().trim();
      const matchName = item.name.toLowerCase().includes(q);
      const matchDesc = item.shortDescription.toLowerCase().includes(q);
      const matchTag = item.tags.some((t) => t.toLowerCase().includes(q));
      if (!matchName && !matchDesc && !matchTag) return false;
    }

    // Category filter
    if (selectedCategory !== "all") {
      const cat = categories.find((c) => c.slug === selectedCategory);
      if (cat && item.categoryId !== cat.id) return false;
    }

    // Tag filter
    if (selectedTag !== "all") {
      if (!item.tags.some((t) => t.toLowerCase() === selectedTag.toLowerCase())) return false;
    }

    // Price filter (price is in cents)
    if (item.price / 100 > maxPrice) return false;

    // Rating filter
    if (Number(item.rating) < minRating) return false;

    return true;
  });

  // Sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price_asc") return a.price - b.price;
    if (sortBy === "price_desc") return b.price - a.price;
    if (sortBy === "rating") return Number(b.rating) - Number(a.rating);
    if (sortBy === "featured") {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return Number(b.rating) - Number(a.rating);
    }
    return b.id - a.id;
  });

  const resetFilters = () => {
    setSelectedCategory("all");
    setSearchTerm("");
    setSortBy("featured");
    setSelectedTag("all");
    setMaxPrice(200);
    setMinRating(0);
  };

  return (
    <div className="space-y-8">
      
      {/* Category Navigation Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-800">
        <button
          onClick={() => setSelectedCategory("all")}
          className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all shrink-0 border ${
            selectedCategory === "all"
              ? "bg-cyan-500 text-slate-950 border-cyan-400 shadow-lg shadow-cyan-500/20"
              : "bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white"
          }`}
        >
          All Software ({initialProducts.length})
        </button>

        {categories.map((cat) => {
          const count = initialProducts.filter((p) => p.categoryId === cat.id).length;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all shrink-0 border flex items-center gap-2 ${
                selectedCategory === cat.slug
                  ? "bg-cyan-500 text-slate-950 border-cyan-400 font-bold shadow-lg shadow-cyan-500/20"
                  : "bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white"
              }`}
            >
              <span>{cat.name}</span>
              <span className="opacity-60 text-[10px]">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Main Filter & Control Toolbar */}
      <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-4 space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          
          {/* Search Input */}
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Filter by name, vector DBs, Next.js, CLI..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-slate-500 font-mono focus:outline-none focus:border-cyan-500 transition-colors"
            />
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-white text-xs font-bold"
              >
                Clear
              </button>
            )}
          </div>

          {/* Quick Controls */}
          <div className="flex items-center gap-3 flex-wrap">
            
            {/* Sorting Selector */}
            <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-xl">
              <span className="text-[11px] font-mono text-slate-400">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-xs text-white font-mono focus:outline-none cursor-pointer"
              >
                <option value="featured" className="bg-slate-900 text-white">Featured & Rating</option>
                <option value="price_asc" className="bg-slate-900 text-white">Price: Low to High</option>
                <option value="price_desc" className="bg-slate-900 text-white">Price: High to Low</option>
                <option value="rating" className="bg-slate-900 text-white">Highest Rated</option>
              </select>
            </div>

            {/* Filter Toggle Drawer Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono font-medium border flex items-center gap-1.5 transition-colors ${
                showFilters || selectedTag !== "all" || minRating > 0 || maxPrice < 200
                  ? "bg-cyan-950 text-cyan-300 border-cyan-800"
                  : "bg-slate-950 text-slate-300 border-slate-800 hover:text-white"
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            {/* View Mode Toggle Button */}
            <div className="hidden sm:flex items-center bg-slate-950 border border-slate-800 rounded-xl p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === "grid" ? "bg-cyan-950 text-cyan-400" : "text-slate-500 hover:text-slate-300"
                }`}
                title="Grid View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === "list" ? "bg-cyan-950 text-cyan-400" : "text-slate-500 hover:text-slate-300"
                }`}
                title="List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

        {/* Expandable Filter Box */}
        {showFilters && (
          <div className="pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-6 animate-fade-in text-xs font-mono">
            
            {/* Tech Tag Pills */}
            <div className="space-y-2">
              <span className="text-slate-400 font-bold uppercase tracking-wider block">Tech Stack Tag</span>
              <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pr-1">
                <button
                  onClick={() => setSelectedTag("all")}
                  className={`px-2 py-1 rounded text-[10px] border ${
                    selectedTag === "all"
                      ? "bg-cyan-500 text-slate-950 font-bold border-cyan-400"
                      : "bg-slate-950 text-slate-400 border-slate-800 hover:text-white"
                  }`}
                >
                  All Tech
                </button>
                {ALL_TAGS.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={`px-2 py-1 rounded text-[10px] border ${
                      selectedTag === tag
                        ? "bg-cyan-500 text-slate-950 font-bold border-cyan-400"
                        : "bg-slate-950 text-slate-400 border-slate-800 hover:text-white"
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Max Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-slate-400">
                <span className="font-bold uppercase tracking-wider">Max Price Filter</span>
                <span className="text-white font-bold">${maxPrice} USD</span>
              </div>
              <input
                type="range"
                min="20"
                max="200"
                step="5"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-cyan-400 bg-slate-950 cursor-pointer h-1.5 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>$20</span>
                <span>$100</span>
                <span>$200+</span>
              </div>
            </div>

            {/* Min Rating Stars */}
            <div className="space-y-2">
              <span className="text-slate-400 font-bold uppercase tracking-wider block">Minimum Rating</span>
              <div className="flex items-center gap-2">
                {[0, 4.5, 4.8, 4.9].map((val) => (
                  <button
                    key={val}
                    onClick={() => setMinRating(val)}
                    className={`px-2.5 py-1 rounded border text-[11px] flex items-center gap-1 ${
                      minRating === val
                        ? "bg-amber-950 text-amber-300 border-amber-700 font-bold"
                        : "bg-slate-950 text-slate-400 border-slate-800 hover:text-white"
                    }`}
                  >
                    {val === 0 ? (
                      "Any"
                    ) : (
                      <>
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {val}+
                      </>
                    )}
                  </button>
                ))}
              </div>
              <button
                onClick={resetFilters}
                className="text-[11px] text-cyan-400 hover:underline flex items-center gap-1 pt-1"
              >
                <RotateCcw className="w-3 h-3" /> Reset all filters
              </button>
            </div>

          </div>
        )}
      </div>

      {/* Product Results Info */}
      <div className="flex items-center justify-between text-xs font-mono text-slate-400">
        <div>
          Showing <span className="text-white font-bold">{sortedProducts.length}</span> SaaS developer product{sortedProducts.length === 1 ? "" : "s"}
          {selectedCategory !== "all" && (
            <span> in <span className="text-cyan-400">{categories.find((c) => c.slug === selectedCategory)?.name}</span></span>
          )}
        </div>
        {(selectedTag !== "all" || searchTerm || minRating > 0 || maxPrice < 200) && (
          <button
            onClick={resetFilters}
            className="text-cyan-400 hover:underline flex items-center gap-1"
          >
            Clear active filters
          </button>
        )}
      </div>

      {/* Grid Display */}
      {sortedProducts.length === 0 ? (
        <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">No software matched your current filters</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
              Try broadening your search term, adjusting the price slider, or selecting a different tech stack category.
            </p>
          </div>
          <button
            onClick={resetFilters}
            className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl transition-all shadow-md shadow-cyan-500/20"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedProducts.map((p) => (
            <ProductCard key={p.id} {...p} viewMode="grid" />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {sortedProducts.map((p) => (
            <ProductCard key={p.id} {...p} viewMode="list" />
          ))}
        </div>
      )}

    </div>
  );
}
