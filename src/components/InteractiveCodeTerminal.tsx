"use client";

import React, { useState } from "react";
import { Copy, Check, Terminal, Play, Sparkles } from "lucide-react";

const SNIPPETS = [
  {
    id: "vector",
    label: "VectorScale AI",
    lang: "typescript",
    filename: "ai-search.ts",
    code: `import { VectorScale } from '@vectorscale/sdk';

const vs = new VectorScale({ apiKey: process.env.VECTORSCALE_KEY });

// Query 10M vectors with sub-5ms P99 latency
const results = await vs.index('documents').query({
  text: "How to deploy Kubernetes secrets with VaultShield?",
  hybridAlpha: 0.75,
  topK: 3
});

console.log('Top Match Score:', results.matches[0].score);`,
    response: `✓ Index 'documents' queried in 3.2ms
Match 1: doc_881a (Score: 0.984) - VaultShield Deployment Guide
Match 2: doc_330f (Score: 0.921) - Zero-Trust K8s Helm Values`
  },
  {
    id: "llm",
    label: "LLM Gateway Proxy",
    lang: "typescript",
    filename: "gateway-proxy.ts",
    code: `import OpenAI from 'openai';

// Redirect OpenAI traffic to PG Gateway with multi-model auto-failover
const client = new OpenAI({
  baseURL: 'https://gateway.pgtech.io/v1',
  apiKey: process.env.PG_GATEWAY_TOKEN
});

const response = await client.chat.completions.create({
  model: 'auto-smart-route', // Auto-routes to lowest cost/latency model
  messages: [{ role: 'user', content: 'Synthesize eBPF tracing specs' }]
});`,
    response: `✓ Routed via Claude 3.5 Sonnet (Fallback ready)
Tokens: 142 prompt, 380 completion | Cost: $0.0012 | Latency: 210ms`
  },
  {
    id: "starter",
    label: "ShipFast Next.js 15",
    lang: "typescript",
    filename: "billing-action.ts",
    code: `import { createCheckoutSession } from "@/lib/stripe";

export async function upgradeToTeamTier(userId: string) {
  const session = await createCheckoutSession({
    userId,
    priceId: 'price_team_monthly',
    successUrl: '/dashboard?upgraded=true'
  });

  return { url: session.url };
}`,
    response: `✓ Webhook signed & verified
✓ User mapped to 'Team Edition'
✓ License keys dispatched to Vault in 12ms`
  }
];

export function InteractiveCodeTerminal() {
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [showOutput, setShowOutput] = useState(false);

  const activeSnippet = SNIPPETS[activeTab];

  const handleCopy = () => {
    navigator.clipboard.writeText(activeSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRun = () => {
    setIsRunning(true);
    setShowOutput(false);
    setTimeout(() => {
      setIsRunning(false);
      setShowOutput(true);
    }, 600);
  };

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl shadow-cyan-950/40">
      
      {/* Terminal Bar */}
      <div className="bg-slate-900/90 px-4 py-3 border-b border-slate-800 flex items-center justify-between gap-4">
        
        {/* Left Dots & Window Title */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-rose-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>
          <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400 pl-2 border-l border-slate-800">
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            <span>{activeSnippet.filename}</span>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="hidden sm:flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
          {SNIPPETS.map((snip, idx) => (
            <button
              key={snip.id}
              onClick={() => {
                setActiveTab(idx);
                setShowOutput(false);
              }}
              className={`px-2.5 py-1 text-xs font-mono rounded-md transition-all ${
                activeTab === idx
                  ? "bg-cyan-950 text-cyan-300 border border-cyan-800/80 font-semibold"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
              }`}
            >
              {snip.label}
            </button>
          ))}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleRun}
            disabled={isRunning}
            className="px-2.5 py-1 bg-emerald-950 hover:bg-emerald-900 text-emerald-300 border border-emerald-800 text-xs font-mono rounded-md transition-all flex items-center gap-1 font-semibold"
          >
            <Play className="w-3 h-3 fill-emerald-300" />
            {isRunning ? "Running..." : "Run SDK"}
          </button>

          <button
            onClick={handleCopy}
            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-md transition-colors border border-slate-700"
            title="Copy Code"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Code Area */}
      <div className="p-5 overflow-x-auto font-mono text-xs text-slate-200 leading-relaxed bg-slate-950 relative min-h-[220px]">
        <pre>
          <code>{activeSnippet.code}</code>
        </pre>

        {/* Simulated Execution Output Console */}
        {showOutput && (
          <div className="mt-4 p-3 bg-slate-900/90 border border-emerald-500/40 rounded-lg text-xs font-mono text-emerald-400 animate-fade-in">
            <div className="flex items-center gap-1.5 text-[10px] text-slate-400 uppercase tracking-wider mb-1 border-b border-slate-800 pb-1">
              <Sparkles className="w-3 h-3 text-emerald-400" /> Output Stream
            </div>
            {activeSnippet.response}
          </div>
        )}
      </div>

    </div>
  );
}
