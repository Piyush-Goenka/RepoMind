import {
  Network,
  GitPullRequest,
  ShieldCheck,
  Workflow,
  MessagesSquare,
  Zap,
  FileCode2,
  Layers,
} from "lucide-react";

const features = [
  {
    icon: Network,
    title: "Multi-repo context",
    body: "The only reviewer that understands dependencies across your entire org. Changes in one repo get reviewed against the APIs and consumers in all the others.",
    highlight: true,
  },
  {
    icon: GitPullRequest,
    title: "Line-by-line reviews",
    body: "Inline comments on every diff, the moment a PR is opened. Walkthrough, TL;DR, and architectural sequence diagrams included.",
  },
  {
    icon: Zap,
    title: "One-click fixes",
    body: "Accept suggested patches in one click, or hit “Fix with AI” to let RepoMind open a follow-up PR for the harder ones.",
  },
  {
    icon: ShieldCheck,
    title: "Security & SAST built-in",
    body: "40+ linters, SAST scanners and secret detectors run in isolated sandboxes on every PR. No extra wiring.",
  },
  {
    icon: MessagesSquare,
    title: "Chat inside the PR",
    body: "Ask RepoMind to explain reasoning, generate unit tests, write docstrings, or open a Linear issue — all from PR comments.",
  },
  {
    icon: Workflow,
    title: "Cross-repo refactors",
    body: "Rename an internal API in one service? RepoMind flags every consumer across every repo that needs updating, in the same review.",
  },
  {
    icon: FileCode2,
    title: "Issue → PR planner",
    body: "Turn a Linear, Jira or GitHub issue into a Coding Plan with file references and an initial implementation PR.",
  },
  {
    icon: Layers,
    title: "Semantic code graph",
    body: "A LanceDB-backed index of every repo in your org. Sub-second retrieval even across 50,000+ PRs per day.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-500">
            Features
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight">
            Everything CodeRabbit does — <br />
            across <span className="gradient-text">every repo you own.</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Single-repo reviewers miss the blast radius of a change. RepoMind
            treats your portfolio as one system, so reviews catch what others
            can&apos;t.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  body,
  highlight,
}: {
  icon: React.ElementType;
  title: string;
  body: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`group relative rounded-xl border p-6 transition-all hover:-translate-y-0.5 ${
        highlight
          ? "lg:col-span-2 border-indigo-500/40 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-transparent"
          : "border-border bg-background hover:border-foreground/20"
      }`}
    >
      <div
        className={`inline-flex size-10 items-center justify-center rounded-lg ${
          highlight
            ? "bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/30"
            : "bg-muted text-foreground"
        }`}
      >
        <Icon className="size-5" />
      </div>
      <h3 className="mt-4 text-base font-semibold tracking-tight">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
        {body}
      </p>
      {highlight && (
        <span className="absolute top-5 right-5 inline-flex items-center gap-1 rounded-full bg-indigo-500/10 text-indigo-500 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
          Only on RepoMind
        </span>
      )}
    </div>
  );
}
