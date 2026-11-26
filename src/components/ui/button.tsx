import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all duration-[var(--duration-fast)] ease-[var(--ease-out)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 cursor-pointer rounded-[var(--radius-sm)] select-none",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-[var(--shadow-sm)] [@media(hover:hover)]:hover:bg-[color:var(--primary-hover)]",
        secondary:
          "border border-border bg-[color:var(--surface-subtle)] text-foreground backdrop-blur-sm [@media(hover:hover)]:hover:bg-[color:var(--surface-hover)] [@media(hover:hover)]:hover:border-[color:var(--border-strong)]",
        ghost:
          "text-foreground [@media(hover:hover)]:hover:bg-[color:var(--surface-hover)]",
        danger:
          "bg-destructive text-destructive-foreground [@media(hover:hover)]:hover:opacity-90",
        outline:
          "border border-input bg-transparent text-foreground [@media(hover:hover)]:hover:bg-[color:var(--surface-hover)]",
      },
      size: {
        default: "min-h-11 px-5",
        sm: "min-h-9 px-3.5 text-xs",
        lg: "min-h-12 px-6 text-base",
        icon: "size-11 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
