"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { menuItems } from "@/data/menu";
import { formatINR } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";

const cravings = [
  { id: "chocolatey", label: "Something Chocolatey" },
  { id: "crunchy", label: "Something Crunchy" },
  { id: "cold", label: "Something Cold" },
  { id: "warm", label: "Something Warm" },
  { id: "pistachio", label: "Something Pistachio" },
] as const;

type CravingId = (typeof cravings)[number]["id"];

export function CravingFinder() {
  const [active, setActive] = useState<CravingId>("chocolatey");

  const matches = useMemo(
    () => menuItems.filter((item) => item.tags.includes(active)).slice(0, 3),
    [active]
  );

  return (
    <section id="craving-finder" className="velvet grain relative overflow-hidden text-ivory section-pad">
      <div className="container-shell relative z-10">
        <SectionHeading
          eyebrow="The craving finder"
          title="What are you craving today?"
          description="Pick a mood. We’ll point you to something worth indulging in."
          align="center"
          light
        />

        <div className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-3">
          {cravings.map((c) => {
            const isActive = c.id === active;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setActive(c.id)}
                aria-pressed={isActive}
                className={[
                  "min-h-[46px] border px-6 py-3 text-[11px] font-semibold tracking-[0.16em] uppercase transition-all duration-500",
                  isActive
                    ? "border-gold bg-gold text-espresso shadow-[0_14px_36px_-18px_rgba(196,160,100,0.9)]"
                    : "border-gold/25 bg-ivory/[0.03] text-ivory/75 hover:border-gold/70 hover:text-ivory",
                ].join(" ")}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <div className="gold-hairline mt-14" />

        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {matches.map((item, i) => (
            <div
              key={`${active}-${item.id}`}
              className="card-soft-in"
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <Link
                href={`/menu/${item.slug}`}
                className="group block h-full border border-gold/20 bg-espresso/45 p-3 backdrop-blur-sm transition-all duration-500 hover:border-gold/60 hover:bg-espresso/70"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#2B1A13]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/50 via-transparent to-transparent" />
                </div>
                <div className="flex items-start justify-between gap-4 px-3 pt-5 pb-3">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.22em] text-gold uppercase">
                      {item.category.replace(/-/g, " ")}
                    </p>
                    <h3 className="mt-2 font-display text-[1.65rem] leading-tight text-ivory transition group-hover:text-gold-soft">
                      {item.name}
                    </h3>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-3">
                    {item.price && (
                      <span className="font-display text-xl text-gold-soft">{formatINR(item.price)}</span>
                    )}
                    <ArrowUpRight size={16} className="text-ivory/50 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold" />
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-ivory/65">
          Looking for more?{" "}
          <Link
            href="/menu"
            className="text-gold-soft underline decoration-gold/40 underline-offset-4 transition hover:decoration-gold"
          >
            Browse the full menu
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
