import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "How fast can you deploy a team?", a: "Most delivery pods are assembled and embedded within 10–15 business days, depending on role complexity and stack requirements." },
  { q: "What time zones do your engineers work in?", a: "Our nearshore teams are based in Latin America, covering ET, CT, and PT working hours with real-time overlap." },
  { q: "Do you replace our internal team?", a: "No — we augment. Our engineers plug into your existing workflows, tools, and rituals as an extension of your team." },
  { q: "How does pricing work?", a: "Transparent monthly rates per engineer with no hidden fees. Download our pricing guide for detailed breakdowns by role and seniority." },
  { q: "What if a team member isn't the right fit?", a: "We offer a rapid replacement guarantee. If someone isn't meeting expectations, we swap them out within days — no penalties." },
];

const FaqSection = () => (
  <section id="faq" className="py-24 md:py-32 bg-surface-alt">
    <div className="container max-w-2xl">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
        Frequently asked <span className="font-accent font-normal text-primary">questions</span>
      </h2>
      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`faq-${i}`} className="border border-border rounded-xl px-5 bg-background">
            <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FaqSection;
