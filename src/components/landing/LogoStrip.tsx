const logos = ["Accenture", "Critical Mass", "Loymark", "Magnetic North", "Globant"];

const LogoStrip = () => (
  <section className="py-10 border-y border-border">
    <div className="container">
      <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-6 text-center">
        Trusted by
      </p>
      <div className="flex flex-wrap items-center justify-center gap-x-14 gap-y-4">
        {logos.map((name) => (
          <span key={name} className="text-lg font-bold text-foreground/30 select-none">
            {name}
          </span>
        ))}
      </div>
    </div>
  </section>
);

export default LogoStrip;
