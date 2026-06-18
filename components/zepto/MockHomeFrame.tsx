"use client";

import Link from "next/link";
import { Search, ShoppingCart, ChevronDown, User } from "lucide-react";
import { LoginGate } from "./LoginGate";
import { useCart } from "@/lib/use-cart";

const CATEGORY_TABS = [
  { id: "all", label: "All", icon: "🏠" },
  { id: "cafe", label: "Cafe", icon: "☕" },
  { id: "home", label: "Home", icon: "🏡" },
  { id: "toys", label: "Toys", icon: "🧸" },
  { id: "fresh", label: "Fresh", icon: "🥬" },
  { id: "electronics", label: "Electronics", icon: "📱" },
  { id: "beauty", label: "Beauty", icon: "💄" },
  { id: "fashion", label: "Fashion", icon: "👗" },
];

export function MockHomeFrame({ children }: { children: React.ReactNode }) {
  const { totalItems } = useCart();

  return (
    <LoginGate>
      <div className="min-h-screen bg-zepto-surface pb-20">
        {/* === Top purple header === */}
        <header className="sticky top-0 z-20 bg-zepto-purple">
          {/* Row 1: Logo + Location + Login/Cart */}
          <div className="mx-auto max-w-5xl px-4 pt-3 pb-2 flex items-center gap-4">
            <h1 className="text-2xl font-extrabold tracking-tight shrink-0">
              <span className="text-white">zep</span>
              <span className="text-purple-300">to</span>
            </h1>

            <button
              type="button"
              className="flex items-center gap-1 text-sm text-purple-100 hover:text-white transition"
            >
              <span className="font-medium">Select Location</span>
              <ChevronDown size={14} />
            </button>

            <div className="ml-auto flex items-center gap-3">
              <button
                type="button"
                className="flex items-center gap-1.5 text-purple-100 hover:text-white transition"
                aria-label="Login"
              >
                <User size={18} />
                <span className="text-xs font-medium hidden sm:inline">
                  Login
                </span>
              </button>
              <Link
                href="/cart"
                className="relative flex items-center justify-center w-8 h-8 rounded-full bg-white/20 text-white"
                aria-label={`Cart, ${totalItems} item${totalItems !== 1 ? "s" : ""}`}
              >
                <ShoppingCart size={16} />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-yellow-400 text-zepto-purple text-[9px] font-black flex items-center justify-center">
                    {totalItems > 9 ? "9+" : totalItems}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Row 2: Search bar */}
          <div className="mx-auto max-w-5xl px-4 pb-3">
            <div className="flex items-center gap-2.5 rounded-xl bg-white px-4 py-2.5">
              <Search size={18} className="text-zepto-text-mute shrink-0" />
              <span className="text-sm text-zepto-text-mute">
                Search for &quot;ice cream&quot;
              </span>
            </div>
          </div>

          {/* Row 3: Category tabs */}
          <div className="bg-white border-b border-zepto-border">
            <div className="mx-auto max-w-5xl px-4">
              <div
                className="flex gap-1 overflow-x-auto scrollbar-hide"
                style={{ scrollbarWidth: "none" }}
              >
                {CATEGORY_TABS.map((tab, i) => (
                  <button
                    key={tab.id}
                    type="button"
                    className={`flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium whitespace-nowrap border-b-2 transition shrink-0 ${
                      i === 0
                        ? "text-zepto-accent border-zepto-accent"
                        : "text-zepto-text-sec border-transparent hover:text-zepto-text"
                    }`}
                  >
                    <span className="text-sm">{tab.icon}</span>
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </header>

        {/* === Main content === */}
        <main className="mx-auto max-w-5xl px-4 py-4 space-y-4">
          {children}
        </main>

        {/* === Footer === */}
        <footer className="fixed bottom-0 inset-x-0 bg-white border-t border-zepto-border z-10">
          <div className="mx-auto max-w-5xl px-4 py-2.5 text-[10px] text-zepto-text-mute text-center">
            Buildathon prototype — not affiliated with Zepto
          </div>
        </footer>
      </div>
    </LoginGate>
  );
}
