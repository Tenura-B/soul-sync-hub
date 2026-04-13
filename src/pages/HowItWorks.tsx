import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import {
  Headphones,
  ListMusic,
  Moon,
  Play,
  Sliders,
  Timer,
  ChevronRight,
} from "lucide-react";
import p1 from "@/assets/p1.png";
import p3 from "@/assets/p3.png";

const steps = [
  {
    number: "01",
    icon: ListMusic,
    title: "Choose Your Session",
    description:
      "Browse a curated library of 50+ guided meditations. Whether you need help sleeping, focusing, or releasing stress — there's a session waiting for you.",
    details: [
      "Filter by category: sleep, focus, anxiety, self-discovery",
      "Sessions range from 5 to 30 minutes",
      "New content added weekly by expert guides",
    ],
  },
  {
    number: "02",
    icon: Headphones,
    title: "Personalize Your Soundscape",
    description:
      "Layer ambient sounds on top of any guided meditation to create the perfect atmosphere for your mood and environment.",
    details: [
      "Choose from rain, ocean waves, forest, wind chimes & more",
      "Adjust volume levels independently",
      "Save your favorite sound combinations",
    ],
  },
  {
    number: "03",
    icon: Timer,
    title: "Set Your Timer",
    description:
      "Configure a sleep timer so the session fades out gently. No need to worry about your phone playing all night.",
    details: [
      "Auto-fade after session ends",
      "Custom timer from 5 to 120 minutes",
      "Gentle wake-up alarm option for morning sessions",
    ],
  },
  {
    number: "04",
    icon: Play,
    title: "Relax and Drift Off",
    description:
      "Press play and let your mind unwind. Our sessions use evidence-based breathing and visualization techniques to guide you into deep calm.",
    details: [
      "Offline mode — download for flights and commutes",
      "Track your streak and meditation minutes",
      "Bedtime reminders to build a consistent habit",
    ],
  },
];

const HowItWorks = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-16 section-fade">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">
                How <span className="text-gradient-gold">Soulsync</span> Works
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mb-10">
                Four simple steps to transform your evenings into a sanctuary of calm and mindfulness.
              </p>
            </div>
            <div className="flex justify-center relative">
              <div className="relative w-full max-w-md">
                <img
                  src={p1}
                  alt="Soulsync app screen 1"
                  className="w-3/4 rounded-2xl z-10 relative"
                  loading="lazy"
                />
                <img
                  src={p3}
                  alt="Soulsync app screen 2"
                  className="w-3/4 rounded-2xl absolute -bottom-16 -right-36 z-20"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20">
        <div className="container max-w-4xl">
          <div className="space-y-20">
            {steps.map((step, i) => (
              <div
                key={i}
                className={`grid md:grid-cols-2 gap-10 items-center ${
                  i % 2 === 1 ? "md:direction-rtl" : ""
                }`}
              >
                <div className={i % 2 === 1 ? "md:order-2" : ""}>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-5xl font-serif font-bold text-primary/20">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center">
                      <step.icon className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-3">
                    {step.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-5">
                    {step.description}
                  </p>
                  <ul className="space-y-2">
                    {step.details.map((d, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <ChevronRight className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={`flex justify-center ${i % 2 === 1 ? "md:order-1" : ""}`}>
                  <div className="w-48 h-48 rounded-2xl bg-secondary/50 border border-border flex items-center justify-center">
                    <step.icon className="w-16 h-16 text-primary/30" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-card">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            Ready to begin your journey?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Start with a free 7-day trial. No credit card required.
          </p>
          <Link
            to="/#contact"
            className="inline-block px-8 py-3.5 rounded-full bg-gradient-gold text-primary-foreground font-medium text-lg hover:opacity-90 transition-opacity"
          >
            Get Started Free
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HowItWorks;
