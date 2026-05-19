import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';
import { DESTINATIONS } from '../data';

export default function DestinationInspiration() {
  return (
    <section id="destinations" className="py-24 bg-sage-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <span className="text-[10px] font-bold text-sage-400 uppercase tracking-[0.3em] mb-4 block">
              Where to go next
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight">
              Destination <br /> Inspiration
            </h2>
          </div>
          <p className="text-sage-600 font-medium max-w-sm mb-2">
            Explore our curated list of hidden gems and mountain retreats, perfect for testing your new gear.
          </p>
        </div>
      </div>

      <div className="relative">
        <div className="flex gap-8 overflow-x-auto px-6 lg:px-[calc((100vw-80rem)/2+1.5rem)] py-10 no-scrollbar snap-x">
          {DESTINATIONS.map((dest) => (
            <motion.div
              key={dest.id}
              whileHover={{ y: -10, rotate: 2 }}
              className="flex-shrink-0 snap-center"
            >
              <div className="bg-white p-4 pb-12 shadow-2xl rotate-[-2deg] transition-transform w-[300px] md:w-[360px]">
                <div className="aspect-square bg-sage-100 overflow-hidden mb-6">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex items-center gap-2 mb-1">
                  <MapPin className="w-3 h-3 text-sage-400" />
                  <span className="text-[10px] font-bold text-sage-400 uppercase tracking-widest leading-none">
                    {dest.location}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold italic tracking-tight italic">
                  {dest.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Subtle decorative "film" grain overlay or just a fade */}
        <div className="absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-sage-50 to-transparent pointer-events-none" />
        <div className="absolute top-0 left-0 bottom-0 w-32 bg-gradient-to-r from-sage-50 to-transparent pointer-events-none" />
      </div>
    </section>
  );
}
