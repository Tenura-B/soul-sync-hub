import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import medi11 from "@/assets/medi11.jfif";
import medi12 from "@/assets/medi12.jpg";
import medi13 from "@/assets/medi13.jfif";
import medi14 from "@/assets/medi14.jpg";

export const HarmonySection = () => {
  return (
    <section className="py-24">
      <div className="container grid grid-cols-1 md:grid-cols-2 items-center gap-12">
        <div className="text-center md:text-left">
          <span className="block mb-4 text-xs md:text-sm text-primary font-medium">
            Better every day
          </span>
          <h3 className="text-3xl sm:text-4xl md:text-6xl font-serif font-bold text-foreground">
            Find Your <span className="text-gradient-gold">Inner Harmony</span>
          </h3>
          <p className="text-base md:text-lg text-muted-foreground my-4 md:my-6 leading-relaxed max-w-lg mx-auto md:mx-0">
            Every moment is an opportunity to pause, breathe, and reconnect. 
            Discover a curated library of sessions designed to bring balance to your busy life.
          </p>
          <button className={cn(
            "bg-gradient-gold text-primary-foreground font-medium py-3 px-8 rounded-full",
            "transition-all hover:opacity-90 active:scale-95 shadow-lg shadow-primary/20",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 mx-auto md:mx-0"
          )}>
            Explore sessions
          </button>
        </div>
        <ShuffleGrid />
      </div>
    </section>
  );
};

const shuffle = (array: (typeof squareData)) => {
  let currentIndex = array.length,
    randomIndex;

  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex],
    ];
  }

  return [...array];
};

const squareData = [
  { id: 1, src: medi11 },
  { id: 2, src: medi12 },
  { id: 3, src: medi13 },
  { id: 4, src: medi14 },
  { id: 5, src: medi11 },
  { id: 6, src: medi12 },
  { id: 7, src: medi13 },
  { id: 8, src: medi14 },
  { id: 9, src: medi11 },
  { id: 10, src: medi12 },
  { id: 11, src: medi13 },
  { id: 12, src: medi14 },
  { id: 13, src: medi11 },
  { id: 14, src: medi12 },
  { id: 15, src: medi13 },
  { id: 16, src: medi14 },
];

const ShuffleGrid = () => {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [squares, setSquares] = useState(shuffle(squareData));

  useEffect(() => {
    const shuffleSquares = () => {
      setSquares(shuffle(squareData));
      timeoutRef.current = setTimeout(shuffleSquares, 3000);
    };

    shuffleSquares();

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="grid grid-cols-4 grid-rows-4 h-[450px] gap-2">
      {squares.map((sq) => (
        <motion.div
          key={sq.id}
          layout
          transition={{ duration: 1.5, type: "spring" }}
          className="w-full h-full rounded-xl overflow-hidden bg-secondary"
          style={{
            backgroundImage: `url(${sq.src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></motion.div>
      ))}
    </div>
  );
};

export default HarmonySection;
