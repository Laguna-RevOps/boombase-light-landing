const logos = ["Acme Corp", "Globex", "Initech", "Umbrella", "Wonka", "Stark"];

const LogoStrip = () => (
  <section className="py-12 border-y border-border bg-secondary/50">
    <div className="container">
      <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-8">
        Trusted by teams at
      </p>
      <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
        {logos.map((name) => (
          <span key={name} className="font-display text-lg font-semibold text-muted-foreground/60 select-none">
            {name}
          </span>
        ))}
      </div>
    </div>
  </section>
);

export default LogoStrip;
