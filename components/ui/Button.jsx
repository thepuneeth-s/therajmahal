import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-heading font-semibold ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 tracking-wide",
  {
    variants: {
      variant: {
        default: "bg-crimson-700 text-marble-50 hover:bg-crimson-800 shadow-lg hover:shadow-xl",
        gold: "bg-gold-400 text-midnight-950 hover:bg-gold-500 shadow-lg hover:shadow-xl",
        outline: "border-2 border-crimson-700 text-crimson-700 hover:bg-crimson-700 hover:text-marble-50",
        outlineGold: "border-2 border-gold-400 text-gold-600 hover:bg-gold-400 hover:text-midnight-950",
        ghost: "hover:bg-marble-100 text-midnight-900",
        link: "text-crimson-700 underline-offset-4 hover:underline",
        destructive: "bg-red-600 text-white hover:bg-red-700",
        secondary: "bg-marble-100 text-midnight-900 hover:bg-marble-200",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 rounded-md px-4 text-xs",
        lg: "h-13 rounded-lg px-10 py-3 text-lg",
        xl: "h-14 rounded-lg px-12 py-4 text-xl",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
  );
});
Button.displayName = "Button";

export { Button, buttonVariants };
