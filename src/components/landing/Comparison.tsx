import { Check, X } from "lucide-react";

const rows = [
  { label: "Line-by-line PR reviews", a: true, b: true },
  { label: "One-click fixes & Fix-with-AI", a: true, b: true },
  { label: "40+ linters & SAST sandboxed", a: true, b: true },
  { label: "Chat inside PR comments", a: true, b: true },
  { label: "Cross-repo dependency awareness", a: true, b: false },
  { label: "Breaking-change detection for sibling services", a: true, b: false },
  { label: "Org-wide semantic code graph", a: true, b: false },
  { label: "Shared-library version drift alerts", a: true, b: false },
  { label: "Issue → multi-repo Coding Plan", a: true, b: false },
];

export function Comparison() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-500">
            How we compare
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight">
            Same reviews you love. <br />
            <span className="gradient-text">Portfolio-wide context.</span>
          </h2>
        </div>

        <div className="mt-14 rounded-2xl border border-border overflow-hidden bg-background">
          <div className="grid grid-cols-[1.5fr_1fr_1fr] text-sm">
            <div className="p-5 bg-muted/50 border-b border-border" />
            <div className="p-5 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border-b border-border text-center">
              <div className="font-semibold">RepoMind</div>
              <div className="text-[11px] text-indigo-500 uppercase tracking-wider mt-0.5">
                Multi-repo
              </div>
            </div>
            <div className="p-5 bg-muted/50 border-b border-border text-center">
              <div className="font-semibold text-muted-foreground">
                Single-repo AI reviewers
              </div>
              <div className="text-[11px] text-muted-foreground/70 mt-0.5">
                &nbsp;
              </div>
            </div>

            {rows.map((r, i) => (
              <div key={r.label} className="contents">
                <div
                  className={`p-4 px-5 ${
                    i !== rows.length - 1 ? "border-b border-border" : ""
                  }`}
                >
                  {r.label}
                </div>
                <div
                  className={`p-4 px-5 text-center bg-indigo-500/[0.03] ${
                    i !== rows.length - 1 ? "border-b border-border" : ""
                  }`}
                >
                  {r.a ? (
                    <Check className="inline size-4 text-emerald-500" />
                  ) : (
                    <X className="inline size-4 text-muted-foreground/50" />
                  )}
                </div>
                <div
                  className={`p-4 px-5 text-center ${
                    i !== rows.length - 1 ? "border-b border-border" : ""
                  }`}
                >
                  {r.b ? (
                    <Check className="inline size-4 text-emerald-500" />
                  ) : (
                    <X className="inline size-4 text-muted-foreground/50" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
