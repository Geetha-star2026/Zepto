import { MockHomeFrame } from "@/components/zepto/MockHomeFrame";
import { CategoryGrid } from "@/components/zepto/CategoryGrid";
import { ProductGrid } from "@/components/zepto/ProductGrid";
import { PromoBanner } from "@/components/zepto/PromoBanner";
import { RunTile } from "@/components/run/RunTile";

export default function HomePage() {
  return (
    <MockHomeFrame>
      <CategoryGrid />
      <ProductGrid />
      <PromoBanner />
      <RunTile />
    </MockHomeFrame>
  );
}
