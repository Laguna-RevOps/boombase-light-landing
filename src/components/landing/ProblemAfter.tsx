const ProblemAfter = () => (
  <section className="py-24 md:py-32 bg-secondary/50">
    <div className="container max-w-5xl">
      <h2 className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
        Before & After Boombit
      </h2>
      <p className="text-center text-muted-foreground mb-16 max-w-xl mx-auto">
        See what changes when your team switches to a unified platform.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Problem */}
        <div className="rounded-xl border border-border bg-background p-8 space-y-5">
          <span className="inline-block px-3 py-1 rounded-full bg-destructive/10 text-destructive text-xs font-semibold">
            The Problem
          </span>
          {["Scattered tools, lost context", "Manual handoffs every sprint", "Zero visibility into bottlenecks", "Endless status meetings"].map(
            (item, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="mt-1 block h-2 w-2 shrink-0 rounded-full bg-destructive/60" />
                <p className="text-muted-foreground">{item}</p>
              </div>
            )
          )}
        </div>

        {/* After */}
        <div className="rounded-xl border-2 border-accent/30 bg-background p-8 space-y-5 shadow-lg shadow-accent/5">
          <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold">
            After Boombit
          </span>
          {["Single source of truth for every project", "Automated handoffs & notifications", "Real-time dashboards for the whole team", "Async updates replace most meetings"].map(
            (item, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="mt-1 block h-2 w-2 shrink-0 rounded-full bg-accent" />
                <p className="text-foreground font-medium">{item}</p>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  </section>
);

export default ProblemAfter;
