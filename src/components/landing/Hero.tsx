import {
  ArrowRight,
  GitPullRequest,
  Sparkles,
  Check,
  GitBranch,
} from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="absolute top-20 left-1/2 -translate-x-1/2 size-[600px] rounded-full bg-indigo-500/20 blur-[120px] animate-pulse-glow pointer-events-none" />
      <div className="absolute top-40 right-10 size-[300px] rounded-full bg-purple-500/20 blur-[100px] animate-float-slow pointer-events-none" />

      <div className="relative mx-auto max-w-6xl px-6 text-center">
        <a
          href="#features"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 backdrop-blur px-4 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <span className="flex size-1.5 rounded-full bg-emerald-500 animate-pulse" />
          New: Cross-repo dependency reviews
          <ArrowRight className="size-3" />
        </a>

        <h1 className="mt-8 text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.05]">
          AI code reviews <br className="hidden sm:block" />
          across{" "}
          <span className="gradient-text">all your repos.</span>
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground leading-relaxed">
          RepoMind reviews pull requests with full context of your entire
          repository portfolio — shared libraries, microservices, monorepos
          and polyrepos. The AI reviewer that understands your whole stack,
          not just one repo at a time.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="#"
            className="group inline-flex items-center justify-center gap-2 rounded-md bg-foreground text-background px-6 h-11 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Start free — no credit card
            <ArrowRight className="size-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href="#how"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-border px-6 h-11 text-sm font-medium hover:bg-muted transition-colors"
          >
            See how it works
          </a>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Check className="size-3.5 text-emerald-500" />
            Free for public repos
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Check className="size-3.5 text-emerald-500" />
            GitHub · GitLab · Bitbucket · Azure
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Check className="size-3.5 text-emerald-500" />
            SOC 2 Type II
          </span>
        </div>

        <PRPreview />
      </div>
    </section>
  );
}

function PRPreview() {
  return (
    <div className="mt-16 relative">
      <div className="absolute -inset-x-20 -inset-y-10 bg-gradient-to-t from-indigo-500/10 via-purple-500/5 to-transparent blur-3xl pointer-events-none" />
      <div className="relative mx-auto max-w-4xl rounded-xl border border-border bg-background/70 backdrop-blur-xl shadow-2xl shadow-indigo-500/10 overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/40">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="size-3 rounded-full bg-red-400/70" />
              <span className="size-3 rounded-full bg-yellow-400/70" />
              <span className="size-3 rounded-full bg-green-400/70" />
            </div>
            <span className="ml-3 text-xs font-mono text-muted-foreground">
              acme-org / payments-service — PR #412
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2.5 py-0.5 text-xs font-medium">
            <GitPullRequest className="size-3" />
            Review in 23s
          </span>
        </div>

        <div className="grid sm:grid-cols-[1fr_1.2fr] divide-x divide-border">
          <div className="p-5 text-left">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <GitBranch className="size-3.5" />
              <span className="font-mono">
                feat/retry-policy → main
              </span>
            </div>
            <div className="mt-3 rounded-lg bg-muted/50 p-3 font-mono text-xs leading-relaxed">
              <div className="text-muted-foreground">
                src/retry.ts
              </div>
              <div className="mt-2 space-y-0.5">
                <div className="text-red-500/90">
                  - await wait(delay);
                </div>
                <div className="text-emerald-500/90">
                  + await wait(delay * 2 ** attempt);
                </div>
                <div className="text-muted-foreground/70">
                  &nbsp;&nbsp;if (attempt &lt; maxRetries) &#123;
                </div>
              </div>
            </div>
          </div>

          <div className="p-5 text-left space-y-3">
            <div className="flex items-start gap-3">
              <div className="size-7 shrink-0 rounded-md bg-gradient-to-br from-indigo-500 to-purple-500 grid place-items-center">
                <Sparkles className="size-3.5 text-white" />
              </div>
              <div className="flex-1 text-xs">
                <div className="font-medium">RepoMind</div>
                <div className="mt-1 text-muted-foreground leading-relaxed">
                  This exponential backoff matches the pattern in{" "}
                  <span className="font-mono text-indigo-500">
                    shared-retry-lib
                  </span>
                  . Consider importing{" "}
                  <span className="font-mono text-indigo-500">
                    exponentialBackoff()
                  </span>{" "}
                  from there — it already handles jitter.
                </div>
                <div className="mt-3 flex gap-2">
                  <button className="inline-flex items-center gap-1 rounded-md bg-foreground text-background px-2.5 py-1 text-[11px] font-medium">
                    <Check className="size-3" />
                    Commit fix
                  </button>
                  <button className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1 text-[11px] font-medium">
                    Fix with AI
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
