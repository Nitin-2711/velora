export default function Loading() {
  return (
    <div className="flex min-h-[60svh] items-center justify-center bg-ivory pt-24">
      <div className="flex flex-col items-center gap-4">
        <div className="h-px w-16 animate-pulse bg-gold" />
        <p className="text-[11px] tracking-[0.28em] text-espresso/45 uppercase">Loading</p>
      </div>
    </div>
  );
}
