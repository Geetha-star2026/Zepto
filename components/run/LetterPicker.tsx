"use client";

import { LETTERS } from "@/lib/challenge-config";
import { cn } from "@/lib/utils";

type LetterPickerProps = {
  selectedLetter: string | null;
  onSelect: (letter: string) => void;
  disabled: boolean;
};

export function LetterPicker({
  selectedLetter,
  onSelect,
  disabled,
}: LetterPickerProps) {
  return (
    <div className="overflow-x-auto scrollbar-hide -mx-2 px-2">
      <div className="flex gap-2 pb-2" style={{ width: "max-content" }}>
        {LETTERS.map((letter) => (
          <button
            key={letter}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(letter)}
            className={cn(
              "size-11 rounded-xl text-lg font-bold transition-all duration-150 shrink-0",
              selectedLetter === letter
                ? "bg-white text-zepto-purple scale-110 shadow-lg"
                : "bg-white/15 text-white/70 hover:bg-white/25 hover:text-white",
              disabled && "opacity-50 pointer-events-none"
            )}
          >
            {letter}
          </button>
        ))}
      </div>
    </div>
  );
}
