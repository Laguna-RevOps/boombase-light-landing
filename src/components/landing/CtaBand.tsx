import { Button } from "@/components/ui/button";

const CtaBand = () => (
  <section id="contact" className="py-20 md:py-28 bg-primary">
    <div className="container text-center max-w-2xl">
      <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
        Ready to scale your team?
      </h2>
      <p className="text-primary-foreground/80 mb-10 text-lg">
        Get a custom talent proposal in 48 hours. No commitment, no long contracts.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Button size="lg" className="bg-background text-foreground hover:bg-background/90">
          Request a Talent Proposal
        </Button>
        <Button size="lg" variant="outline" className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
          Download Pricing Guide
        </Button>
      </div>
    </div>
  </section>
);

export default CtaBand;
