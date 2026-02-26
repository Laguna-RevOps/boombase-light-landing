import { Code, Monitor, Database, TestTube, Cloud, Users } from "lucide-react";

const tools = [
  { icon: Code, name: "Full-Stack Development", desc: "React, Node, Python, .NET — matched to your stack and standards." },
  { icon: Monitor, name: "Front-End Engineering", desc: "Pixel-perfect UI builds with design-system discipline." },
  { icon: Database, name: "Data & Analytics", desc: "Pipelines, dashboards, and data engineering talent on demand." },
  { icon: TestTube, name: "QA & Automation", desc: "Manual and automated testing woven into every sprint." },
  { icon: Cloud, name: "DevOps & Cloud", desc: "CI/CD, IaC, and cloud infra managed by certified engineers." },
  { icon: Users, name: "Delivery Pods", desc: "Pre-built squads — PM, devs, QA — ready to ship as a unit." },
];

const ToolsGrid = () => (
  <section id="tools" className="py-24 md:py-32">
    <div className="container max-w-5xl">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
        Capabilities <span className="font-accent font-normal text-primary">your team needs</span>
      </h2>
      <p className="text-center text-muted-foreground mb-16 max-w-lg mx-auto">
        From individual engineers to full delivery pods — we scale with your roadmap.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((t) => (
          <div
            key={t.name}
            className="group rounded-xl border border-border bg-background p-6 transition-shadow hover:shadow-md"
          >
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-surface-callout text-primary">
              <t.icon className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-1">{t.name}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{t.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ToolsGrid;
