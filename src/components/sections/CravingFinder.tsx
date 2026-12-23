"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { menuItems } from "@/data/menu";
import { cn, formatINR } from "@/lib/utils";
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

        <div className="ios-segment ios-segment-dark no-scrollbar mx-auto mt-12 flex w-full max-w-4xl justify-start sm:w-fit sm:justify-center">
          {cravings.map((c) => {
            const isActive = c.id === active;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setActive(c.id)}
                aria-pressed={isActive}
                className={cn("ios-seg", isActive && "is-active")}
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
                className="group block h-full rounded-[1.75rem] border border-gold/18 bg-espresso/45 p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_50px_-30px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:border-gold/55 hover:bg-espresso/65"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-[#2B1A13]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/50 via-transparent to-transparent" />
                </div>
                <div className="flex items-start justify-between gap-4 px-3 pt-4 pb-2">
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
                      <span className="rounded-full border border-gold/20 bg-gold/10 px-3 py-1 font-display text-lg leading-none text-gold-soft">
                        {formatINR(item.price)}
                      </span>
                    )}
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/25 bg-ivory/[0.06] text-gold-soft shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition group-hover:bg-gold group-hover:text-espresso">
                      <ArrowUpRight size={15} />
                    </span>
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
