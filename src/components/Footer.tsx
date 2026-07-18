"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Terminal,
  ShieldCheck,
  Cpu,
  Zap,
  CheckCircle2,
  Lock,
  Mail,
  Code2,
} from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 font-sans text-sm pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 p-0.5 shadow-md">
                <div className="w-full h-full bg-slate-950 rounded-[7px] flex items-center justify-center">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                </div>
              </div>
              <span className="font-bold text-lg text-white tracking-tight">PG Tech Tech</span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              The elite storefront for high-performance SaaS engines, Vector DB SDKs, Edge Gateways, and production-tested micro-SaaS boilerplates built for engineering teams and ambitious developers.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <div className="px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-emerald-400 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                SOC-2 Type II Certified
              </div>
              <div className="px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-cyan-400 flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5" />
                OpenAPI 3.1 Ready
              </div>
            </div>
          </div>

          {/* Catalog Categories */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              SaaS Solutions
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/products?categorySlug=ai-llm-infrastructure" className="hover:text-cyan-400 transition-colors">
                  AI & Vector Scale DBs
                </Link>
              </li>
              <li>
                <Link href="/products?categorySlug=devtools-api-gateways" className="hover:text-cyan-400 transition-colors">
                  GraphQL & Edge Gateways
                </Link>
              </li>
              <li>
                <Link href="/products?categorySlug=cloud-devsecops" className="hover:text-cyan-400 transition-colors">
                  DevSecOps & Zero Trust
                </Link>
              </li>
              <li>
                <Link href="/products?categorySlug=microsaas-boilerplates" className="hover:text-cyan-400 transition-colors">
                  Next.js Micro-SaaS Starters
                </Link>
              </li>
              <li>
                <Link href="/products?categorySlug=data-telemetry" className="hover:text-cyan-400 transition-colors">
                  Telemetry & eBPF Tracing
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links & Vault */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Developer Hub
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/account/keys" className="hover:text-cyan-400 transition-colors">
                  License Key Vault
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-cyan-400 transition-colors">
                  Full SaaS Directory
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-cyan-400 transition-colors">
                  Streamlined Checkout
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Dev Digest
            </h3>
            <p className="text-xs text-slate-400">
              Get architecture blueprints & SaaS code drop alerts in your inbox.
            </p>

            {subscribed ? (
              <div className="p-2.5 bg-emerald-950/80 border border-emerald-800 rounded-lg text-emerald-300 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Subscribed! Check your inbox soon.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="dev@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 pl-8 pr-3 text-xs text-white placeholder-slate-500 font-mono focus:outline-none focus:border-cyan-500"
                  />
                  <Mail className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-3" />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 px-3 bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs rounded-lg transition-colors border border-slate-700 font-mono"
                >
                  Join Developer Digest
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Metadata & Stack Badges */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
          <p>© {new Date().getFullYear()} PG Tech Tech Inc. All software, trademarks, & blueprints reserved.</p>

          <div className="flex items-center gap-3 text-[11px]">
            <span className="flex items-center gap-1 text-slate-400">
              <Lock className="w-3 h-3 text-cyan-400" />
              256-bit TLS Encrypted
            </span>
            <span>•</span>
            <span className="text-slate-400">GitHub Enterprise Sync</span>
            <span>•</span>
            <span className="text-slate-400">14-Day Dev Guarantee</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
