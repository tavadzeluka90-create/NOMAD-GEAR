import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Loader2, Check, ShoppingCart } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useAuth } from '../hooks/useAuth';
import { useBasket } from '../context/BasketContext';

interface GearCardProps {
  id: string;
  name: string;
  description: string;
  price: string;
  period: string;
  image: string;
  tag: string;
  key?: string | number;
}

export default function GearCard({ id, name, description, price, period, image, tag }: GearCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const { user } = useAuth();
  const { addToBasket } = useBasket();

  const handleAddToBasket = () => {
    setIsAdding(true);
    addToBasket({ id, name, price, image });
    setTimeout(() => {
      setIsAdding(false);
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 2000);
    }, 600);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative bg-white rounded-3xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.06)] transition-all hover:shadow-[0_12px_48px_rgba(0,0,0,0.12)]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="aspect-[4/3] overflow-hidden relative">
        <motion.img
          src={image}
          alt={name}
          animate={{ scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.6 }}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-bold text-sage-900 uppercase tracking-wider">
            {tag}
          </span>
        </div>
      </div>

      <div className="p-8">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-2xl font-display font-bold leading-tight group-hover:text-sage-500 transition-colors">
            {name}
          </h3>
          <div className="flex flex-col items-end">
            <span className="text-xl font-display font-bold text-sage-900 leading-none">{price}</span>
            <span className="text-[10px] text-sage-400 font-bold uppercase tracking-wider">{period}</span>
          </div>
        </div>
        <p className="text-sage-600/80 leading-relaxed mb-6 text-sm">
          {description}
        </p>
        
        <div className="relative h-14 mt-6">
          <motion.button 
            onClick={handleAddToBasket}
            disabled={isAdding || isAdded}
            animate={{ 
              opacity: isHovered || isAdding || isAdded ? 1 : 0.8,
              y: isHovered || isAdding || isAdded ? 0 : 5,
              backgroundColor: isAdded ? '#4CAF50' : (isHovered || isAdding ? '#7C8F6E' : 'transparent'),
              color: isHovered || isAdding || isAdded ? '#fdfdfb' : '#313a2d',
              borderColor: isAdded ? '#4CAF50' : (isHovered || isAdding ? '#7C8F6E' : '#e9eddf')
            }}
            className="w-full h-full border-2 rounded-2xl flex items-center justify-center gap-2 font-bold transition-all group/btn disabled:cursor-not-allowed"
          >
            {isAdding ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : isAdded ? (
              <>
                <Check className="w-5 h-5" />
                Added to Basket
              </>
            ) : (
              <>
                Add to Basket
                <ShoppingCart className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
