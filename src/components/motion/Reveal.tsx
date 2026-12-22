import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

/**
 * Zero-JS-cost scroll reveal. Content is visible by default; RevealController
 * progressively enhances it with an IntersectionObserver when JS is available.
 */
export function Reveal({ children, className, delay = 0 }: Props) {
  return (
    <div
      className={cn("reveal", className)}
      style={{ "--reveal-delay": `${Math.round(delay * 1000)}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
