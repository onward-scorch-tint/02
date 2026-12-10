import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils.js";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-3 whitespace-nowrap font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        dark: "bg-ink text-paper hover:-translate-y-0.5 hover:bg-clay",
        outline: "border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-paper",
        light: "bg-paper text-ink hover:-translate-y-0.5 hover:bg-white",
      },
      size: {
        default: "min-h-12 px-5 text-xs",
        sm: "min-h-10 px-4 text-[11px]",
        lg: "min-h-14 px-6 text-xs",
      },
    },
    defaultVariants: {
      variant: "dark",
      size: "default",
    },
  },
);

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  return <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
});
Button.displayName = "Button";

export { Button, buttonVariants };
