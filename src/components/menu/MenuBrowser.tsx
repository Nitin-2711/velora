"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { categories, menuItems } from "@/data/menu";
import { cn, formatINR } from "@/lib/utils";
import type { MenuCategory } from "@/types";

const ALL = "all" as const;

export function MenuBrowser() {
  const pathname = usePathname();

  const [category, setCategory] = useState<MenuCategory | typeof ALL>(ALL);
  const [query, setQuery] = useState("");

  // Apply deep-linked filters after hydration so the server-rendered HTML
  // contains the full indexable menu.
  useEffect(() => {
    const id = window.setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      const c = params.get("category") as MenuCategory | null;
      const q = params.get("q");
      if (c && categories.some((x) => x.slug === c)) setCategory(c);
      if (q) setQuery(q);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);
  const [maxPrice, setMaxPrice] = useState<number>(500);
  const [vegOnly, setVegOnly] = useState(false);
  const [sort, setSort] = useState<"featured" | "price-asc" | "price-desc">("featured");

  const syncUrl = (next: { category?: MenuCategory | typeof ALL; q?: string }) => {
    const params = new URLSearchParams(window.location.search);
    if (next.category !== undefined) {
      if (next.category === ALL) params.delete("category");
      else params.set("category", next.category);
    }
    if (next.q !== undefined) {
      if (!next.q) params.delete("q");
      else params.set("q", next.q);
    }
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `${pathname}?${qs}` : pathname);
  };

  const filtered = useMemo(() => {
    let items = [...menuItems];
    if (category !== ALL) items = items.filter((i) => i.category === category);
    if (query.trim()) {
      const q = query.toLowerCase();
      items = items.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q) ||
          i.tags.some((t) => t.includes(q)) ||
          i.category.includes(q)
      );
    }
    if (vegOnly) items = items.filter((i) => i.dietaryInformation.includes("vegetarian"));
    items = items.filter((i) => (i.price ?? 0) <= maxPrice);
    if (sort === "price-asc") items.sort((a, b) => (a.price ?? 9999) - (b.price ?? 9999));
    if (sort === "price-desc") items.sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
    if (sort === "featured") items.sort((a, b) => Number(b.featured) - Number(a.featured));
    return items;
  }, [category, query, maxPrice, vegOnly, sort]);

  const reset = () => {
    setQuery("");
    setMaxPrice(500);
    setVegOnly(false);
    setSort("featured");
    setCategory(ALL);
    window.history.replaceState(null, "", pathname);
  };

  const hasFilters = query || category !== ALL || maxPrice < 500 || vegOnly || sort !== "featured";
  const pricePct = Math.round(((maxPrice - 100) / 400) * 100);

  return (
    <div>
      <div className="cream-panel border border-gold/25 p-4 sm:p-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <label className="relative block flex-1">
            <Search
              size={18}
              className="pointer-events-none absolute top-1/2 left-5 -translate-y-1/2 text-espresso/40"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                const v = e.target.value;
                setQuery(v);
                syncUrl({ q: v });
              }}
              placeholder="Search for pancakes, brownie, chocolate..."
              className="ios-field min-h-[50px] w-full py-3 pr-5 pl-12 text-sm text-espresso placeholder:text-espresso/35 focus:outline-none"
            />
          </label>
          <div className="flex flex-wrap items-center gap-2.5">
            <label className="relative flex items-center">
              <SlidersHorizontal
                size={16}
                className="pointer-events-none absolute left-4 text-cocoa"
              />
              <span className="sr-only">Sort</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as typeof sort)}
                className="ios-field ios-select min-h-[48px] py-2 pr-10 pl-10 text-sm text-espresso focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
              </select>
            </label>
            <button
              type="button"
              role="switch"
              aria-checked={vegOnly}
              onClick={() => setVegOnly((v) => !v)}
              className="ios-switch press"
            >
              <span className="ios-switch-track" aria-hidden="true">
                <span className="ios-switch-thumb" />
              </span>
              Vegetarian
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-4 border-t border-espresso/8 pt-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex-1">
            <div className="flex items-center justify-between gap-4">
              <label
                htmlFor="price-range"
                className="text-[11px] font-semibold tracking-[0.16em] text-espresso/55 uppercase"
              >
                Max price
              </label>
              <span className="rounded-full bg-espresso/[0.06] px-3 py-1 font-display text-lg leading-none text-cocoa">
                {formatINR(maxPrice)}
              </span>
            </div>
            <input
              id="price-range"
              type="range"
              min={100}
              max={500}
              step={10}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="ios-range mt-2 w-full"
              style={{ "--pct": `${pricePct}%` } as CSSProperties}
            />
            <div className="flex justify-between text-[11px] text-espresso/40">
              <span>{formatINR(100)}</span>
              <span>{formatINR(500)}</span>
            </div>
          </div>
          {hasFilters && (
            <button
              type="button"
              onClick={reset}
              className="press inline-flex min-h-[44px] items-center gap-2 self-start rounded-full border border-espresso/10 bg-soft-white/75 px-5 text-[12px] font-semibold tracking-[0.14em] text-cocoa uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] hover:border-gold hover:text-espresso"
            >
              <X size={14} /> Reset filters
            </button>
          )}
        </div>
      </div>

      <div
        className="ios-segment no-scrollbar mt-8 w-full sm:w-fit"
        role="group"
        aria-label="Menu categories"
      >
        <button
          type="button"
          aria-pressed={category === ALL}
          onClick={() => {
            setCategory(ALL);
            syncUrl({ category: ALL });
          }}
          className={cn("ios-seg", category === ALL && "is-active")}
        >
          All
        </button>
        {categories.map((c) => {
          const active = category === c.slug;
          return (
            <button
              key={c.slug}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setCategory(c.slug);
                syncUrl({ category: c.slug });
              }}
              className={cn("ios-seg", active && "is-active")}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 text-sm text-espresso/55">
        <p className="rounded-full bg-espresso/[0.05] px-3 py-1 text-xs font-medium text-espresso/70">
          {filtered.length} {filtered.length === 1 ? "item" : "items"}
        </p>
        <p className="text-xs">Listed delivery prices · May vary at café</p>
      </div>

      {filtered.length === 0 ? (
        <div className="cream-panel mt-10 border border-dashed border-gold/45 px-6 py-16 text-center">
          <p className="font-display text-3xl text-espresso">No treats match that craving.</p>
          <p className="mt-3 text-sm leading-7 text-espresso/60">
            Try a different search, category, or price range.
          </p>
          <button
            type="button"
            onClick={reset}
            className="press mt-6 inline-flex min-h-[44px] items-center rounded-full border border-espresso bg-espresso px-6 py-3 text-[11px] font-semibold tracking-[0.16em] text-ivory uppercase hover:bg-cocoa"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((item) => (
            <Link key={item.id} href={`/menu/${item.slug}`} className="group block">
              <div className="lux-card overflow-hidden p-2.5">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#2B1A13]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    className="object-cover transition duration-[900ms] ease-out group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 via-transparent to-transparent" />
                  {item.featured && (
                    <span className="absolute top-4 left-4 rounded-full border border-gold/50 bg-obsidian/70 px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-gold-soft uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl">
                      Signature
                    </span>
                  )}
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[10px] font-semibold tracking-[0.18em] text-cocoa/70 uppercase">
                    {categories.find((c) => c.slug === item.category)?.label}
                  </p>
                  {item.price ? (
                    <span className="rounded-full bg-espresso/[0.045] px-2.5 py-0.5 font-display text-lg leading-tight text-cocoa">
                      {formatINR(item.price)}
                    </span>
                  ) : (
                    <span className="text-xs text-espresso/45">Price on request</span>
                  )}
                </div>
                <h2 className="mt-2 font-display text-[1.45rem] leading-tight text-espresso transition group-hover:text-cocoa">
                  {item.name}
                </h2>
                <p className="mt-2 text-sm leading-6 text-espresso/62 line-clamp-2">
                  {item.description}
                </p>
                {item.dietaryInformation.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.dietaryInformation.includes("vegetarian") && (
                      <span className="rounded-full border border-pistachio/30 px-2.5 py-1 text-[10px] tracking-wide text-pistachio">
                        Vegetarian
                      </span>
                    )}
                    {item.dietaryInformation.includes("contains-nuts") && (
                      <span className="rounded-full border border-espresso/10 px-2.5 py-1 text-[10px] tracking-wide text-espresso/55">
                        Contains nuts
                      </span>
                    )}
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
