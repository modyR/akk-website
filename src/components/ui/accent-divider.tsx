import { cn } from "@/lib/cn";

type AccentDividerProps = {
  className?: string;
  /** "line" = gold gradient rule; "bar" = short solid primary bar (legacy hero) */
  variant?: "line" | "bar";
};

export function AccentDivider({ className, variant = "line" }: AccentDividerProps) {
  if (variant === "bar") {
    return (
      <div
        className={cn(
          "bg-primary mx-auto h-0.5 w-16 rounded-full opacity-90",
          className
        )}
        aria-hidden
      />
    );
  }
  return (
    <div
      className={cn("mx-auto h-px w-20 bg-gradient-gold-rule opacity-90", className)}
      aria-hidden
    />
  );
}
