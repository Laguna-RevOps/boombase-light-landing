const ProblemAfter = () => (
  <section className="py-24 md:py-32 bg-surface-alt">
    <div className="container max-w-5xl">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
        Before & <span className="font-accent font-normal text-primary">After Boombit</span>
      </h2>
      <p className="text-center text-muted-foreground mb-16 max-w-xl mx-auto">
        See what changes when your team switches to nearshore delivery pods.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Problem */}
        <div className="rounded-xl border border-border bg-background p-8 space-y-5">
          <span className="inline-block px-3 py-1 rounded-full bg-foreground/5 text-foreground text-xs font-semibold">
            The Problem Most Teams Face
          </span>
          {[
            "Hiring takes too long",
            "Internal teams are overloaded",
            "Delivery timelines are shrinking",
            "QA and infrastructure fall behind",
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="mt-1 block h-2 w-2 shrink-0 rounded-full bg-foreground/30" />
              <p className="text-muted-foreground">{item}</p>
            </div>
          ))}
        </div>

        {/* After */}
        <div className="rounded-xl bg-surface-callout p-8 space-y-5">
          <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
            After Boombit
          </span>
          {[
            "Delivery pods assembled in under 15 days",
            "Time-zone aligned, embedded engineers",
            "Managed QA & DevOps included",
            "Transparent reporting — no black boxes",
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="mt-1 block h-2 w-2 shrink-0 rounded-full bg-primary" />
              <p className="text-foreground font-medium">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ProblemAfter;
