import { cn } from "../../lib/utils";
import { cva } from "class-variance-authority";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold font-heading tracking-wide transition-colors",
  {
    variants: {
      variant: {
        default: "bg-crimson-700 text-marble-50",
        gold: "bg-gold-400/20 text-gold-700 border border-gold-400",
        available: "bg-peacock-500/10 text-peacock-500 border border-peacock-500/30",
        occupied: "bg-crimson-700/10 text-crimson-700 border border-crimson-700/30",
        maintenance: "bg-saffron-400/10 text-saffron-600 border border-saffron-400/30",
        pending: "bg-yellow-100 text-yellow-800 border border-yellow-300",
        confirmed: "bg-green-100 text-green-800 border border-green-300",
        cancelled: "bg-red-100 text-red-800 border border-red-300",
        outline: "border border-marble-300 text-midnight-600",
        vip: "bg-gold-400 text-midnight-950",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export function Badge({ className, variant, ...props }) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
