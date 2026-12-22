import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  className,
}: Props) {
  return (
    <Reveal className={cn(align === "center" && "mx-auto max-w-2xl text-center", className)}>
      {eyebrow && (
        <div className={cn("mb-5 flex items-center gap-3", align === "center" && "justify-center")}>
          <span className="h-px w-8 bg-gold" />
          <p className={cn("eyebrow", light ? "text-gold-soft" : "text-cocoa")}>{eyebrow}</p>
          <span className="h-px w-8 bg-gold" />
        </div>
      )}
      <h2
        className={cn(
          "font-display text-[clamp(2.2rem,5vw,4rem)] leading-[0.95] tracking-[-0.025em] text-balance",
          light ? "text-ivory" : "text-espresso"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-6 max-w-2xl text-[15px] leading-8 sm:text-base",
            align === "center" && "mx-auto",
            light ? "text-ivory/75" : "text-espresso/72"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
