"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="velvet grain flex min-h-[70svh] items-center justify-center px-6 pt-28 pb-20 text-ivory">
      <div className="max-w-md text-center">
        <div className="gold-hairline mx-auto mb-6 max-w-[80px]" />
        <p className="text-[11px] font-semibold tracking-[0.3em] text-gold uppercase">Something went wrong</p>
        <h1 className="mt-4 font-display text-4xl text-ivory">We couldn&rsquo;t load this page.</h1>
        <p className="mt-4 text-sm leading-7 text-ivory/70">Please try again, or head back to the homepage.</p>
        <button
          type="button"
          onClick={reset}
          className="mt-8 inline-flex min-h-[48px] items-center border border-gold bg-gold px-7 py-3 text-[11px] font-semibold tracking-[0.16em] text-espresso uppercase transition hover:bg-gold-soft"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
