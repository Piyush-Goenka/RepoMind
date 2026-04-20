export function LogoCloud() {
  const logos = [
    "Linear",
    "Vercel",
    "Supabase",
    "Stripe",
    "Notion",
    "Datadog",
    "Figma",
  ];
  return (
    <section className="py-12 border-y border-border bg-muted/30">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-center text-xs uppercase tracking-widest text-muted-foreground font-medium">
          Trusted by engineering teams shipping fast
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {logos.map((logo) => (
            <span
              key={logo}
              className="text-xl font-semibold text-muted-foreground/60 hover:text-muted-foreground transition-colors tracking-tight"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
