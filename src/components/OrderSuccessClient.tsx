"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  KeyRound,
  Download,
  Terminal,
  ArrowRight,
  ShieldCheck,
  Code2,
  Copy,
  Check,
  Printer,
  Sparkles,
} from "lucide-react";

type OrderSuccessProps = {
  order: {
    id: number;
    orderNumber: string;
    customerName: string;
    customerEmail: string;
    companyName?: string | null;
    totalAmount: number;
    discountAmount: number;
    taxAmount: number;
    finalAmount: number;
    paymentMethod: string;
    createdAt: string;
    licenseKeys: {
      productName: string;
      tier: string;
      key: string;
      apiSecret: string;
    }[];
  };
  items: {
    id: number;
    productName: string;
    tierName: string;
    price: number;
    quantity: number;
  }[];
};

export function OrderSuccessClient({ order, items }: OrderSuccessProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Top Hero Card */}
      <div className="bg-slate-900/90 border border-emerald-500/40 rounded-3xl p-8 text-center space-y-4 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="w-16 h-16 rounded-2xl bg-emerald-950 border border-emerald-800 flex items-center justify-center text-emerald-400 mx-auto shadow-lg shadow-emerald-500/20">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-800/80">
            Payment Settled & Order Confirmed
          </span>
          <h1 className="text-3xl font-extrabold text-white mt-3">
            Thank You, {order.customerName}!
          </h1>
          <p className="text-xs text-slate-300 font-mono mt-1">
            Order Reference: <span className="text-cyan-400 font-bold">{order.orderNumber}</span> | Confirmation dispatched to <span className="text-white font-bold">{order.customerEmail}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono font-semibold rounded-xl border border-slate-700 flex items-center gap-2 transition-colors"
          >
            <Printer className="w-4 h-4 text-cyan-400" /> Print Order Invoice
          </button>
          <Link
            href="/account/keys"
            className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-2 shadow-md transition-all font-mono"
          >
            <KeyRound className="w-4 h-4" /> Go to License Vault
          </Link>
        </div>
      </div>

      {/* Generated License Keys & Secrets Section */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <KeyRound className="w-5 h-5 text-emerald-400" />
            <h2 className="text-lg font-bold text-white tracking-tight">Your Minted Software Licenses & API Tokens</h2>
          </div>
          <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded-lg border border-emerald-800/80">
            Active & Verified
          </span>
        </div>

        <div className="space-y-4">
          {order.licenseKeys && order.licenseKeys.length > 0 ? (
            order.licenseKeys.map((lk, idx) => (
              <div key={idx} className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-bold text-white">{lk.productName}</span>
                    <span className="ml-2 text-[10px] text-cyan-300 bg-cyan-950 border border-cyan-800 px-2 py-0.5 rounded">
                      {lk.tier}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-500">Node / CLI Token</span>
                </div>

                <div className="space-y-2 pt-1">
                  <div>
                    <span className="text-[10px] text-slate-400 block mb-1">Commercial Software Serial Key:</span>
                    <div className="flex items-center justify-between bg-slate-900 border border-slate-800 p-2.5 rounded-xl text-cyan-300 font-bold">
                      <code>{lk.key}</code>
                      <button
                        onClick={() => handleCopy(lk.key, `key-${idx}`)}
                        className="text-slate-400 hover:text-white p-1"
                        title="Copy Serial Key"
                      >
                        {copiedKey === `key-${idx}` ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 block mb-1">Production API Gateway Secret:</span>
                    <div className="flex items-center justify-between bg-slate-900 border border-slate-800 p-2.5 rounded-xl text-emerald-300 font-bold">
                      <code>{lk.apiSecret}</code>
                      <button
                        onClick={() => handleCopy(lk.apiSecret, `secret-${idx}`)}
                        className="text-slate-400 hover:text-white p-1"
                        title="Copy Secret Token"
                      >
                        {copiedKey === `secret-${idx}` ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            ))
          ) : (
            <div className="p-4 bg-slate-950 text-xs font-mono text-slate-400">
              License keys dispatched via email.
            </div>
          )}
        </div>
      </div>

      {/* Quickstart Command Box */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 space-y-3 font-mono text-xs">
        <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
          <Terminal className="w-4 h-4" />
          <span>Quickstart Execution snippet</span>
        </div>
        <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 text-slate-200">
          <code>export PG_TECH_LICENSE_KEY="{order.licenseKeys[0]?.key || "PG-KEY-SAMPLE"}"</code>
          <br />
          <code>npm install @pgtech/sdk</code>
        </div>
      </div>

      {/* Order Summary Details */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 font-mono text-xs">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-3">
          Billing & Receipt Items
        </h3>

        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between text-slate-300">
              <span>{item.productName} ({item.tierName} x{item.quantity})</span>
              <span className="font-bold text-white">${((item.price * item.quantity) / 100).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="pt-3 border-t border-slate-800 space-y-1 text-slate-400">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>${(order.totalAmount / 100).toFixed(2)}</span>
          </div>
          {order.discountAmount > 0 && (
            <div className="flex justify-between text-emerald-400">
              <span>Promo Discount</span>
              <span>-${(order.discountAmount / 100).toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span>VAT / Sales Tax (8%)</span>
            <span>${(order.taxAmount / 100).toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-slate-800 font-sans">
            <span>Total Paid</span>
            <span className="text-cyan-400 font-mono">${(order.finalAmount / 100).toFixed(2)} USD</span>
          </div>
        </div>
      </div>

    </div>
  );
}
