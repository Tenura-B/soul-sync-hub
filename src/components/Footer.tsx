import { Instagram, Twitter, Facebook, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="py-12 sm:py-16 relative overflow-hidden bg-secondary/10 border-t border-border">
    {/* Subtle Overlay */}
    <div className="absolute inset-0 bg-background/40 backdrop-blur-[1px] pointer-events-none"></div>
    
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="flex flex-col items-center mb-10 sm:mb-12 md:mb-16">
        <span className="font-serif text-5xl sm:text-6xl md:text-8xl lg:text-[10rem] font-black text-gradient-gold mb-4 tracking-[0.1em] leading-[1.2] uppercase">
          Soulsync
        </span>
      </div>
      
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 text-xs sm:text-sm text-muted-foreground/70 border-t border-border/30 pt-8 sm:pt-10">
        <div className="md:flex-1 flex justify-center md:justify-start gap-4 sm:gap-5">
          <a href="#" className="text-white hover:text-primary transition-colors">
            <Instagram size={20} />
          </a>
          <a href="#" className="text-white hover:text-primary transition-colors">
            <Twitter size={20} />
          </a>
          <a href="#" className="text-white hover:text-primary transition-colors">
            <Facebook size={20} />
          </a>
          <a href="#" className="text-white hover:text-primary transition-colors">
            <Youtube size={20} />
          </a>
        </div>
        
        <div className="md:flex-1 text-center order-last md:order-none">
          <p>© {new Date().getFullYear()} SOULSYNC. All rights reserved.</p>
        </div>
        
        <div className="md:flex-1 flex justify-center md:justify-end gap-4 sm:gap-6">
          <Link to="/cookie-policy" className="hover:text-primary transition-colors">Cookie Policy</Link>
          <Link to="/terms-of-use" className="hover:text-primary transition-colors">Terms of Use</Link>
          <Link to="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
