import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart } from 'lucide-react';
import { useBasket } from '../context/BasketContext';
import BasketDrawer from './BasketDrawer';

export default function FloatingBasket() {
  const [isVisible, setIsVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { totalItems } = useBasket();

  useEffect(() => {
    const handleScroll = () => {
      // Show basket when user scrolls past 600px (roughly after hero)
      setIsVisible(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <AnimatePresence>
        {isVisible && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: 50 }}
            onClick={() => setIsOpen(true)}
            className="fixed right-6 bottom-12 z-[90] bg-white text-sage-900 border border-sage-100 shadow-2xl shadow-sage-900/10 p-4 rounded-3xl flex items-center gap-4 group hover:bg-sage-900 hover:text-white transition-all duration-500 active:scale-95"
          >
            <div className="relative">
              <ShoppingCart className="w-6 h-6" />
              {totalItems > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-3 -right-3 bg-sage-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white group-hover:border-sage-900 group-hover:bg-white group-hover:text-sage-900 transition-colors"
                >
                  {totalItems}
                </motion.span>
              )}
            </div>
            
            <div className="flex flex-col items-start pr-2">
              <span className="text-[10px] font-bold uppercase tracking-widest leading-none mb-1 opacity-60">Basket</span>
              <span className="font-display font-bold text-sm leading-none">View Cart</span>
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      <BasketDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
