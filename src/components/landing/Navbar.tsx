import { Button } from "@/components/ui/button";

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
    <div className="container flex h-16 items-center justify-between">
      <span className="font-display text-xl font-bold tracking-tight text-foreground">
        Boombit<span className="text-accent">.</span>
      </span>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
        <a href="#features" className="hover:text-foreground transition-colors">Features</a>
        <a href="#tools" className="hover:text-foreground transition-colors">Tools</a>
        <a href="#faq" className="hover:text-foreground transition-colors">FAQ</a>
      </div>
      <Button size="sm" variant="accent">Get Started</Button>
    </div>
  </nav>
);

export default Navbar;
