import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "Is there a free plan?", a: "Yes — Boombit Base is free for up to 5 team members with unlimited projects. Paid plans unlock advanced analytics, SSO, and priority support." },
  { q: "How does Boombit compare to Jira?", a: "Boombit is purpose-built for speed. Less configuration, faster onboarding, and a modern UI your team will actually enjoy using." },
  { q: "Can I import from other tools?", a: "Absolutely. We support one-click imports from Asana, Trello, Notion, Linear, and CSV." },
  { q: "Is my data secure?", a: "Enterprise-grade encryption at rest and in transit, SOC 2 Type II certified, and GDPR compliant." },
  { q: "Do you offer an API?", a: "Yes — a full REST and GraphQL API with webhooks, so you can build custom workflows on top of Boombit." },
];

const FaqSection = () => (
  <section id="faq" className="py-24 md:py-32 bg-secondary/50">
    <div className="container max-w-2xl">
      <h2 className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
        Frequently asked questions
      </h2>
      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`faq-${i}`} className="border border-border rounded-lg px-5 bg-background">
            <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline">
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
