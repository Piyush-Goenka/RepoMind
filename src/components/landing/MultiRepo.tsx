import { Network, ArrowRight, AlertTriangle, Check } from "lucide-react";

export function MultiRepo() {
  return (
    <section className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/20 to-transparent pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-indigo-500">
            <Network className="size-4" />
            The RepoMind Difference
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
            One AI reviewer.{" "}
            <span className="gradient-text">All your repos.</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
            Most AI reviewers live inside a single repo and can&apos;t see
            what lives next door. RepoMind indexes your whole GitHub/GitLab
            org and reasons across service boundaries — so it catches the
            breakage one repo away.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              "Detects breaking API changes before they reach consumer services",
              "Tracks shared-library version drift across your monorepo-free world",
              "Answers 'what else will this PR affect?' in the review itself",
              "Learns your team's patterns from every repo, not just the one you're in",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <Check className="size-3" />
                </span>
                <span className="text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <RepoGraph />
      </div>
    </section>
  );
}

function RepoGraph() {
  const repos = [
    { name: "auth-service", x: 20, y: 20, color: "from-indigo-500 to-blue-500" },
    { name: "payments-api", x: 70, y: 15, color: "from-purple-500 to-pink-500" },
    { name: "web-app", x: 15, y: 70, color: "from-emerald-500 to-cyan-500" },
    { name: "shared-ui", x: 75, y: 60, color: "from-amber-500 to-orange-500" },
    { name: "data-pipeline", x: 45, y: 45, color: "from-rose-500 to-red-500", center: true },
  ];

  return (
    <div className="relative aspect-square rounded-2xl border border-border bg-background/60 backdrop-blur p-8 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="line-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#6366f1" stopOpacity="0.6" />
            <stop offset="1" stopColor="#a855f7" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        {repos
          .filter((r) => !r.center)
          .map((r) => (
            <line
              key={r.name}
              x1={r.x + 6}
              y1={r.y + 4}
              x2={51}
              y2={49}
              stroke="url(#line-grad)"
              strokeWidth="0.3"
              strokeDasharray="1 1"
            />
          ))}
      </svg>

      {repos.map((r) => (
        <div
          key={r.name}
          className="absolute"
          style={{ left: `${r.x}%`, top: `${r.y}%` }}
        >
          <div
            className={`rounded-lg bg-gradient-to-br ${r.color} p-[1.5px] shadow-lg ${r.center ? "shadow-indigo-500/50" : ""}`}
          >
            <div className="rounded-[7px] bg-background px-3 py-2 min-w-[130px]">
              <div className="flex items-center gap-2">
                <span className={`size-1.5 rounded-full bg-gradient-to-br ${r.color}`} />
                <span className="text-xs font-mono font-medium">{r.name}</span>
              </div>
              {r.center && (
                <div className="mt-1 flex items-center gap-1 text-[10px] text-amber-600 dark:text-amber-400">
                  <AlertTriangle className="size-2.5" />
                  <span>PR affects 4 repos</span>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}

      <div className="absolute bottom-5 left-5 right-5 rounded-lg border border-border bg-background/90 backdrop-blur p-3 text-xs">
        <div className="flex items-center gap-2 font-medium">
          <div className="size-5 rounded-md bg-gradient-to-br from-indigo-500 to-purple-500 grid place-items-center">
            <Network className="size-3 text-white" />
          </div>
          <span>RepoMind cross-repo analysis</span>
          <ArrowRight className="size-3 ml-auto text-muted-foreground" />
        </div>
      </div>
    </div>
  );
}
