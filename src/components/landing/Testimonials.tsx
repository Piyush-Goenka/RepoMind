const quotes = [
  {
    quote:
      "We have 40+ services. RepoMind caught an API contract change that would have quietly broken two downstream teams. No other reviewer would've seen it.",
    author: "Priya Ramesh",
    role: "Staff Eng, Platform",
    org: "Retail Co.",
  },
  {
    quote:
      "The multi-repo context is the whole game. One-click fixes + portfolio awareness means fewer reviews get stuck waiting on a human.",
    author: "Marco DiSalvo",
    role: "Engineering Manager",
    org: "Fintech Scale-up",
  },
  {
    quote:
      "Set it up in ten minutes across all 23 repos. By the next PR, it was referencing our shared UI library by name.",
    author: "Aisha Khan",
    role: "Head of Engineering",
    org: "SaaS Startup",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 sm:py-32 bg-muted/30 border-y border-border">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-500">
            Loved by engineering leaders
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight">
            The AI reviewer teams <br />
            actually keep on.
          </h2>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {quotes.map((q) => (
            <figure
              key={q.author}
              className="rounded-xl border border-border bg-background p-6 flex flex-col"
            >
              <blockquote className="flex-1 text-sm leading-relaxed">
                &ldquo;{q.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 pt-5 border-t border-border flex items-center gap-3">
                <div className="size-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 text-white grid place-items-center text-xs font-semibold">
                  {q.author
                    .split(" ")
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div>
                  <div className="text-sm font-medium">{q.author}</div>
                  <div className="text-xs text-muted-foreground">
                    {q.role} · {q.org}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
