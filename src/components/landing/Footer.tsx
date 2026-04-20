import { Brain } from "lucide-react";
import { GithubIcon, XIcon, LinkedinIcon } from "./BrandIcons";

const cols = [
  {
    title: "Product",
    links: ["Features", "Integrations", "Pricing", "Changelog", "Roadmap"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Blog", "Customers", "Contact"],
  },
  {
    title: "Resources",
    links: ["Docs", "Guides", "API reference", "Status", "Security"],
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms", "DPA", "SOC 2", "Trust center"],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/20 mt-auto">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <div className="flex items-center gap-2">
              <div className="size-8 rounded-lg bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 grid place-items-center shadow-lg shadow-indigo-500/30">
                <Brain className="size-4 text-white" strokeWidth={2.5} />
              </div>
              <span className="font-semibold tracking-tight">RepoMind</span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground leading-relaxed">
              AI code reviews that span your entire repository portfolio.
              Built for engineering orgs that ship fast across many services.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {[GithubIcon, XIcon, LinkedinIcon].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="size-9 rounded-md border border-border bg-background grid place-items-center hover:bg-muted transition-colors"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {cols.map((c) => (
              <div key={c.title}>
                <div className="text-sm font-semibold">{c.title}</div>
                <ul className="mt-3 space-y-2">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} RepoMind, Inc. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            SOC 2 Type II · GDPR · HIPAA ready
          </p>
        </div>
      </div>
    </footer>
  );
}
