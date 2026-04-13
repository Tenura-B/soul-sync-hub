import { Headphones, ListMusic, Moon } from "lucide-react";
import p1 from "@/assets/p1.png";
import p2 from "@/assets/p2.png";
import p3 from "@/assets/p3.png";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const steps = [
  {
    icon: ListMusic,
    title: "Choose Your Session",
    description:
      "Browse a library of 50+ guided meditations covering sleep, focus, stress relief, and self-discovery.",
  },
  {
    icon: Headphones,
    title: "Add Ambient Sounds",
    description:
      "Layer calming soundscapes — gentle rain, ocean waves, or forest ambience — for a fully immersive experience.",
  },
  {
    icon: Moon,
    title: "Relax And Drift Off",
    description:
      "Let a soothing 7–15 minute session ease your mind, reduce stress, and guide you into restful sleep.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24 section-fade">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-12">
              3 Easy Steps To <br />
              <span className="text-gradient-gold">Unwind Before Sleep</span>
            </h2>

            <div className="space-y-10">
              {steps.map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/15 flex items-center justify-center">
                    <step.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1 font-sans">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <motion.button
                className={cn(
                  "bg-gradient-gold text-primary-foreground font-medium py-3 px-8 rounded-full",
                  "transition-all hover:opacity-90 active:scale-95 shadow-lg shadow-primary/20",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                )}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started
              </motion.button>
            </div>
          </div>

          <div className="flex justify-center relative mt-12 md:mt-0">
            {/* Mobile View: Stacked and centered */}
            <div className="flex flex-col items-center gap-8 md:hidden w-full">
              <img
                src={p1}
                alt="Soulsync app screen 1"
                className="w-2/3 max-w-[240px] rounded-2xl shadow-2xl relative z-10"
                loading="lazy"
              />
              <img
                src={p2}
                alt="Soulsync app screen 2"
                className="w-2/3 max-w-[240px] rounded-2xl shadow-2xl relative z-20"
                loading="lazy"
              />
            </div>

            {/* Desktop View: Keep as is */}
            <div className="hidden md:block relative w-full max-w-md">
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
  );
};

export default HowItWorksSection;
