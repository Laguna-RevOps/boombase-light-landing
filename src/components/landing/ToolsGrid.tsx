import { LayoutGrid, Zap, BarChart3, Users, Shield, Globe } from "lucide-react";

const tools = [
  { icon: LayoutGrid, name: "Boards", desc: "Kanban, list, and timeline views for every workflow." },
  { icon: Zap, name: "Automations", desc: "Set triggers and actions — no code required." },
  { icon: BarChart3, name: "Dashboards", desc: "Live metrics and reports your team will actually use." },
  { icon: Users, name: "Team Spaces", desc: "Organize by squad, project, or initiative." },
  { icon: Shield, name: "Permissions", desc: "Granular roles and SSO for enterprise-grade control." },
  { icon: Globe, name: "Integrations", desc: "Connect Slack, GitHub, Figma, and 40+ more tools." },
];

const ToolsGrid = () => (
  <section id="tools" className="py-24 md:py-32">
    <div className="container max-w-5xl">
      <h2 className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
        Everything you need, nothing you don't
      </h2>
      <p className="text-center text-muted-foreground mb-16 max-w-lg mx-auto">
        A curated set of tools designed to work together seamlessly.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((t) => (
          <div
            key={t.name}
            className="group rounded-xl border border-border bg-background p-6 transition-shadow hover:shadow-lg hover:shadow-accent/5"
          >
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-accent">
              <t.icon className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground mb-1">{t.name}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{t.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ToolsGrid;
