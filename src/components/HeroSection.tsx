import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-[80vh] md:min-h-screen flex items-center">
      <img
        src={heroBg}
        alt="Serene meditation in a zen garden"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={800}
      />
      <div className="absolute inset-0 hero-overlay" />

      <div className="relative container pt-20">
        <div className="max-w-2xl">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-serif font-bold text-foreground leading-tight mb-6">
            Find Your Inner Peace With{" "}
            <span className="text-gradient-gold">Soulsync</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
            Discover guided meditations and calming soundscapes designed to help you unwind, 
            sleep better, and reconnect with your inner self — anytime, anywhere.
          </p>
          <Link
            to="/how-it-works"
            className="inline-block px-8 py-3.5 rounded-full bg-gradient-gold text-primary-foreground font-medium text-lg hover:opacity-90 transition-opacity"
          >
            Explore Now
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
