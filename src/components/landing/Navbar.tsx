import { Button } from "@/components/ui/button";
import logo from "@/assets/boombit-logo-dark.png";

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
    <div className="container flex h-16 items-center justify-between">
      <img src={logo} alt="Boombit" className="h-8 w-auto" />
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground">
        <a href="#features" className="hover:text-primary transition-colors">Features</a>
        <a href="#tools" className="hover:text-primary transition-colors">Tools</a>
        <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
        <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
      </div>
      <Button size="sm">Request a Talent Proposal</Button>
    </div>
  </nav>
);

export default Navbar;
