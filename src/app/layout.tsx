import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";
import { SlideOutCart } from "@/components/SlideOutCart";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "PG Tech Tech | Developer SaaS, Vector Engines & Code Blueprint Store",
  description:
    "The premier developer storefront for high-performance vector databases, edge API gateways, Next.js micro-SaaS starters, and zero-trust security tools.",
  keywords: [
    "SaaS",
    "Developer Tools",
    "Vector Database",
    "Next.js Boilerplate",
    "API Gateway",
    "TypeScript",
    "Python SDK",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-slate-950 text-slate-100 antialiased font-sans selection:bg-cyan-500 selection:text-slate-950 min-h-screen flex flex-col justify-between">
        <CartProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <SlideOutCart />
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
