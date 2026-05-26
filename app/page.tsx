import { MockHomeFrame } from "@/components/zepto/MockHomeFrame";
import { CategoryGrid } from "@/components/zepto/CategoryGrid";
import { PromoBanner } from "@/components/zepto/PromoBanner";
import { RunTile } from "@/components/run/RunTile";

export default function HomePage() {
  return (
    <MockHomeFrame>
      <CategoryGrid />
      <PromoBanner />
      <RunTile />
    </MockHomeFrame>
  );
}
