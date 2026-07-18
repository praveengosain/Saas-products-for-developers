"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import {
  X,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  Tag,
  Check,
  ShoppingBag,
  Code2,
  Sparkles,
} from "lucide-react";

export function SlideOutCart() {
  const {
    cart,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    subtotal,
    discountAmount,
    taxAmount,
    finalTotal,
    itemCount,
  } = useCart();

  const [couponCode, setCouponCode] = useState("");
  const [couponMsg, setCouponMsg] = useState<{ success: boolean; text: string } | null>(null);
  const [isApplying, setIsApplying] = useState(false);

  if (!isCartOpen) return null;

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    setIsApplying(true);
    setCouponMsg(null);
    const result = await applyCoupon(couponCode.trim());
    setIsApplying(false);

    setCouponMsg({ success: result.success, text: result.message });
    if (result.success) {
      setCouponCode("");
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop overlay */}
      <div
        onClick={closeCart}
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity animate-fade-in"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-slate-950 border-l border-slate-800 text-slate-100 flex flex-col shadow-2xl">
          
          {/* Cart Header */}
          <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-cyan-950 border border-cyan-800/60 rounded-lg text-cyan-400">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  Software License Cart
                  <span className="text-xs bg-cyan-950 text-cyan-400 border border-cyan-800/60 px-2 py-0.5 rounded-full font-mono font-normal">
                    {itemCount} {itemCount === 1 ? "item" : "items"}
                  </span>
                </h2>
                <p className="text-xs text-slate-400">Instant digital access upon purchase</p>
              </div>
            </div>
            <button
              onClick={closeCart}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items Scroll Container */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-600">
                  <Code2 className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-base font-medium text-white">Your SaaS cart is empty</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Explore our AI SDKs, Micro-SaaS Starters, and Dev Tools to jumpstart your build.
                  </p>
                </div>
                <Link
                  href="/products"
                  onClick={closeCart}
                  className="mt-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-xs rounded-lg transition-all shadow-md shadow-cyan-500/20"
                >
                  Browse Software Catalog
                </Link>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={`${item.productId}-${item.tierName}`}
                  className="bg-slate-900/70 border border-slate-800/80 rounded-xl p-3.5 flex gap-3 relative group hover:border-slate-700 transition-all"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.productName}
                    className="w-16 h-16 rounded-lg object-cover border border-slate-800 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={closeCart}
                        className="text-xs font-semibold text-white hover:text-cyan-400 transition-colors line-clamp-1"
                      >
                        {item.productName}
                      </Link>
                      <button
                        onClick={() => removeFromCart(item.productId, item.tierName)}
                        className="text-slate-500 hover:text-red-400 p-0.5 transition-colors"
                        title="Remove software license"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="mt-1 flex items-center gap-2">
                      <span className="text-[10px] font-mono font-medium px-2 py-0.5 bg-cyan-950/80 border border-cyan-800/60 text-cyan-300 rounded">
                        {item.tierName}
                      </span>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-md p-0.5">
                        <button
                          onClick={() => updateQuantity(item.productId, item.tierName, item.quantity - 1)}
                          className="w-5 h-5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-mono font-semibold px-2 text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.tierName, item.quantity + 1)}
                          className="w-5 h-5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="font-mono font-bold text-sm text-white">
                          ${((item.price * item.quantity) / 100).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Cart Footer & Summary */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-slate-800 bg-slate-900/60 space-y-4">
              
              {/* Promo / Coupon Box */}
              <div className="space-y-2">
                {appliedCoupon ? (
                  <div className="flex items-center justify-between bg-emerald-950/60 border border-emerald-800/80 rounded-lg px-3 py-2 text-xs">
                    <div className="flex items-center gap-2 text-emerald-300">
                      <Tag className="w-3.5 h-3.5" />
                      <span className="font-mono font-bold">{appliedCoupon.code}</span>
                      <span className="text-[10px] text-emerald-400 font-mono">
                        ({appliedCoupon.discountType === "percent" ? `${appliedCoupon.discountValue}% off` : `$${appliedCoupon.discountValue / 100} off`})
                      </span>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-slate-400 hover:text-red-400 text-xs font-medium"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <div className="relative flex-1">
                      <input
                        type="text"
                        placeholder="Promo Code (e.g. DEV20)"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg py-1.5 pl-8 pr-3 text-xs text-white placeholder-slate-500 font-mono focus:outline-none focus:border-cyan-500"
                      />
                      <Tag className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5" />
                    </div>
                    <button
                      type="submit"
                      disabled={isApplying || !couponCode.trim()}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-white text-xs font-medium rounded-lg transition-colors border border-slate-700"
                    >
                      {isApplying ? "..." : "Apply"}
                    </button>
                  </form>
                )}

                {couponMsg && (
                  <p className={`text-[11px] font-mono ${couponMsg.success ? "text-emerald-400" : "text-red-400"}`}>
                    {couponMsg.text}
                  </p>
                )}
              </div>

              {/* Breakdown Table */}
              <div className="space-y-1.5 text-xs text-slate-300 pt-2 border-t border-slate-800 font-mono">
                <div className="flex justify-between">
                  <span className="text-slate-400">Subtotal</span>
                  <span>${(subtotal / 100).toFixed(2)}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400 font-medium">
                    <span className="flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Discount
                    </span>
                    <span>-${(discountAmount / 100).toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span className="text-slate-400">Estimated Tax / Compliance (8%)</span>
                  <span>${(taxAmount / 100).toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-slate-800 font-sans">
                  <span>Total Due</span>
                  <span className="text-cyan-400 font-mono">${(finalTotal / 100).toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Action Button */}
              <Link
                href="/checkout"
                onClick={closeCart}
                className="w-full py-3 px-4 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/25 transition-all transform active:scale-[0.99]"
              >
                Checkout & Claim Licenses
                <ArrowRight className="w-4 h-4" />
              </Link>

              {/* Guarantees */}
              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Instant GitHub & API Keys</span>
                </div>
                <span className="text-slate-500">•</span>
                <span>14-Day Dev Guarantee</span>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
