import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import {
  Brain,
  Heart,
  Moon,
  Shield,
  Sparkles,
  Sun,
  Clock,
  Users,
  Leaf,
  ChevronRight,
  Star,
} from "lucide-react";
import appSingle from "@/assets/app-single.png";

const coreBenefits = [
  {
    icon: Moon,
    title: "Better Sleep",
    description:
      "Fall asleep faster with guided sessions that use progressive muscle relaxation and breathing techniques. Studies show guided meditation can reduce the time to fall asleep by up to 50%.",
    stat: "50%",
    statLabel: "faster sleep onset",
  },
  {
    icon: Brain,
    title: "Sharper Focus",
    description:
      "Strengthen your attention span with mindfulness exercises. Regular practice rewires neural pathways associated with concentration, helping you stay present during work and daily tasks.",
    stat: "3x",
    statLabel: "improved concentration",
  },
  {
    icon: Heart,
    title: "Emotional Balance",
    description:
      "Build emotional resilience with body scan meditations and breathing techniques. Learn to observe your feelings without judgment and respond to challenges with clarity.",
    stat: "40%",
    statLabel: "less daily anxiety",
  },
  {
    icon: Shield,
    title: "Stress Relief",
    description:
      "Release daily tension with quick 5-minute sessions designed for busy schedules. Practice anywhere — at home, during your commute, or on a break at work.",
    stat: "5 min",
    statLabel: "is all you need",
  },
];

const additionalBenefits = [
  {
    icon: Sun,
    title: "Morning Energy",
    description: "Start each day with intention through energizing routines and gratitude practices.",
  },
  {
    icon: Sparkles,
    title: "Self-Discovery",
    description: "Explore reflective journeys and wisdom traditions to deepen your self-awareness.",
  },
  {
    icon: Clock,
    title: "Flexible Sessions",
    description: "From 5-minute quick resets to 30-minute deep dives — fit meditation into any schedule.",
  },
  {
    icon: Users,
    title: "Expert Guides",
    description: "Sessions crafted by certified meditation teachers with decades of combined experience.",
  },
  {
    icon: Leaf,
    title: "Nature Sounds",
    description: "Immerse yourself in high-quality ambient recordings from forests, oceans, and mountains.",
  },
  {
    icon: Star,
    title: "Progress Tracking",
    description: "Watch your mindfulness streak grow and celebrate milestones on your meditation journey.",
  },
];

const Benefits = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-16 section-fade">
        <div className="container text-center">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">
            The Benefits of <span className="text-gradient-gold">Soulsync</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A mindful companion crafted to help you live with more clarity, calm, and purpose every single day.
          </p>
        </div>
      </section>

      {/* Core Benefits with Stats */}
      <section className="py-16">
        <div className="container max-w-5xl">
          <div className="space-y-16">
            {coreBenefits.map((b, i) => (
              <div
                key={i}
                className={`grid md:grid-cols-5 gap-8 items-center ${
                  i % 2 === 1 ? "" : ""
                }`}
              >
                <div className={`md:col-span-3 ${i % 2 === 1 ? "md:order-2" : ""}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center">
                      <b.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
                      {b.title}
                    </h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{b.description}</p>
                </div>

                <div
                  className={`md:col-span-2 flex justify-center ${
                    i % 2 === 1 ? "md:order-1" : ""
                  }`}
                >
                  <div className="w-44 h-44 rounded-2xl bg-secondary/50 border border-border flex flex-col items-center justify-center">
                    <span className="text-4xl font-serif font-bold text-gradient-gold">
                      {b.stat}
                    </span>
                    <span className="text-sm text-muted-foreground mt-1">{b.statLabel}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* App showcase */}
      <section className="py-16 bg-card">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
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
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
                Everything you need in{" "}
                <span className="text-gradient-gold">one app</span>
              </h2>
              <ul className="space-y-4">
                {[
                  "Guided meditations for every mood and moment",
                  "Layered ambient soundscapes you can customize",
                  "Offline mode for uninterrupted practice",
                  "Daily reminders to stay consistent",
                  "Beautiful progress insights and streaks",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <ChevronRight className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Additional benefits grid */}
      <section className="py-20">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground text-center mb-12">
            And so much <span className="text-gradient-gold">more</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {additionalBenefits.map((b, i) => (
              <div
                key={i}
                className="p-6 rounded-xl bg-secondary/50 border border-border hover:border-primary/30 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center mb-4 group-hover:bg-primary/25 transition-colors">
                  <b.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2 font-sans">
                  {b.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {b.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-card">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            Experience the difference
          </h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Join thousands who have transformed their sleep and wellbeing with Soulsync.
          </p>
          <Link
            to="/#contact"
            className="inline-block px-8 py-3.5 rounded-full bg-gradient-gold text-primary-foreground font-medium text-lg hover:opacity-90 transition-opacity"
          >
            Start Free Trial
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Benefits;
