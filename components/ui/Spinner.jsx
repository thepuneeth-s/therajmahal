import { cn } from "../../lib/utils";

export function Spinner({ className, size = "md" }) {
  const sizeClasses = {
    sm: "h-4 w-4 border-2",
    md: "h-8 w-8 border-3",
    lg: "h-12 w-12 border-4",
  };

  return (
    <div
      className={cn(
        "animate-spin rounded-full border-gold-400 border-t-transparent",
        sizeClasses[size],
        className
      )}
    />
  );
}

export function LoadingScreen() {
  return (
    <div className="min-h-screen bg-marble-50 flex flex-col items-center justify-center">
      <div className="text-center">
        <div className="text-5xl mb-4">🏰</div>
        <h2 className="font-display text-2xl text-crimson-700 mb-4">The Rajmahal Grand</h2>
        <Spinner size="lg" />
        <p className="text-midnight-500 font-body mt-4 italic">Preparing your royal experience...</p>
      </div>
    </div>
  );
}
