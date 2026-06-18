"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Minus, Plus, Trash2, Zap } from "lucide-react";
import { useCart } from "@/lib/use-cart";
import { fireDiscountApplied } from "@/lib/use-confetti";
import type { ChallengeResult } from "@/lib/challenge-config";

const RESULT_KEY = "zepto-magic-moment-result";
const APPLIED_KEY = "zepto-discount-applied";

function readEarnedDiscount(): ChallengeResult | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(RESULT_KEY);
    return raw ? (JSON.parse(raw) as ChallengeResult) : null;
  } catch {
    return null;
  }
}

export function CartPage() {
  const { items, updateQuantity, removeItem, clearCart, subtotal, totalItems } =
    useCart();
  const [earnedResult, setEarnedResult] = useState<ChallengeResult | null>(null);
  const [discountApplied, setDiscountApplied] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    setEarnedResult(readEarnedDiscount());
    setDiscountApplied(localStorage.getItem(APPLIED_KEY) === "true");
  }, []);

  const discountAmount = discountApplied ? (earnedResult?.discount ?? 0) : 0;
  const finalTotal = Math.max(0, subtotal - discountAmount);

  const handleApplyDiscount = useCallback(() => {
    localStorage.setItem(APPLIED_KEY, "true");
    setDiscountApplied(true);
    fireDiscountApplied();
  }, []);

  const handlePlaceOrder = useCallback(() => {
    clearCart();
    localStorage.removeItem(RESULT_KEY);
    localStorage.removeItem(APPLIED_KEY);
    setEarnedResult(null);
    setDiscountApplied(false);
    setOrderPlaced(true);
  }, [clearCart]);

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4 px-6 text-center">
        <div className="text-5xl">🎉</div>
        <h1 className="text-xl font-bold text-zepto-text">Order Placed!</h1>
        <p className="text-sm text-zepto-text-sec">
          Your order is on its way in 10 minutes.
        </p>
        <Link
          href="/"
          className="mt-4 px-6 py-3 rounded-xl bg-zepto-purple text-white text-sm font-bold"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col max-w-sm mx-auto">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-zepto-purple px-4 py-3 flex items-center gap-3">
        <Link href="/" aria-label="Back">
          <ArrowLeft size={20} className="text-white" />
        </Link>
        <h1 className="text-white font-bold text-base flex-1">
          Your Cart
          {totalItems > 0 && (
            <span className="ml-2 text-white/60 font-normal text-sm">
              ({totalItems} item{totalItems !== 1 ? "s" : ""})
            </span>
          )}
        </h1>
      </header>

      <div className="flex-1 overflow-y-auto pb-32">
        {/* Empty state */}
        {items.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 gap-3 px-6 text-center">
            <p className="text-4xl">🛒</p>
            <p className="text-zepto-text font-semibold">Your cart is empty</p>
            <p className="text-sm text-zepto-text-sec">
              Add products from the home screen
            </p>
            <Link
              href="/"
              className="mt-2 px-5 py-2.5 rounded-xl bg-zepto-purple text-white text-sm font-bold"
            >
              Shop Now
            </Link>
          </div>
        )}

        {/* Cart items */}
        {items.length > 0 && (
          <ul className="divide-y divide-gray-100 bg-white mx-3 mt-3 rounded-xl overflow-hidden shadow-sm">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="flex items-center gap-3 p-3">
                <div className="relative w-12 h-12 flex-shrink-0">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain"
                    unoptimized
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-zepto-text truncate">
                    {product.name}
                  </p>
                  <p className="text-xs text-zepto-text-sec">{product.weight}</p>
                  <p className="text-sm font-bold text-zepto-text mt-0.5">
                    ₹{product.price * quantity}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => updateQuantity(product.id, quantity - 1)}
                    className="w-7 h-7 rounded-lg bg-zepto-purple text-white flex items-center justify-center"
                    aria-label="Decrease quantity"
                  >
                    {quantity === 1 ? <Trash2 size={12} /> : <Minus size={12} />}
                  </button>
                  <span className="text-sm font-bold w-4 text-center text-zepto-text">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(product.id, quantity + 1)}
                    className="w-7 h-7 rounded-lg bg-zepto-purple text-white flex items-center justify-center"
                    aria-label="Increase quantity"
                  >
                    <Plus size={12} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* Magic Moment discount section — shows regardless of cart state */}
        {earnedResult && (
          <div className="mx-3 mt-3 rounded-xl overflow-hidden shadow-sm">
            {!discountApplied ? (
              <div className="bg-gradient-to-r from-zepto-purple to-purple-500 p-4 flex items-center gap-3">
                <Zap size={20} className="text-yellow-300 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-white text-sm font-bold">
                    You earned ₹{earnedResult.discount} off!
                  </p>
                  <p className="text-white/70 text-xs">
                    Magic Moment reward — tap to apply
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleApplyDiscount}
                  disabled={items.length === 0}
                  className="px-3 py-1.5 rounded-lg bg-yellow-400 text-zepto-purple text-xs font-black uppercase tracking-wide active:scale-95 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {items.length === 0 ? "Add items first" : "Apply"}
                </button>
              </div>
            ) : (
              <div className="bg-green-50 border border-green-200 p-4 flex items-center gap-3">
                <span className="text-green-600 text-lg">✓</span>
                <p className="text-green-700 text-sm font-semibold">
                  ₹{earnedResult.discount} discount applied!
                </p>
              </div>
            )}
          </div>
        )}

        {/* No discount earned — nudge to try Magic Moment */}
        {!earnedResult && (
          <div className="mx-3 mt-3 rounded-xl bg-purple-50 border border-purple-100 p-3 flex items-center gap-2">
            <Zap size={16} className="text-zepto-purple flex-shrink-0" />
            <p className="text-xs text-zepto-text-sec flex-1">
              Try the Magic Moment challenge to unlock up to ₹100 off
            </p>
            <Link
              href="/"
              className="text-xs text-zepto-purple font-bold whitespace-nowrap"
            >
              Try it →
            </Link>
          </div>
        )}
      </div>

      {/* Sticky bottom summary + CTA */}
      {(items.length > 0 || discountApplied) && (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-sm bg-white border-t border-gray-100 shadow-lg px-4 py-4 space-y-2">
          <div className="flex justify-between text-sm text-zepto-text-sec">
            <span>Subtotal</span>
            <span
              className={
                discountApplied ? "line-through text-gray-400" : ""
              }
            >
              ₹{subtotal}
            </span>
          </div>
          {discountApplied && earnedResult && (
            <div className="flex justify-between text-sm text-green-600 font-medium">
              <span>Magic Moment Discount</span>
              <span>−₹{earnedResult.discount}</span>
            </div>
          )}
          <div className="flex justify-between text-base font-bold text-zepto-text">
            <span>Total</span>
            <span>₹{finalTotal}</span>
          </div>
          <button
            type="button"
            onClick={handlePlaceOrder}
            disabled={items.length === 0}
            className="w-full py-3 rounded-xl bg-zepto-purple text-white font-bold text-sm disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.98] transition"
          >
            Place Order →
          </button>
        </div>
      )}
    </div>
  );
}
