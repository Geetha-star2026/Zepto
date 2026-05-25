import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-card border border-zepto-border bg-white p-4 shadow-sm",
        className
      )}
      {...props}
    />
  );
}
