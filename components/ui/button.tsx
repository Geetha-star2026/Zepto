import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-zepto-accent text-white hover:bg-zepto-accent-hov focus-visible:ring-zepto-accent",
        secondary:
          "bg-zepto-surface text-zepto-text border border-zepto-border hover:bg-zepto-surface-hov",
        ghost: "text-zepto-text hover:bg-zepto-surface",
        danger: "bg-zepto-danger text-white hover:opacity-90",
        outline:
          "border border-zepto-accent-bord text-zepto-accent hover:bg-zepto-accent-dim",
      },
      size: {
        sm: "h-9 px-3 text-sm rounded-button",
        md: "h-10 px-4 text-sm rounded-button",
        lg: "h-12 px-6 text-base rounded-button",
        icon: "h-10 w-10 rounded-button",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { buttonVariants };
