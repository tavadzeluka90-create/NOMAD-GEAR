import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GearCard from './components/GearCard';
import DestinationInspiration from './components/DestinationInspiration';
import Footer from './components/Footer';
import FloatingBasket from './components/FloatingBasket';
import { GEAR_KITS } from './data';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow relative">
        <Hero />
        <FloatingBasket />

        {/* Collections Section */}
        <section id="collections" className="py-24 max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 lg:mb-24">
            <div className="max-w-xl">
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-[10px] font-bold text-sage-400 uppercase tracking-[0.3em] mb-4 block"
              >
                Our Curated Collections
              </motion.span>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-7xl font-display font-bold leading-tight"
              >
                Every kit tells a <br />
                different story.
              </motion.h2>
            </div>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-sage-600 font-medium max-w-md"
            >
              Whether you're planning a mountain summit or a lakeside repose, our kits are hand-selected for quality, comfort, and reliability.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {GEAR_KITS.map((kit) => (
              <GearCard 
                key={kit.id}
                id={kit.id}
                name={kit.name}
                description={kit.description}
                price={kit.price}
                period={kit.period}
                image={kit.image}
                tag={kit.tag}
              />
            ))}
          </div>
        </section>

        <DestinationInspiration />
      </main>

      <Footer />
    </div>
  );
}
