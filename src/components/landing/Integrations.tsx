import { GitBranch, BookOpen, Activity, Bug, MessageSquare } from "lucide-react";
import {
  GithubIcon,
  SlackIcon,
  LinearIcon,
  JiraIcon,
} from "./BrandIcons";

const ints = [
  { name: "GitHub", icon: GithubIcon, category: "Git" },
  { name: "GitLab", icon: GitBranch, category: "Git" },
  { name: "Bitbucket", icon: GitBranch, category: "Git" },
  { name: "Azure DevOps", icon: GitBranch, category: "Git" },
  { name: "Linear", icon: LinearIcon, category: "Tracking" },
  { name: "Jira", icon: JiraIcon, category: "Tracking" },
  { name: "Slack", icon: SlackIcon, category: "Comms" },
  { name: "Notion", icon: BookOpen, category: "Docs" },
  { name: "Confluence", icon: BookOpen, category: "Docs" },
  { name: "Datadog", icon: Activity, category: "Obs" },
  { name: "Sentry", icon: Bug, category: "Obs" },
  { name: "MS Teams", icon: MessageSquare, category: "Comms" },
];

export function Integrations() {
  return (
    <section id="integrations" className="py-24 sm:py-32 bg-muted/30 border-y border-border">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-500">
            Integrations
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight">
            Plugs into the tools <br />
            your team already uses.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Pull context from issue trackers, docs, observability and chat —
            so reviews know the <em>why</em>, not just the diff.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {ints.map((i) => (
            <div
              key={i.name}
              className="flex items-center gap-3 rounded-lg border border-border bg-background p-4 hover:border-indigo-500/40 hover:shadow-md hover:shadow-indigo-500/5 transition-all"
            >
              <div className="size-10 rounded-md bg-muted grid place-items-center">
                <i.icon className="size-5" />
              </div>
              <div>
                <div className="text-sm font-medium">{i.name}</div>
                <div className="text-[11px] text-muted-foreground">
                  {i.category}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
