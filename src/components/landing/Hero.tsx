import { Button } from "@/components/ui/button";
import iconTeam from "@/assets/icon-team.png";

const Hero = () => (
  <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
    <div className="container relative z-10 flex flex-col md:flex-row items-center gap-12 md:gap-16">
      <div className="flex-1 max-w-2xl">
        <h1 className="text-4xl sm:text-5xl md:text-[3.5rem] font-bold leading-[1.1] tracking-tight text-foreground animate-fade-up">
          Deploy elite developers, engineers, DevOps, QA, and data teams{" "}
          <span className="font-accent text-primary">
            —fast and without long-term risk.
          </span>
        </h1>
        <p className="mt-6 text-lg text-muted-foreground leading-relaxed animate-fade-up [animation-delay:150ms] opacity-0">
          Build Faster. Scale Smarter. Nearshore Delivery Pods in Days. Time-zone aligned. Fully managed. Ready to start in under 10–15 days.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4 animate-fade-up [animation-delay:300ms] opacity-0">
          <Button size="lg">Request a Talent Proposal</Button>
          <Button size="lg" variant="outline">Download Our Pricing Guide</Button>
        </div>
      </div>
      <div className="flex-1 flex justify-center animate-fade-up [animation-delay:200ms] opacity-0">
        <div className="w-64 md:w-80 aspect-square rounded-2xl bg-surface-alt border border-border flex items-center justify-center p-8">
          <img src={iconTeam} alt="Team illustration" className="w-full h-auto opacity-80" />
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
