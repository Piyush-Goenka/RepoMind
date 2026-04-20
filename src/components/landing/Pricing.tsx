import { Check } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    cadence: "forever",
    tagline: "For public repos and small teams getting started.",
    features: [
      "Unlimited reviews on public repos",
      "2 private repos",
      "Line-by-line feedback & walkthroughs",
      "Basic integrations",
    ],
    cta: "Start free",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$24",
    cadence: "per developer / month",
    tagline: "Everything you need for AI-powered reviews across your portfolio.",
    features: [
      "Unlimited private repos",
      "Multi-repo context & dependency graph",
      "One-click fixes & Fix-with-AI",
      "40+ linters & SAST scanners",
      "Knowledge base & analytics",
      "All integrations (Linear, Jira, Slack, Datadog…)",
    ],
    cta: "Start 14-day trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    cadence: "annual contract",
    tagline: "For teams with compliance, scale or self-hosting needs.",
    features: [
      "Self-hosted / VPC deployment",
      "SSO, SCIM, audit logs",
      "Dedicated support & SLA",
      "Custom indexing for 500+ repos",
      "Advanced security & compliance",
    ],
    cta: "Talk to sales",
    highlight: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-500">
            Pricing
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight">
            Simple, per-developer pricing.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Free for public repos. 14-day trial on Pro. No credit card required.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-2xl border p-8 ${
                p.highlight
                  ? "border-indigo-500/40 bg-gradient-to-b from-indigo-500/[0.06] to-transparent shadow-xl shadow-indigo-500/10"
                  : "border-border bg-background"
              }`}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wider">
                  Most popular
                </span>
              )}
              <div>
                <div className="text-sm font-semibold text-muted-foreground">
                  {p.name}
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-4xl font-semibold tracking-tight">
                    {p.price}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {p.cadence}
                  </span>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  {p.tagline}
                </p>
              </div>
              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`mt-8 inline-flex w-full items-center justify-center rounded-md px-4 h-10 text-sm font-medium transition ${
                  p.highlight
                    ? "bg-foreground text-background hover:opacity-90"
                    : "border border-border hover:bg-muted"
                }`}
              >
                {p.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
