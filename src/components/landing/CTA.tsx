import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="relative overflow-hidden rounded-3xl border border-indigo-500/30 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 p-10 sm:p-16 text-center">
          <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 size-[500px] rounded-full bg-indigo-500/30 blur-[100px] pointer-events-none" />

          <div className="relative">
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
              Review every repo. <br className="sm:hidden" />
              <span className="gradient-text">Ship with confidence.</span>
            </h2>
            <p className="mt-5 max-w-xl mx-auto text-lg text-muted-foreground">
              Install RepoMind on your entire org in under 90 seconds. Free
              forever on public repos. No credit card, no seat minimums.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="#"
                className="group inline-flex items-center justify-center gap-2 rounded-md bg-foreground text-background px-6 h-11 text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Start free — install now
                <ArrowRight className="size-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center rounded-md border border-border bg-background/60 backdrop-blur px-6 h-11 text-sm font-medium hover:bg-muted transition-colors"
              >
                Book a demo
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
