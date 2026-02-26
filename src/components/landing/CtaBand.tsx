import { Button } from "@/components/ui/button";

const CtaBand = () => (
  <section className="py-20 md:py-28 bg-primary">
    <div className="container text-center max-w-2xl">
      <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
        Ready to build faster?
      </h2>
      <p className="text-primary-foreground/70 mb-10 text-lg">
        Join thousands of teams already shipping with Boombit Base. Free to start, no credit card required.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Button size="lg" variant="accent">Get Started Free</Button>
        <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
          Talk to Sales
        </Button>
      </div>
    </div>
  </section>
);

export default CtaBand;
