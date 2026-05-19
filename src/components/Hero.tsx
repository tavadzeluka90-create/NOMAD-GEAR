import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen min-h-[600px] w-full overflow-hidden">
      <img
        src="/src/assets/images/camping_hero_png_1779089207154.png"
        alt="Camping under the stars"
        className="absolute inset-0 w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      
      {/* Overlay - subtle gradient to make text readable */}
      <div className="absolute inset-0 bg-gradient-to-t from-sage-900/40 via-transparent to-sage-900/20" />

      <div className="relative h-full max-w-7xl mx-auto px-6 flex flex-col justify-center items-start">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold text-white uppercase tracking-widest mb-6 lg:mb-8">
            Quality Equipment Rentals
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-display font-bold leading-[0.95] tracking-tight mb-6">
            Rent the Wild, <br />
            Leave the Noise.
          </h1>
          <p className="text-lg md:text-xl text-white/90 font-medium mb-10 max-w-lg leading-relaxed">
            Premium camping kits delivered for your next escape. Curated gear for professional trekkers and weekend wanderers alike.
          </p>
          <div className="flex flex-wrap gap-4">
          </div>
        </motion.div>
      </div>

      {/* Decorative side rail text */}
      <div className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 rotate-90 origin-right">
        <span className="text-[10px] font-bold text-white/40 uppercase tracking-[0.5em] whitespace-nowrap">
          Escape the City • Discover the Wild • Nomad Gear 2026
        </span>
      </div>
    </section>
  );
}
