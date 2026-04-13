import React from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    text: "Soulsync has completely changed my nighttime routine. I fall asleep so much faster now.",
    image: "https://i.pravatar.cc/150?u=1",
    name: "Sarah Jenkins",
    role: "Marketing Director",
  },
  {
    text: "The ambient sounds are so high quality. It feels like I'm actually in a forest.",
    image: "https://i.pravatar.cc/150?u=2",
    name: "Michael Chen",
    role: "Software Engineer",
  },
  {
    text: "I love the quick 5-minute sessions. Perfect for a busy workday reset.",
    image: "https://i.pravatar.cc/150?u=3",
    name: "Elena Rodriguez",
    role: "Yoga Instructor",
  },
  {
    text: "Finally an app that isn't cluttered. The interface is as calming as the meditations.",
    image: "https://i.pravatar.cc/150?u=4",
    name: "David Smith",
    role: "Graphic Designer",
  },
  {
    text: "The progress tracking keeps me motivated. 30 day streak and counting!",
    image: "https://i.pravatar.cc/150?u=5",
    name: "Jessica Taylor",
    role: "Student",
  },
  {
    text: "Best meditation app I've used. The variety of guides is impressive.",
    image: "https://i.pravatar.cc/150?u=6",
    name: "Robert Wilson",
    role: "Retired Teacher",
  },
];

export const TestimonialsColumn = (props: {
  className?: string;
  testimonials: typeof testimonials;
  duration?: number;
}) => {
  return (
    <div className={props.className}>
      <motion.div
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {props.testimonials.map(({ text, image, name, role }, i) => (
                <div
                  className="p-10 rounded-3xl border border-border bg-secondary/30 shadow-lg shadow-primary/5 w-full"
                  key={i}
                >
                  <div className="text-foreground/80 leading-relaxed">{text}</div>
                  <div className="flex items-center gap-2 mt-5">
                    <img
                      width={40}
                      height={40}
                      src={image}
                      alt={name}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div className="flex flex-col">
                      <div className="font-medium tracking-tight leading-5 text-foreground">
                        {name}
                      </div>
                      <div className="leading-5 text-muted-foreground text-sm tracking-tight">
                        {role}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  );
};

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-24 bg-background overflow-hidden">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Loved By <span className="text-gradient-gold">Thousands</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Join a global community of mindful individuals who have found their inner peace with Soulsync.
          </p>
        </div>

        <div className="flex justify-center gap-8 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[738px] overflow-hidden w-full">
          <TestimonialsColumn
            testimonials={testimonials.slice(0, 3)}
            duration={15}
            className="flex-1"
          />
          <TestimonialsColumn
            testimonials={testimonials.slice(3, 6)}
            className="hidden md:block flex-1"
            duration={20}
          />
          <TestimonialsColumn
            testimonials={testimonials.slice(0, 3)}
            className="hidden lg:block flex-1"
            duration={17}
          />
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
