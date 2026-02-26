import { Button } from "@/components/ui/button";
import logo from "@/assets/boombit-logo-dark.png";

const footerLinks = [
  { heading: "Services", links: ["Staff Augmentation", "Delivery Pods", "DevOps & Cloud", "QA Automation"] },
  { heading: "Company", links: ["Our Work", "Insights", "Careers", "About Us"] },
  { heading: "Legal", links: ["Privacy Policy", "Terms of Service"] },
];

const Footer = () => (
  <footer className="border-t border-border py-16">
    <div className="container">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
        <div className="col-span-2 md:col-span-2 space-y-4">
          <img src={logo} alt="Boombit" className="h-8 w-auto" />
          <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
            Nearshore delivery pods in days. Time-zone aligned.
          </p>
          <Button size="sm">Contact Us</Button>
        </div>
        {footerLinks.map((col) => (
          <div key={col.heading}>
            <h4 className="font-semibold text-sm text-foreground mb-3">{col.heading}</h4>
            <ul className="space-y-2">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-12 pt-8 border-t border-border text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Boombit. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
