"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex min-h-[60svh] items-center justify-center bg-ivory px-6 pt-24">
      <div className="max-w-md text-center">
        <p className="text-[11px] font-semibold tracking-[0.3em] text-cocoa uppercase">Something went wrong</p>
        <h1 className="mt-4 font-display text-4xl text-espresso">We couldn&rsquo;t load this page.</h1>
        <p className="mt-4 text-sm leading-7 text-espresso/65">Please try again, or head back to the homepage.</p>
        <button
          type="button"
          onClick={reset}
          className="mt-8 inline-flex min-h-[48px] items-center border border-espresso bg-espresso px-7 py-3 text-[11px] font-semibold tracking-[0.16em] text-ivory uppercase hover:bg-cocoa"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
