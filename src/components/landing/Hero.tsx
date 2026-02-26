import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-abstract.jpg";

const Hero = () => (
  <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden">
    <div className="absolute inset-0 opacity-10">
      <img src={heroImg} alt="" className="w-full h-full object-cover" aria-hidden="true" />
    </div>
    <div className="container relative z-10 text-center max-w-3xl mx-auto">
      <span className="inline-block mb-4 px-3 py-1 rounded-full bg-secondary text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        Now in Public Beta
      </span>
      <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight text-foreground animate-fade-up">
        Ship faster with <span className="text-accent">Boombit Base</span>
      </h1>
      <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed animate-fade-up [animation-delay:150ms] opacity-0">
        The all-in-one platform that helps modern teams launch, iterate, and scale — without the chaos.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4 animate-fade-up [animation-delay:300ms] opacity-0">
        <Button size="lg" variant="accent">Start for Free</Button>
        <Button size="lg" variant="outline-light">Book a Demo</Button>
      </div>
    </div>
  </section>
);

export default Hero;
