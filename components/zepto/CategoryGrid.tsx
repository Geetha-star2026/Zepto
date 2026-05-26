"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

const CATEGORIES = [
  { label: "Fruits &\nVegetables", image: "/categories/fruits-vegetables.jpg" },
  { label: "Dairy, Bread\n& Eggs", image: "/categories/dairy-bread-eggs.jpg" },
  { label: "Atta, Rice,\nOil & Dals", image: "/categories/atta-rice-oil.jpg" },
  { label: "Meat, Fish\n& Eggs", image: "/categories/meat-fish-eggs.jpg" },
  { label: "Masala &\nDry Fruits", image: "/categories/masala-dry-fruits.jpg" },
  { label: "Breakfast &\nSauces", image: "/categories/breakfast-sauces.jpg" },
  { label: "Packaged\nFood", image: "/categories/packaged-food.jpg" },
  { label: "Zepto\nCafe", image: "/categories/zepto-cafe.jpg" },
  { label: "Tea, Coffee\n& More", image: "/categories/tea-coffee.jpg" },
  { label: "Ice Creams\n& More", image: "/categories/ice-creams.jpg" },
  { label: "Frozen\nFood", image: "/categories/frozen-food.jpg" },
];

function CategoryTile({ label, image }: { label: string; image: string }) {
  return (
    <button
      type="button"
      className="flex flex-col items-center gap-2 shrink-0"
      style={{ width: 110 }}
    >
      <div className="w-[100px] h-[100px] rounded-2xl bg-zepto-surface overflow-hidden">
        <Image
          src={image}
          alt={label.replace("\n", " ")}
          width={100}
          height={100}
          className="w-full h-full object-cover"
        />
      </div>
      <span className="text-[12px] leading-[1.25] text-center text-zepto-text font-semibold whitespace-pre-line">
        {label}
      </span>
    </button>
  );
}

export function CategoryGrid() {
  const scrollRef = React.useRef<HTMLDivElement>(null);

  return (
    <div className="relative bg-white rounded-2xl py-4">
      <div className="relative">
        <div
          ref={scrollRef}
          className="flex gap-1 overflow-x-auto scrollbar-hide px-3 pb-1"
          style={{ scrollbarWidth: "none" }}
        >
          {CATEGORIES.map((cat) => (
            <CategoryTile
              key={cat.label}
              label={cat.label}
              image={cat.image}
            />
          ))}
        </div>

        <button
          type="button"
          className="absolute right-0 top-[50px] -translate-y-1/2 size-8 bg-black/80 text-white rounded-full flex items-center justify-center shadow-lg z-10"
          aria-label="Scroll right"
          onClick={() =>
            scrollRef.current?.scrollBy({ left: 300, behavior: "smooth" })
          }
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
