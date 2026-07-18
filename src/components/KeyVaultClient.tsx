"use client";

import React, { useState } from "react";
import {
  KeyRound,
  ShieldCheck,
  Search,
  Copy,
  Check,
  Eye,
  EyeOff,
  Terminal,
  Code2,
  Sparkles,
  ExternalLink,
} from "lucide-react";

type OrderItem = {
  id: number;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  companyName?: string | null;
  totalAmount: number;
  finalAmount: number;
  createdAt: string;
  licenseKeys: {
    productName: string;
    tier: string;
    key: string;
    apiSecret: string;
  }[];
};

export function KeyVaultClient({ initialOrders }: { initialOrders: OrderItem[] }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [visibleSecrets, setVisibleSecrets] = useState<Record<string, boolean>>({});

  const toggleSecret = (id: string) => {
    setVisibleSecrets((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredOrders = initialOrders.filter((o) => {
    if (!searchTerm.trim()) return true;
    const q = searchTerm.toLowerCase().trim();
    return (
      o.orderNumber.toLowerCase().includes(q) ||
      o.customerEmail.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      o.licenseKeys.some(
        (lk) =>
          lk.productName.toLowerCase().includes(q) ||
          lk.key.toLowerCase().includes(q)
      )
    );
  });

  return (
    <div className="space-y-6">
      
      {/* Lookup Toolbar */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative flex-1 w-full">
          <input
            type="text"
            placeholder="Search by order number, license serial, or dev email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-slate-500 font-mono focus:outline-none focus:border-emerald-500"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950 px-3 py-2 rounded-xl border border-emerald-800/80 shrink-0">
          <ShieldCheck className="w-4 h-4" />
          <span>Active License Keys Vault</span>
        </div>
      </div>

      {/* Orders & License Cards Grid */}
      {filteredOrders.length === 0 ? (
        <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-12 text-center space-y-3 font-mono">
          <KeyRound className="w-8 h-8 text-slate-600 mx-auto" />
          <h3 className="text-base font-bold text-white">No License Keys Found</h3>
          <p className="text-xs text-slate-400">
            If you recently completed a checkout, keys will appear here or check your email inbox.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-lg"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3 text-xs font-mono">
                <div>
                  <span className="text-cyan-400 font-bold">{order.orderNumber}</span>
                  <span className="text-slate-500 ml-2">({order.customerEmail})</span>
                </div>
                <div className="text-slate-400">
                  Total: <span className="text-white font-bold">${(order.finalAmount / 100).toFixed(2)} USD</span>
                </div>
              </div>

              {/* License Keys */}
              <div className="space-y-3">
                {order.licenseKeys && order.licenseKeys.map((lk, idx) => {
                  const keyId = `${order.id}-${idx}`;
                  const isVisible = visibleSecrets[keyId];

                  return (
                    <div
                      key={idx}
                      className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3 font-mono text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Terminal className="w-4 h-4 text-cyan-400" />
                          <span className="font-bold text-white">{lk.productName}</span>
                          <span className="text-[10px] bg-cyan-950 border border-cyan-800 text-cyan-300 px-2 py-0.5 rounded">
                            {lk.tier}
                          </span>
                        </div>

                        <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                          <Sparkles className="w-3 h-3" /> Status: Operational
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                        {/* Key */}
                        <div>
                          <span className="text-[10px] text-slate-400 block mb-1">Software Serial Key:</span>
                          <div className="flex items-center justify-between bg-slate-900 border border-slate-800 p-2 rounded-lg text-cyan-300 font-bold">
                            <code className="text-xs">{lk.key}</code>
                            <button
                              onClick={() => handleCopy(lk.key, `key-${keyId}`)}
                              className="text-slate-400 hover:text-white p-1"
                            >
                              {copiedId === `key-${keyId}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </div>

                        {/* Secret */}
                        <div>
                          <span className="text-[10px] text-slate-400 block mb-1">API Secret Token:</span>
                          <div className="flex items-center justify-between bg-slate-900 border border-slate-800 p-2 rounded-lg text-emerald-300 font-bold">
                            <code className="text-xs">
                              {isVisible ? lk.apiSecret : `${lk.apiSecret.substring(0, 10)}••••••••••••••••`}
                            </code>
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => toggleSecret(keyId)}
                                className="text-slate-400 hover:text-white p-1"
                                title={isVisible ? "Hide API Secret" : "Reveal API Secret"}
                              >
                                {isVisible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                              </button>
                              <button
                                onClick={() => handleCopy(lk.apiSecret, `secret-${keyId}`)}
                                className="text-slate-400 hover:text-white p-1"
                              >
                                {copiedId === `secret-${keyId}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                              </button>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}
