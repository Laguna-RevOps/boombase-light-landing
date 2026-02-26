import iconRocket from "@/assets/icon-rocket.webp";
import iconHands from "@/assets/icon-hands.webp";
import iconChecklist from "@/assets/icon-checklist.png";

const sections = [
  {
    tag: "Speed",
    title: "Launch delivery pods",
    titleAccent: "in days, not months",
    description:
      "Stop waiting on long hiring cycles. Boombit assembles nearshore delivery pods — developers, QA, DevOps — and has them embedded with your team in under 10–15 days.",
    img: iconRocket,
    reversed: false,
  },
  {
    tag: "Collaboration",
    title: "Work together",
    titleAccent: "as one team",
    description:
      "Same time zone, same standup, same Slack channels. Our engineers integrate directly into your workflows — no offshore friction, no communication gaps.",
    img: iconHands,
    reversed: true,
  },
  {
    tag: "Quality",
    title: "Ship with confidence,",
    titleAccent: "every sprint",
    description:
      "Rigorous vetting, continuous QA, and delivery management built in. We don't just send résumés — we own delivery outcomes alongside you.",
    img: iconChecklist,
    reversed: false,
  },
];

const AlternatingSections = () => (
  <section id="features" className="py-24 md:py-32">
    <div className="container space-y-28 md:space-y-36">
      {sections.map((s, i) => (
        <div
          key={i}
          className={`flex flex-col gap-12 md:gap-16 items-center ${
            s.reversed ? "md:flex-row-reverse" : "md:flex-row"
          }`}
        >
          <div className="flex-1 space-y-4 max-w-lg">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">{s.tag}</span>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight text-foreground">
              {s.title}{" "}
              <span className="font-accent font-normal text-primary">{s.titleAccent}</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">{s.description}</p>
          </div>
          <div className="flex-1 w-full flex justify-center">
            <div className="w-64 md:w-72 aspect-square rounded-2xl bg-surface-alt border border-border flex items-center justify-center p-10">
              <img src={s.img} alt={s.tag} className="w-full h-auto" />
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default AlternatingSections;
