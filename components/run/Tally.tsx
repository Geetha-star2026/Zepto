import { cn } from "@/lib/utils";

type Stamp = {
  id: string;
  category: string;
  isNew?: boolean;
};

const categoryColors: Record<string, string> = {
  ice_cream: "bg-zepto-accent",
  biscuit: "bg-zepto-warning",
  chocolate: "bg-zepto-rating",
  chip: "bg-zepto-success",
  other: "bg-zepto-text-mute",
};

export function Tally({ stamps }: { stamps: Stamp[] }) {
  if (stamps.length === 0) {
    return (
      <div className="flex gap-1.5 h-3 items-center opacity-30" aria-label="Empty Run">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="size-3 rounded-pill border-2 border-dashed border-zepto-border"
          />
        ))}
      </div>
    );
  }

  const visible = stamps.slice(0, 12);
  const overflow = Math.max(0, stamps.length - visible.length);

  return (
    <div className="flex gap-1.5 h-3 items-center" aria-label={`${stamps.length} entries`}>
      {visible.map((stamp) => (
        <div
          key={stamp.id}
          className={cn(
            "size-3 rounded-pill",
            categoryColors[stamp.category] ?? "bg-zepto-text-mute",
            stamp.isNew && "animate-stamp-in"
          )}
          aria-label={stamp.category.replace("_", " ")}
        />
      ))}
      {overflow > 0 && (
        <span className="text-[10px] text-zepto-text-mute ml-1">+{overflow}</span>
      )}
    </div>
  );
}
