"use client";

import React from "react";
import Link from "next/link";
import { InteractiveCodeTerminal } from "./InteractiveCodeTerminal";
import {
  Sparkles,
  ShieldCheck,
  Zap,
  ArrowRight,
  KeyRound,
  Code2,
  Terminal,
  Cpu,
} from "lucide-react";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28 bg-slate-950 border-b border-slate-800">
      
      {/* Decorative Gradient Glow Backdrops */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-gradient-to-tr from-cyan-600/15 via-blue-600/10 to-indigo-600/10 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 -right-20 w-[400px] h-[400px] bg-cyan-500/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span>Next.js 15 + React 19 Engine Ready</span>
              <span className="text-slate-600">|</span>
              <span className="text-emerald-400 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> SOC-2 Ready
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              The SaaS & Dev Engine Store for <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400">Software Engineers</span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              Production-tested Vector Databases, AI Gateway Proxies, Zero-Trust Compliance Tools, and Next.js Micro-SaaS Starters. Instant API Key fulfillment, GitHub code access, and full white-label licenses.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <Link
                href="/products"
                className="py-3.5 px-6 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-xl shadow-cyan-500/20 transition-all transform active:scale-[0.98]"
              >
                <Terminal className="w-4 h-4" />
                Browse SaaS Catalog
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/account/keys"
                className="py-3.5 px-6 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 hover:text-white font-semibold text-sm rounded-xl flex items-center justify-center gap-2 transition-all font-mono"
              >
                <KeyRound className="w-4 h-4 text-emerald-400" />
                License Key Vault
              </Link>
            </div>

            {/* Metrics Counter Pill Grid */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800/80 font-mono text-xs">
              <div>
                <div className="text-lg sm:text-xl font-bold text-white">&lt; 5ms</div>
                <div className="text-slate-400 text-[11px]">P99 Vector QPS</div>
              </div>
              <div>
                <div className="text-lg sm:text-xl font-bold text-cyan-400">100%</div>
                <div className="text-slate-400 text-[11px]">Source Code Ownership</div>
              </div>
              <div>
                <div className="text-lg sm:text-xl font-bold text-emerald-400">50,000+</div>
                <div className="text-slate-400 text-[11px]">Active Dev Licenses</div>
              </div>
            </div>

          </div>

          {/* Right Column: Code Terminal Sandbox */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 px-1">
              <span className="flex items-center gap-1.5 text-cyan-400 font-semibold">
                <Code2 className="w-4 h-4" /> Interactive SDK Preview
              </span>
              <span className="text-slate-500">Live API Testbed</span>
            </div>

            <InteractiveCodeTerminal />

            <div className="p-3 bg-slate-900/60 border border-slate-800/80 rounded-xl flex items-center justify-between text-xs text-slate-400 font-mono">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Docker, K8s, Vercel & Edge native deployment</span>
              </div>
              <span className="text-emerald-400 font-bold">100% SLA Guarantee</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
