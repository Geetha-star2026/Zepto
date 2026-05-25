import { cn } from "@/lib/utils";

type ReadLineProps = {
  read: string | null;
  entriesCount: number;
  isNew?: boolean;
};

const PROGRESS_COPY = [
  "Your Run starts here.",
  "Adding to your Run.",
  "Your Run is taking shape.",
];

export function ReadLine({ read, entriesCount, isNew }: ReadLineProps) {
  if (read) {
    return (
      <p
        className={cn(
          "text-zepto-text font-medium leading-snug text-[15px]",
          isNew && "animate-read-fade-in"
        )}
      >
        {read}
      </p>
    );
  }

  const idx = Math.min(entriesCount, PROGRESS_COPY.length - 1);
  return (
    <p className="text-zepto-text-sec text-[15px] leading-snug">
      {PROGRESS_COPY[idx]}
    </p>
  );
}
