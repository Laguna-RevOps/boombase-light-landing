const footerLinks = [
  { heading: "Product", links: ["Features", "Pricing", "Changelog", "Roadmap"] },
  { heading: "Company", links: ["About", "Blog", "Careers", "Press"] },
  { heading: "Resources", links: ["Docs", "API Reference", "Community", "Status"] },
  { heading: "Legal", links: ["Privacy", "Terms", "Security", "GDPR"] },
];

const Footer = () => (
  <footer className="border-t border-border py-16">
    <div className="container">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
        <div className="col-span-2 md:col-span-1">
          <span className="font-display text-xl font-bold text-foreground">
            Boombit<span className="text-accent">.</span>
          </span>
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
            Ship better products, faster.
          </p>
        </div>
        {footerLinks.map((col) => (
          <div key={col.heading}>
            <h4 className="font-semibold text-sm text-foreground mb-3">{col.heading}</h4>
            <ul className="space-y-2">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-12 pt-8 border-t border-border text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Boombit Inc. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
