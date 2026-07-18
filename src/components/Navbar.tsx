"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import {
  ShoppingBag,
  Search,
  Terminal,
  Code2,
  KeyRound,
  Sparkles,
  Menu,
  X,
  ShieldCheck,
  Zap,
} from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickSearch, setQuickSearch] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickSearch.trim()) {
      router.push(`/products?search=${encodeURIComponent(quickSearch.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-500 p-0.5 shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all duration-300">
                <div className="w-full h-full bg-slate-950 rounded-[7px] flex items-center justify-center">
                  <Terminal className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg tracking-tight text-white flex items-center gap-1">
                  PG Tech<span className="text-cyan-400 font-mono text-xs px-1.5 py-0.5 bg-cyan-950 border border-cyan-800/60 rounded">SaaS</span>
                </span>
                <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider hidden sm:block">
                  Developer Software Store
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1 pl-4 border-l border-slate-800">
              <Link
                href="/products"
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  pathname === "/products"
                    ? "text-cyan-400 bg-cyan-950/40 border border-cyan-800/40"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                Catalog & SaaS
              </Link>
              <Link
                href="/products?categorySlug=ai-llm-infrastructure"
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-1.5 ${
                  pathname.includes("ai-llm-infrastructure")
                    ? "text-cyan-400 bg-cyan-950/40 border border-cyan-800/40"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                AI SDKs
              </Link>
              <Link
                href="/products?categorySlug=microsaas-boilerplates"
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  pathname.includes("microsaas-boilerplates")
                    ? "text-cyan-400 bg-cyan-950/40 border border-cyan-800/40"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                Starters & Starters
              </Link>
              <Link
                href="/account/keys"
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-1.5 ${
                  pathname.startsWith("/account")
                    ? "text-cyan-400 bg-cyan-950/40 border border-cyan-800/40"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                <KeyRound className="w-3.5 h-3.5 text-emerald-400" />
                Key Vault
              </Link>
            </nav>
          </div>

          {/* Quick Search Input */}
          <form onSubmit={handleSearchSubmit} className="hidden lg:flex flex-1 max-w-sm relative">
            <input
              type="text"
              placeholder="Search vector DBs, Next.js starters, API gateways..."
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
              className="w-full bg-slate-900/90 border border-slate-800 rounded-lg py-1.5 pl-9 pr-8 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-mono"
            />
            <Search className="w-4 h-4 text-slate-500 absolute left-2.5 top-2" />
            {quickSearch && (
              <button
                type="button"
                onClick={() => setQuickSearch("")}
                className="absolute right-2.5 top-2 text-slate-500 hover:text-white text-xs"
              >
                ×
              </button>
            )}
          </form>

          {/* Actions: System Status & Cart Button */}
          <div className="flex items-center gap-3">
            <div className="hidden xl:flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-400 font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              APIs 100% Online
            </div>

            {/* Cart Slideout Trigger */}
            <button
              onClick={openCart}
              className="relative p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 hover:text-white transition-all flex items-center justify-center group"
              aria-label="View Cart"
            >
              <ShoppingBag className="w-5 h-5 group-hover:scale-105 transition-transform text-cyan-400" />
              {itemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold font-mono text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-slate-950 shadow-md animate-bounce-short">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-950 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3">
          <form onSubmit={handleSearchSubmit} className="relative mb-2">
            <input
              type="text"
              placeholder="Search dev tools & SaaS..."
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 pl-9 pr-4 text-xs text-slate-200 placeholder-slate-500 font-mono"
            />
            <Search className="w-4 h-4 text-slate-500 absolute left-2.5 top-2.5" />
          </form>
          <div className="flex flex-col gap-2">
            <Link
              href="/products"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md text-sm font-medium text-slate-200 hover:bg-slate-900"
            >
              All SaaS & Developer Tools
            </Link>
            <Link
              href="/products?categorySlug=ai-llm-infrastructure"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md text-sm font-medium text-slate-200 hover:bg-slate-900 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              AI & Vector Engines
            </Link>
            <Link
              href="/products?categorySlug=microsaas-boilerplates"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md text-sm font-medium text-slate-200 hover:bg-slate-900 flex items-center gap-2"
            >
              <Zap className="w-4 h-4 text-amber-400" />
              Micro-SaaS Boilerplates
            </Link>
            <Link
              href="/account/keys"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md text-sm font-medium text-slate-200 hover:bg-slate-900 flex items-center gap-2"
            >
              <KeyRound className="w-4 h-4 text-emerald-400" />
              My API License Vault
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
