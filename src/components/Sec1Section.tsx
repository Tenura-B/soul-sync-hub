import sec1 from "@/assets/sec 1.jpeg";
import apple from "@/assets/apple.svg";

const Sec1Section = () => {
  return (
    <section className="w-full py-32 relative overflow-hidden flex items-center min-h-[70vh]">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${sec1})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px]"></div>
      </div>

      <div className="container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12">
          <div className="text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif font-bold text-foreground leading-tight mb-6">
              Find Calm with Daily{" "}
              <span className="text-gradient-gold">Meditation and Mindfulness</span>{" "}
              Practices
            </h2>
            <p className="text-base md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto md:mx-0">
              Experience the power of presence with our curated collection of mindfulness practices. 
              From stress relief to deep sleep, we provide the tools you need to navigate life 
              with more clarity and ease.
            </p>
          </div>
          <div className="flex justify-center md:justify-end">
            <img 
              src={apple} 
              alt="Apple Download" 
              className="w-full max-w-[280px] md:max-w-[340px] h-auto transition-transform hover:scale-105" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sec1Section;
