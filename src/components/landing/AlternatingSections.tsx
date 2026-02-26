const sections = [
  {
    tag: "Workflow",
    title: "Streamline every step of your pipeline",
    description:
      "From ideation to deployment, Boombit Base connects your tools so nothing falls through the cracks. Automate the boring parts and focus on building.",
    reversed: false,
  },
  {
    tag: "Collaboration",
    title: "Real-time collaboration, zero friction",
    description:
      "Comments, threads, and live cursors built right in. Keep your team aligned without switching tabs or context.",
    reversed: true,
  },
  {
    tag: "Analytics",
    title: "Insights that actually move the needle",
    description:
      "Dashboards that surface what matters. Track velocity, spot bottlenecks, and ship with confidence every sprint.",
    reversed: false,
  },
];

const AlternatingSections = () => (
  <section id="features" className="py-24 md:py-32">
    <div className="container space-y-24 md:space-y-32">
      {sections.map((s, i) => (
        <div
          key={i}
          className={`flex flex-col gap-12 md:gap-16 items-center ${
            s.reversed ? "md:flex-row-reverse" : "md:flex-row"
          }`}
        >
          <div className="flex-1 space-y-4 max-w-lg">
            <span className="text-xs font-semibold uppercase tracking-widest text-accent">{s.tag}</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight text-foreground">{s.title}</h2>
            <p className="text-muted-foreground leading-relaxed">{s.description}</p>
          </div>
          <div className="flex-1 w-full">
            <div className="aspect-[4/3] rounded-xl bg-secondary border border-border flex items-center justify-center">
              <span className="text-muted-foreground/40 font-display text-sm">Placeholder Image</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default AlternatingSections;
