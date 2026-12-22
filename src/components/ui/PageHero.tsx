import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
};

export function PageHero({ eyebrow, title, description, className }: Props) {
  return (
    <section className={cn("velvet grain relative overflow-hidden pt-32 pb-16 text-ivory sm:pt-40 sm:pb-20", className)}>
      <div className="pointer-events-none absolute inset-5 border border-gold/20 sm:inset-8" />
      <div className="container-shell relative z-10">
        <div className="flex items-center gap-3">
          <span className="h-px w-10 bg-gold" />
          <p className="text-[11px] font-semibold tracking-[0.3em] text-gold uppercase">{eyebrow}</p>
        </div>
        <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.7rem,6vw,5.2rem)] leading-[0.92] tracking-[-0.025em] text-ivory">
          {title}
        </h1>
        <div className="gold-hairline mt-8 max-w-md" />
        {description && (
          <div className="mt-7 max-w-2xl text-base leading-8 text-ivory/75">{description}</div>
        )}
      </div>
    </section>
  );
}
