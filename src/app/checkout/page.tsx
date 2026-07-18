"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import {
  CreditCard,
  ShieldCheck,
  Lock,
  Tag,
  CheckCircle2,
  ArrowLeft,
  Building,
  Mail,
  User,
  Sparkles,
  ShoppingBag,
  Cpu,
} from "lucide-react";

export default function CheckoutPage() {
  const router = useRouter();
  const {
    cart,
    subtotal,
    discountAmount,
    taxAmount,
    finalTotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    clearCart,
  } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [vatNumber, setVatNumber] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("credit_card");

  // Payment mock inputs
  const [cardNumber, setCardNumber] = useState("4242 •••• •••• 4242");
  const [cardExp, setCardExp] = useState("12/28");
  const [cardCvc, setCardCvc] = useState("123");

  const [couponInput, setCouponInput] = useState("");
  const [couponStatus, setCouponStatus] = useState<{ success: boolean; text: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleApplyPromo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = await applyCoupon(couponInput.trim());
    setCouponStatus({ success: res.success, text: res.message });
    if (res.success) setCouponInput("");
  };

  const handleProcessOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerEmail) {
      setErrorMsg("Please enter your name and developer email address.");
      return;
    }
    if (cart.length === 0) {
      setErrorMsg("Your cart is empty. Please add software licenses before checking out.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const payload = {
        customerName,
        customerEmail,
        companyName,
        vatNumber,
        items: cart,
        couponCode: appliedCoupon?.code,
        paymentMethod,
      };

      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      setIsSubmitting(false);

      if (data.success) {
        clearCart();
        router.push(`/checkout/success/${data.orderId}`);
      } else {
        setErrorMsg(data.message || "Checkout failed. Please check payment info.");
      }
    } catch (e) {
      setIsSubmitting(false);
      setErrorMsg("Network error processing order. Please try again.");
    }
  };

  if (cart.length === 0) {
    return (
      <main className="min-h-[80vh] bg-slate-950 text-slate-100 flex items-center justify-center p-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 max-w-md text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-cyan-950 border border-cyan-800 flex items-center justify-center text-cyan-400 mx-auto">
            <ShoppingBag className="w-7 h-7" />
          </div>
          <h1 className="text-xl font-bold text-white">Your Cart is Empty</h1>
          <p className="text-xs text-slate-400">
            You need to select a SaaS product or developer starter before proceeding to checkout.
          </p>
          <Link
            href="/products"
            className="inline-block px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl transition-all shadow-md shadow-cyan-500/20"
          >
            Browse Software Directory
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-8 border-b border-slate-800">
        <div>
          <Link
            href="/products"
            className="text-xs font-mono text-cyan-400 hover:underline flex items-center gap-1 mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Catalog
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Streamlined Software Checkout
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl">
          <Lock className="w-3.5 h-3.5 text-emerald-400" />
          <span>256-Bit SSL Encrypted</span>
        </div>
      </div>

      <form onSubmit={handleProcessOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8">
        
        {/* Left Column: Form Info */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Developer Details Section */}
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-white border-b border-slate-800 pb-3">
              <User className="w-4 h-4 text-cyan-400" />
              <span>1. License Holder & Company Details</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div>
                <label className="text-slate-400 block mb-1">Full Name *</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="e.g. Linus Torvalds"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 pl-9 pr-3 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500"
                  />
                  <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                </div>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Developer Email (For API Keys) *</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="dev@company.com"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 pl-9 pr-3 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500"
                  />
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                </div>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Company / Organization</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="e.g. Acme Cloud Systems"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 pl-9 pr-3 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500"
                  />
                  <Building className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                </div>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">VAT / Tax Registration ID</label>
                <input
                  type="text"
                  placeholder="e.g. US991823910"
                  value={vatNumber}
                  onChange={(e) => setVatNumber(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-white border-b border-slate-800 pb-3">
              <CreditCard className="w-4 h-4 text-cyan-400" />
              <span>2. Payment Sandbox Option</span>
            </div>

            {/* Payment Method Tabs */}
            <div className="grid grid-cols-3 gap-3 text-xs font-mono">
              <button
                type="button"
                onClick={() => setPaymentMethod("credit_card")}
                className={`p-3 rounded-xl border transition-all text-center space-y-1 ${
                  paymentMethod === "credit_card"
                    ? "bg-cyan-950/60 border-cyan-400 text-white font-bold"
                    : "bg-slate-950 border-slate-800 text-slate-400"
                }`}
              >
                <CreditCard className="w-4 h-4 mx-auto text-cyan-400" />
                <span className="block text-[11px]">Credit Card</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("github_pay")}
                className={`p-3 rounded-xl border transition-all text-center space-y-1 ${
                  paymentMethod === "github_pay"
                    ? "bg-cyan-950/60 border-cyan-400 text-white font-bold"
                    : "bg-slate-950 border-slate-800 text-slate-400"
                }`}
              >
                <Cpu className="w-4 h-4 mx-auto text-emerald-400" />
                <span className="block text-[11px]">GitHub Enterprise</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("crypto")}
                className={`p-3 rounded-xl border transition-all text-center space-y-1 ${
                  paymentMethod === "crypto"
                    ? "bg-cyan-950/60 border-cyan-400 text-white font-bold"
                    : "bg-slate-950 border-slate-800 text-slate-400"
                }`}
              >
                <Sparkles className="w-4 h-4 mx-auto text-amber-400" />
                <span className="block text-[11px]">USDC / Crypto</span>
              </button>
            </div>

            {/* Card Inputs Simulation */}
            {paymentMethod === "credit_card" && (
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3 font-mono text-xs">
                <div>
                  <label className="text-slate-400 block mb-1">Card Number (Demo Sandbox Mode)</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-400 block mb-1">Expires (MM/YY)</label>
                    <input
                      type="text"
                      value={cardExp}
                      onChange={(e) => setCardExp(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">CVC Code</label>
                    <input
                      type="text"
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white"
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === "github_pay" && (
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl text-xs font-mono text-slate-300">
                Purchase will be charged directly to your GitHub Organization Invoice. Automated repo invites dispatch immediately upon order execution.
              </div>
            )}

            {paymentMethod === "crypto" && (
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl text-xs font-mono text-slate-300">
                Instant zero-conf settlement via Solana USDC or Ethereum. License keys are minted directly on purchase.
              </div>
            )}

          </div>

          {errorMsg && (
            <div className="p-4 bg-rose-950/80 border border-rose-800 rounded-xl text-xs font-mono text-rose-300">
              {errorMsg}
            </div>
          )}

          {/* Submit Action */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 px-6 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-base rounded-xl flex items-center justify-center gap-2 shadow-xl shadow-cyan-500/25 transition-all transform active:scale-[0.99] disabled:opacity-50"
          >
            {isSubmitting ? (
              <span>Executing Order & Minting API Keys...</span>
            ) : (
              <>
                <ShieldCheck className="w-5 h-5 text-emerald-300" /> Complete Purchase & Claim Keys (${(finalTotal / 100).toFixed(2)})
              </>
            )}
          </button>

        </div>

        {/* Right Column: Cart Summary */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4 sticky top-24">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono border-b border-slate-800 pb-3 flex items-center justify-between">
              <span>Software Order Items</span>
              <span className="text-cyan-400 font-mono">({cart.length})</span>
            </h2>

            {/* Items List */}
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={`${item.productId}-${item.tierName}`} className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2.5">
                    <img src={item.imageUrl} alt={item.productName} className="w-10 h-10 rounded-lg object-cover border border-slate-800 shrink-0" />
                    <div>
                      <span className="font-bold text-white block">{item.productName}</span>
                      <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950 px-1.5 py-0.5 rounded border border-cyan-800/60">
                        {item.tierName} (x{item.quantity})
                      </span>
                    </div>
                  </div>
                  <span className="font-mono font-bold text-white">${((item.price * item.quantity) / 100).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Promo Code Box */}
            <div className="pt-3 border-t border-slate-800 space-y-2">
              {appliedCoupon ? (
                <div className="flex items-center justify-between bg-emerald-950/60 border border-emerald-800 rounded-lg p-2 text-xs font-mono">
                  <span className="text-emerald-300 font-bold">Promo: {appliedCoupon.code}</span>
                  <button type="button" onClick={removeCoupon} className="text-red-400 text-xs">Remove</button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Promo Code (DEV20)"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs font-mono text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-white font-mono text-xs rounded-lg border border-slate-700"
                  >
                    Apply
                  </button>
                </div>
              )}
              {couponStatus && (
                <p className={`text-[11px] font-mono ${couponStatus.success ? "text-emerald-400" : "text-rose-400"}`}>
                  {couponStatus.text}
                </p>
              )}
            </div>

            {/* Calculation Totals */}
            <div className="space-y-2 text-xs font-mono pt-3 border-t border-slate-800 text-slate-300">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${(subtotal / 100).toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Discount</span>
                  <span>-${(discountAmount / 100).toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Sales Tax / VAT (8%)</span>
                <span>${(taxAmount / 100).toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-slate-800 font-sans">
                <span>Total Amount</span>
                <span className="text-cyan-400 font-mono">${(finalTotal / 100).toFixed(2)} USD</span>
              </div>
            </div>

            <div className="pt-2 text-[11px] text-slate-400 font-mono space-y-1 bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="flex items-center gap-1.5 text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Instant License Key Generation</span>
              </div>
              <div>• 14-Day zero friction refund policy</div>
              <div>• Full source code repository invite</div>
            </div>

          </div>
        </div>

      </form>

    </main>
  );
}
