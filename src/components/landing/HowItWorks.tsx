import { Link2, BrainCircuit, GitMerge } from "lucide-react";

const steps = [
  {
    n: "01",
    icon: Link2,
    title: "Connect your Git provider",
    body: "Install RepoMind on GitHub, GitLab, Azure DevOps or Bitbucket in under a minute. Pick one repo or all of them.",
  },
  {
    n: "02",
    icon: BrainCircuit,
    title: "We index your whole org",
    body: "RepoMind builds a semantic graph across every repo — shared libs, APIs, configs — so reviews are portfolio-aware from day one.",
  },
  {
    n: "03",
    icon: GitMerge,
    title: "Ship with confidence",
    body: "Every PR gets a line-by-line review, one-click fixes, and a heads-up if your change will break something in a sibling repo.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-500">
            How it works
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight">
            From install to first review in{" "}
            <span className="gradient-text">under 90 seconds.</span>
          </h2>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3 relative">
          <div className="hidden md:block absolute top-8 left-[15%] right-[15%] h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          {steps.map((s) => (
            <div
              key={s.n}
              className="relative rounded-xl border border-border bg-background p-6 text-left"
            >
              <div className="flex items-center justify-between">
                <div className="inline-flex size-12 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/30">
                  <s.icon className="size-5" />
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  {s.n}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
