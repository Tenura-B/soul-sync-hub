const Footer = () => (
  <footer className="py-8 border-t border-border">
    <div className="container flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
      <span className="font-serif text-lg font-bold text-gradient-gold">Soulsync</span>
      <p>© {new Date().getFullYear()} Soulsync. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
