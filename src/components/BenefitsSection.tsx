import { Brain, Heart, Shield, Sparkles, Sun, Zap } from "lucide-react";
import appSingle from "@/assets/app-single.png";

const benefits = [
  {
    icon: Moon,
    title: "Better Sleep",
    description: "Fall asleep faster with calming guided sessions designed to quiet a restless mind.",
  },
  {
    icon: Brain,
    title: "Sharper Focus",
    description: "Train your attention and boost productivity with mindfulness exercises throughout the day.",
  },
  {
    icon: Heart,
    title: "Emotional Balance",
    description: "Build resilience and manage anxiety with breathing techniques and body scan meditations.",
  },
  {
    icon: Shield,
    title: "Stress Relief",
    description: "Release daily tension with quick 5-minute sessions you can do anywhere — at home or on the go.",
  },
  {
    icon: Sparkles,
    title: "Self-Discovery",
    description: "Explore reflective journeys and wisdom traditions to deepen your self-awareness.",
  },
  {
    icon: Sun,
    title: "Morning Energy",
    description: "Start your day with intention through energizing morning routines and gratitude practices.",
  },
];

import { Moon } from "lucide-react";

const BenefitsSection = () => {
  return (
    <section id="benefits" className="py-24 bg-card">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Why choose <span className="text-gradient-gold">Soulsync</span>?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A mindful companion crafted to help you live with more clarity, calm, and purpose every single day.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((b, i) => (
            <div
              key={i}
              className="p-6 rounded-xl bg-secondary/50 border border-border hover:border-primary/30 transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center mb-4 group-hover:bg-primary/25 transition-colors">
                <b.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2 font-sans">{b.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{b.description}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <img
            src={appSingle}
            alt="Soulsync meditation player"
            className="max-w-xs w-full"
            loading="lazy"
            width={600}
            height={700}
          />
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
