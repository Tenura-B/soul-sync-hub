import { Headphones, ListMusic, Moon } from "lucide-react";
import appPhones from "@/assets/app-phones.png";

const steps = [
  {
    icon: ListMusic,
    title: "Choose your session",
    description:
      "Browse a library of 50+ guided meditations covering sleep, focus, stress relief, and self-discovery.",
  },
  {
    icon: Headphones,
    title: "Add ambient sounds",
    description:
      "Layer calming soundscapes — gentle rain, ocean waves, or forest ambience — for a fully immersive experience.",
  },
  {
    icon: Moon,
    title: "Relax and drift off",
    description:
      "Let a soothing 7–15 minute session ease your mind, reduce stress, and guide you into restful sleep.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24 section-fade">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="flex justify-center">
            <img
              src={appPhones}
              alt="Soulsync app screens"
              className="max-w-sm w-full"
              loading="lazy"
              width={800}
              height={900}
            />
          </div>

          <div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-12">
              3 easy steps to <br />
              <span className="text-gradient-gold">unwind before sleep</span>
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
