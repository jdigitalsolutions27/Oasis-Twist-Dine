"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium tracking-[0.18em] uppercase transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-[linear-gradient(135deg,#f3dfb2_0%,#d7b26d_45%,#b88946_100%)] px-6 py-3 text-black shadow-glow hover:brightness-110",
        outline:
          "border border-[rgba(243,223,178,0.22)] bg-[linear-gradient(135deg,rgba(255,255,255,0.05),rgba(18,33,30,0.32))] px-6 py-3 text-foreground backdrop-blur hover:border-accent/70 hover:bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(18,33,30,0.45))]",
        ghost: "px-4 py-2 text-foreground hover:bg-white/10"
      },
      size: {
        default: "h-12",
        lg: "h-14 px-8 text-[0.72rem]",
        icon: "h-11 w-11"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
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

export { Button, buttonVariants };
