"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { ProductCard } from "@/components/ProductCard";
import {
  Star,
  Check,
  ShoppingBag,
  ShieldCheck,
  Zap,
  Copy,
  Terminal,
  Code2,
  Users,
  Building,
  Sparkles,
  Layers,
  ThumbsUp,
  MessageSquarePlus,
  X,
  Play,
  ArrowRight,
} from "lucide-react";

type ProductDetailProps = {
  product: {
    id: number;
    name: string;
    slug: string;
    shortDescription: string;
    fullDescription: string;
    categoryName: string;
    rating: string | number;
    reviewCount: number;
    badge?: string | null;
    imageUrl: string;
    additionalImages?: string[];
    tags: string[];
    features: string[];
    techStack?: { name: string; category: string }[];
    codeSnippets?: { lang: string; title: string; code: string }[];
    architectureDiagram?: string | null;
    price: number;
    licenses: {
      id: number;
      tierName: string;
      price: number;
      billingCycle: string;
      popular: boolean;
      featuresIncluded: string[];
      maxSeats: number;
      apiLimit: string;
    }[];
    reviews: {
      id: number;
      authorName: string;
      authorRole?: string;
      company?: string;
      rating: number;
      title: string;
      content: string;
      verifiedBuyer: boolean;
      helpfulCount: number;
      createdAt: string | Date;
    }[];
    relatedProducts: any[];
  };
};

export function ProductDetailClient({ product }: ProductDetailProps) {
  const { addToCart } = useCart();

  // Tier License State
  const licensesList = product.licenses && product.licenses.length > 0 ? product.licenses : [
    {
      id: 1,
      tierName: "Developer License",
      price: product.price,
      billingCycle: "one_time",
      popular: false,
      featuresIncluded: ["1 Developer Seat", "Full Code Access", "Standard Support"],
      maxSeats: 1,
      apiLimit: "10k req/mo",
    },
    {
      id: 2,
      tierName: "Team Edition",
      price: product.price * 3,
      billingCycle: "one_time",
      popular: true,
      featuresIncluded: ["10 Developer Seats", "Priority SLA", "Self-Hosted Docker Setup"],
      maxSeats: 10,
      apiLimit: "500k req/mo",
    },
    {
      id: 3,
      tierName: "Enterprise Unlimited",
      price: product.price * 8,
      billingCycle: "yearly",
      popular: false,
      featuresIncluded: ["Unlimited Seats", "White Label Rights", "Custom SSO & Support"],
      maxSeats: 999,
      apiLimit: "Unlimited",
    }
  ];

  const [selectedTier, setSelectedTier] = useState(
    licensesList.find((l) => l.popular) || licensesList[0]
  );
  const [selectedImage, setSelectedImage] = useState(product.imageUrl);
  const [activeSnippetIndex, setActiveSnippetIndex] = useState(0);
  const [copiedCode, setCopiedCode] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  // Review Modal State
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [revRating, setRevRating] = useState(5);
  const [revName, setRevName] = useState("");
  const [revRole, setRevRole] = useState("");
  const [revCompany, setRevCompany] = useState("");
  const [revTitle, setRevTitle] = useState("");
  const [revContent, setRevContent] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewSuccessMsg, setReviewSuccessMsg] = useState("");
  const [reviewsList, setReviewsList] = useState(product.reviews || []);

  const allImages = [product.imageUrl, ...(product.additionalImages || [])];
  const numRating = Number(product.rating);

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      productName: product.name,
      slug: product.slug,
      tierName: selectedTier.tierName,
      price: selectedTier.price,
      billingCycle: selectedTier.billingCycle,
      imageUrl: product.imageUrl,
      quantity: 1,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  const handleCopyCode = () => {
    if (product.codeSnippets && product.codeSnippets[activeSnippetIndex]) {
      navigator.clipboard.writeText(product.codeSnippets[activeSnippetIndex].code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName || !revTitle || !revContent) return;

    setSubmittingReview(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          authorName: revName,
          authorRole: revRole,
          company: revCompany,
          rating: revRating,
          title: revTitle,
          content: revContent,
        }),
      });

      const data = await res.json();
      setSubmittingReview(false);

      if (data.success) {
        setReviewsList([data.review, ...reviewsList]);
        setReviewSuccessMsg("Thank you! Your verified review is published.");
        setTimeout(() => {
          setReviewModalOpen(false);
          setReviewSuccessMsg("");
          setRevName("");
          setRevRole("");
          setRevCompany("");
          setRevTitle("");
          setRevContent("");
        }, 1500);
      }
    } catch (e) {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="space-y-12 pb-20">
      
      {/* Top Breadcrumb & Category */}
      <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
        <Link href="/" className="hover:text-white">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-white">Software Catalog</Link>
        <span>/</span>
        <span className="text-cyan-400 font-semibold">{product.categoryName}</span>
      </div>

      {/* Product Overview Header Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Image Gallery & Previews */}
        <div className="lg:col-span-6 space-y-4">
          <div className="h-80 sm:h-96 rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 relative">
            <img
              src={selectedImage}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 bg-cyan-950/90 text-cyan-300 border border-cyan-700/80 font-mono text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-md shadow-md">
                {product.badge}
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {allImages.length > 1 && (
            <div className="flex items-center gap-3">
              {allImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border transition-all ${
                    selectedImage === img
                      ? "border-cyan-400 ring-2 ring-cyan-500/30"
                      : "border-slate-800 opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="preview" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Architecture diagram alert box */}
          {product.architectureDiagram && (
            <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-xl font-mono text-xs space-y-2">
              <div className="flex items-center gap-2 text-cyan-400 font-bold">
                <Layers className="w-4 h-4" />
                <span>Architectural Flow Topology</span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                {product.architectureDiagram}
              </p>
            </div>
          )}
        </div>

        {/* Right Column: Title, Rating, Licensing Tier Selector & Instant Purchase */}
        <div className="lg:col-span-6 space-y-6">
          
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-cyan-300">
                {product.categoryName}
              </span>
              <span>•</span>
              <span className="text-emerald-400 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Instant Delivery
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {product.name}
            </h1>

            {/* Rating Stars */}
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(numRating) ? "fill-amber-400" : "text-slate-700"
                    }`}
                  />
                ))}
              </div>
              <span className="font-mono text-xs font-bold text-white">{numRating.toFixed(2)}</span>
              <span className="text-slate-500 text-xs font-mono">({product.reviewCount} verified reviews)</span>
            </div>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Tech Tag Pills */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300 rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Tiered License Cards Selector */}
          <div className="space-y-3 pt-2">
            <label className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider block">
              Select Commercial License Tier:
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {licensesList.map((tier) => {
                const isSelected = selectedTier.tierName === tier.tierName;
                return (
                  <div
                    key={tier.tierName}
                    onClick={() => setSelectedTier(tier)}
                    className={`cursor-pointer rounded-xl p-3.5 border transition-all relative flex flex-col justify-between ${
                      isSelected
                        ? "bg-cyan-950/40 border-cyan-400 shadow-lg shadow-cyan-500/20"
                        : "bg-slate-900/60 border-slate-800 hover:border-slate-700"
                    }`}
                  >
                    {tier.popular && (
                      <span className="absolute -top-2.5 right-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold font-mono text-[9px] uppercase px-2 py-0.5 rounded-full shadow-sm">
                        Popular Choice
                      </span>
                    )}

                    <div>
                      <span className="text-xs font-bold text-white block">{tier.tierName}</span>
                      <div className="mt-1 flex items-baseline gap-1">
                        <span className="text-lg font-bold font-mono text-cyan-400">
                          ${(tier.price / 100).toFixed(0)}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          {tier.billingCycle === "monthly" ? "/mo" : tier.billingCycle === "yearly" ? "/yr" : "one-time"}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1 font-mono">{tier.maxSeats} Dev Seat | {tier.apiLimit}</p>
                    </div>

                    <div className="mt-3 pt-2 border-t border-slate-800/80">
                      <div className="flex items-center gap-1 text-[11px] font-mono text-cyan-300">
                        {isSelected ? <Check className="w-3 h-3 text-cyan-400" /> : <div className="w-3 h-3 border border-slate-600 rounded-full" />}
                        <span>{isSelected ? "Selected" : "Select Tier"}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA Add to Cart Button */}
          <div className="pt-2 space-y-3">
            <button
              onClick={handleAddToCart}
              className={`w-full py-4 px-6 font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-xl transition-all ${
                addedToCart
                  ? "bg-emerald-600 text-white"
                  : "bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white shadow-cyan-500/25 active:scale-[0.99]"
              }`}
            >
              {addedToCart ? (
                <>
                  <Check className="w-5 h-5" /> Added to Slide-Out Cart!
                </>
              ) : (
                <>
                  <ShoppingBag className="w-5 h-5" /> Add {selectedTier.tierName} to Cart (${(selectedTier.price / 100).toFixed(2)})
                </>
              )}
            </button>

            <div className="flex items-center justify-around text-xs text-slate-400 font-mono pt-1">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> 100% GitHub Access
              </span>
              <span>•</span>
              <span>30-Day Money Back</span>
              <span>•</span>
              <span>Instant API Token</span>
            </div>
          </div>

        </div>
      </div>

      {/* Main Details Tabs: Code Snippet Playground & Feature Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8 border-t border-slate-800">
        
        {/* Detailed Full Description & Features list */}
        <div className="lg:col-span-7 space-y-8">
          
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
              <Zap className="w-5 h-5 text-cyan-400" />
              Technical Overview & Specifications
            </h2>
            <div className="text-sm text-slate-300 space-y-3 whitespace-pre-line leading-relaxed bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
              {product.fullDescription}
            </div>
          </div>

          {/* Key Features Included */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-white tracking-tight">Key Features & Capabilities</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {product.features.map((feat, idx) => (
                <div key={idx} className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-200 leading-snug">{feat}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Live Code Snippet Interactive Terminal Tab Box */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <Terminal className="w-5 h-5 text-cyan-400" />
            Live Code Snippets & SDKs
          </h2>

          {product.codeSnippets && product.codeSnippets.length > 0 ? (
            <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
              
              {/* Snippet Header Tabs */}
              <div className="bg-slate-900 p-2 border-b border-slate-800 flex items-center justify-between gap-2 overflow-x-auto">
                <div className="flex items-center gap-1">
                  {product.codeSnippets.map((snip, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveSnippetIndex(idx)}
                      className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-colors ${
                        activeSnippetIndex === idx
                          ? "bg-cyan-950 text-cyan-300 font-bold border border-cyan-800"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {snip.title}
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleCopyCode}
                  className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors border border-slate-700 shrink-0"
                  title="Copy Code"
                >
                  {copiedCode ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Code display */}
              <div className="p-4 overflow-x-auto font-mono text-xs text-slate-200 leading-relaxed bg-slate-950">
                <pre>
                  <code>{product.codeSnippets[activeSnippetIndex].code}</code>
                </pre>
              </div>

            </div>
          ) : (
            <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl font-mono text-xs text-slate-400">
              OpenAPI specs & full repository code available immediately after purchase.
            </div>
          )}

          {/* Tech Stack List */}
          {product.techStack && product.techStack.length > 0 && (
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 space-y-2">
              <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider block">
                Tech Stack Architecture:
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {product.techStack.map((ts, i) => (
                  <div key={i} className="flex justify-between p-2 bg-slate-950 rounded-lg border border-slate-800">
                    <span className="font-bold text-white">{ts.name}</span>
                    <span className="text-cyan-400 font-mono text-[10px]">{ts.category}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Customer Reviews & Submit Modal Section */}
      <div className="pt-10 border-t border-slate-800 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              Verified Developer Reviews
              <span className="text-xs bg-slate-900 border border-slate-800 font-mono text-slate-300 px-2.5 py-0.5 rounded-full">
                {reviewsList.length} total
              </span>
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Feedback from staff engineers, CTOs, and independent developers using {product.name}.
            </p>
          </div>

          <button
            onClick={() => setReviewModalOpen(true)}
            className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-cyan-300 hover:text-cyan-200 text-xs font-mono font-bold rounded-xl flex items-center gap-2 transition-all shadow-sm"
          >
            <MessageSquarePlus className="w-4 h-4 text-cyan-400" />
            Write a Developer Review
          </button>
        </div>

        {/* Reviews List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviewsList.map((rev) => (
            <div
              key={rev.id}
              className="bg-slate-900/70 border border-slate-800/80 rounded-2xl p-5 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < rev.rating ? "fill-amber-400" : "text-slate-700"
                        }`}
                      />
                    ))}
                  </div>

                  {rev.verifiedBuyer && (
                    <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded">
                      <ShieldCheck className="w-3 h-3" /> Verified Buyer
                    </span>
                  )}
                </div>

                <h3 className="text-sm font-bold text-white">{rev.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed italic">
                  "{rev.content}"
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
                <div>
                  <span className="text-white font-bold block">{rev.authorName}</span>
                  <span className="text-[10px] text-slate-400">{rev.authorRole || "Developer"} {rev.company ? `@ ${rev.company}` : ""}</span>
                </div>

                <button className="text-[11px] text-slate-500 hover:text-slate-300 flex items-center gap-1">
                  <ThumbsUp className="w-3 h-3" /> ({rev.helpfulCount})
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Write Review Modal Popup */}
      {reviewModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl max-w-lg w-full p-6 space-y-5 text-slate-100 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <MessageSquarePlus className="w-4 h-4 text-cyan-400" />
                Write Review for {product.name}
              </h3>
              <button
                onClick={() => setReviewModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {reviewSuccessMsg ? (
              <div className="p-4 bg-emerald-950 border border-emerald-800 rounded-xl text-emerald-300 text-xs font-mono flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" />
                {reviewSuccessMsg}
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="space-y-4 text-xs font-mono">
                
                {/* Rating Selection */}
                <div className="space-y-1">
                  <label className="text-slate-400 block">Rating (1 to 5 Stars):</label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setRevRating(star)}
                        className={`p-2 rounded-lg border ${
                          revRating >= star
                            ? "bg-amber-950 border-amber-700 text-amber-400"
                            : "bg-slate-900 border-slate-800 text-slate-600"
                        }`}
                      >
                        <Star className={`w-5 h-5 ${revRating >= star ? "fill-amber-400" : ""}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-400 block mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Rivera"
                      value={revName}
                      onChange={(e) => setRevName(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">Role / Job Title</label>
                    <input
                      type="text"
                      placeholder="e.g. Lead Engineer"
                      value={revRole}
                      onChange={(e) => setRevRole(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">Company (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. Vercel, Stripe, or Freelance"
                    value={revCompany}
                    onChange={(e) => setRevCompany(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white"
                  />
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">Review Headline *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Extremely fast setup and clean architecture"
                    value={revTitle}
                    onChange={(e) => setRevTitle(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white"
                  />
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">Review Content *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Share performance insights, integration steps, or features you love..."
                    value={revContent}
                    onChange={(e) => setRevContent(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submittingReview}
                  className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl transition-all shadow-md shadow-cyan-500/20"
                >
                  {submittingReview ? "Submitting..." : "Publish Review"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Related Products Grid */}
      {product.relatedProducts && product.relatedProducts.length > 0 && (
        <div className="pt-12 border-t border-slate-800 space-y-6">
          <h2 className="text-xl font-bold text-white tracking-tight">
            Related Developer SaaS Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {product.relatedProducts.map((rel) => (
              <ProductCard key={rel.id} {...rel} />
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
