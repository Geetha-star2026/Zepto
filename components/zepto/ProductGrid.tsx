"use client";

import Image from "next/image";
import { Plus, Minus } from "lucide-react";
import { PRODUCTS } from "@/lib/products-data";
import { useCart } from "@/lib/use-cart";

export function ProductGrid() {
  const { items, addItem, updateQuantity } = useCart();

  const getQty = (productId: string) =>
    items.find((i) => i.product.id === productId)?.quantity ?? 0;

  return (
    <section className="px-4 pb-2">
      <h2 className="text-sm font-semibold text-zepto-text mb-3">
        Order Now
      </h2>
      <div className="grid grid-cols-4 gap-2">
        {PRODUCTS.map((product) => {
          const qty = getQty(product.id);
          return (
            <div
              key={product.id}
              className="flex flex-col items-center gap-1 bg-white rounded-xl p-2 shadow-sm border border-gray-100"
            >
              <div className="relative w-14 h-14">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain"
                  unoptimized
                />
              </div>
              <p className="text-[10px] text-zepto-text font-medium text-center leading-tight line-clamp-2">
                {product.name}
              </p>
              <p className="text-[10px] text-zepto-text-sec">
                {product.weight}
              </p>
              <p className="text-xs font-bold text-zepto-text">
                ₹{product.price}
              </p>
              {qty === 0 ? (
                <button
                  type="button"
                  onClick={() => addItem(product)}
                  className="w-full flex items-center justify-center gap-1 py-1 rounded-lg bg-zepto-purple text-white text-[10px] font-bold active:scale-95 transition"
                >
                  <Plus size={10} />
                  ADD
                </button>
              ) : (
                <div className="flex items-center gap-1 w-full justify-center">
                  <button
                    type="button"
                    onClick={() => updateQuantity(product.id, qty - 1)}
                    className="w-6 h-6 rounded-md bg-zepto-purple text-white flex items-center justify-center active:scale-95"
                  >
                    <Minus size={10} />
                  </button>
                  <span className="text-xs font-bold text-zepto-text w-4 text-center">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => addItem(product)}
                    className="w-6 h-6 rounded-md bg-zepto-purple text-white flex items-center justify-center active:scale-95"
                  >
                    <Plus size={10} />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
