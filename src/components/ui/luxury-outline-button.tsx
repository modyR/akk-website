import Link from "next/link";

import { cn } from "@/lib/cn";

type LuxuryOutlineButtonProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

/**
 * Primary marketing CTA: sharp border, wide tracking, gold hover accent on border.
 */
export function LuxuryOutlineButton({
  href,
  children,
  className,
}: LuxuryOutlineButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "border-dark text-dark hover:border-accent-deep active:border-accent-deep",
        "inline-block border-2 bg-transparent px-10 py-3.5 text-sm font-bold tracking-[0.22em]",
        "transition-luxury transition-colors hover:bg-dark hover:text-white",
        "focus-visible:ring-primary focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
        className
      )}
    >
      {children}
    </Link>
  );
}
