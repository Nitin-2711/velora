import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-[80svh] items-center bg-ivory px-6 pt-24">
      <div className="mx-auto max-w-xl text-center">
        <p className="text-[11px] font-semibold tracking-[0.3em] text-cocoa uppercase">404</p>
        <h1 className="mt-5 font-display text-5xl leading-tight text-espresso sm:text-6xl">
          This page has melted away.
        </h1>
        <p className="mt-6 text-base leading-8 text-espresso/70">
          The page you’re looking for doesn’t exist or has been moved. Let’s get you back to something sweet.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button href="/">Go Home</Button>
          <Button href="/menu" variant="secondary">Explore Menu</Button>
        </div>
      </div>
    </div>
  );
}
