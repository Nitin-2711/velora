import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "secondary" | "gold" | "light" | "ghost";
type Size = "md" | "sm";

const styles: Record<Variant, string> = {
  primary:
    "bg-espresso text-ivory border-espresso hover:bg-cocoa hover:border-gold shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_16px_36px_-22px_rgba(26,15,11,0.7)]",
  secondary:
    "bg-soft-white/70 text-espresso border-espresso/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md hover:border-gold hover:bg-espresso hover:text-ivory",
  gold:
    "bg-gradient-to-r from-[#C4A064] via-[#DFC18C] to-[#B68B4C] text-espresso border-[#DFC18C] hover:brightness-110 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_18px_40px_-20px_rgba(196,160,100,0.75)]",
  light:
    "bg-ivory/[0.04] text-ivory border-ivory/30 backdrop-blur-md hover:bg-ivory hover:text-espresso shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
  ghost:
    "bg-transparent text-espresso border-transparent hover:text-cocoa px-0",
};

const sizes: Record<Size, string> = {
  md: "px-7 py-3.5 text-[12px]",
  sm: "px-5 py-2.5 text-[11px]",
};

type Common = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type ButtonAsLink = Common &
  Omit<ComponentPropsWithoutRef<typeof Link>, "className" | "children"> & {
    href: string;
    external?: boolean;
  };

type ButtonAsButton = Common &
  Omit<ComponentPropsWithoutRef<"button">, "className" | "children"> & {
    href?: undefined;
    external?: never;
  };

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const { variant = "primary", size = "md", className, children } = props;
  const base = cn(
    "press inline-flex items-center justify-center gap-2 rounded-full border font-semibold tracking-[0.16em] uppercase whitespace-nowrap",
    styles[variant],
    variant !== "ghost" && sizes[size],
    className
  );

  if ("href" in props && props.href) {
    const { href, external, ...rest } = props as ButtonAsLink;
    if (external || href.startsWith("http") || href.startsWith("tel:")) {
      const anchorProps = rest as unknown as ComponentPropsWithoutRef<"a">;
      return (
        <a
          href={href}
          className={base}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          {...anchorProps}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={base} {...(rest as object)}>
        {children}
      </Link>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, ...rest } = props as ButtonAsButton;
  void _v; void _s; void _c; void _ch;
  return (
    <button className={base} {...rest}>
      {children}
    </button>
  );
}
