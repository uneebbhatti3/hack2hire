export function Closing() {
  return (
    <section
      aria-labelledby="closing-heading"
      className="relative w-full overflow-hidden border-t px-6 py-24 sm:py-32"
    >
      {/* Brand wash; decorative only. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-radial-[at_50%_120%] from-brand/25 via-brand-2/5 to-transparent"
      />
      <div className="relative mx-auto max-w-3xl text-center">
        <h2
          id="closing-heading"
          className="font-mono text-3xl font-bold tracking-tight text-balance uppercase sm:text-5xl"
        >
          Build something{" "}
          <span className="bg-linear-to-r from-brand to-brand-2 bg-clip-text text-transparent">
            worth judging
          </span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-pretty text-muted-foreground sm:text-lg">
          Find your team, ship before the deadline and see where you land. Every
          UMT ACM hackathon runs here.
        </p>
      </div>
    </section>
  );
}
