import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useBasket } from '../context/BasketContext';

interface BasketDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BasketDrawer({ isOpen, onClose }: BasketDrawerProps) {
  const { items, removeFromBasket, updateQuantity, totalPrice, totalItems } = useBasket();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Subtle Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-sage-900/5 backdrop-blur-[1px] z-[100]"
          />

          {/* Drawer as a floating card */}
          <motion.div
            initial={{ x: '120%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '120%', opacity: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            className="fixed top-24 right-6 bottom-6 w-[calc(100%-3rem)] max-w-sm bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] z-[101] flex flex-col rounded-[2.5rem] border border-sage-100 overflow-hidden"
          >
            <div className="p-6 border-b border-sage-50 flex items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-10 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-sage-900 rounded-xl flex items-center justify-center text-white shadow-lg shadow-sage-900/10">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-xl text-sage-900 leading-tight">Your Basket</h2>
                  <p className="text-[10px] text-sage-400 font-bold uppercase tracking-wider">{totalItems} {totalItems === 1 ? 'item' : 'items'}</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2.5 hover:bg-sage-50 rounded-xl transition-all border border-transparent hover:border-sage-100 text-sage-400 hover:text-sage-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center px-4">
                  <div className="relative mb-8">
                    <div className="w-24 h-24 bg-sage-50 rounded-full flex items-center justify-center">
                      <ShoppingBag className="w-10 h-10 text-sage-200" />
                    </div>
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 bg-sage-200 rounded-full blur-2xl -z-10"
                    />
                  </div>
                  <h3 className="text-sage-900 font-bold text-lg mb-2">Basket feels light</h3>
                  <p className="text-sage-400 text-sm max-w-[200px]">Add some adventure gear to start your journey.</p>
                </div>
              ) : (
                <div className="grid gap-3">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4 p-3 bg-sage-50/30 border border-sage-100 rounded-2xl hover:bg-white hover:shadow-xl hover:shadow-sage-900/5 transition-all group">
                      <div className="w-20 h-20 rounded-xl overflow-hidden bg-white border border-sage-100 flex-shrink-0 shadow-sm transition-transform group-hover:scale-105">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0 py-1">
                        <div className="flex justify-between items-start mb-1">
                          <h3 className="font-bold text-sm text-sage-900 truncate pr-2">{item.name}</h3>
                          <button 
                            onClick={() => removeFromBasket(item.id)}
                            className="text-sage-300 hover:text-red-500 transition-colors p-1"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-sage-900 font-bold text-sm mb-3">{item.price}</p>
                        
                        <div className="flex items-center gap-1 bg-white rounded-lg p-1 border border-sage-100 w-fit shadow-inner">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 px-1.5 hover:bg-sage-50 rounded transition-colors text-sage-400 hover:text-sage-900"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold font-mono text-sage-900">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 px-1.5 hover:bg-sage-50 rounded transition-colors text-sage-400 hover:text-sage-900"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-sage-50 bg-white space-y-4">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-sage-400 text-xs font-bold uppercase tracking-widest">Order Total</span>
                  <div className="flex flex-col items-end">
                    <span className="text-2xl font-display font-bold text-sage-900 leading-none">
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>
                </div>
                <button className="w-full h-14 bg-sage-900 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-sage-800 transition-all group shadow-xl shadow-sage-900/10 active:scale-[0.98]">
                  Checkout
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button 
                  onClick={onClose}
                  className="w-full text-center text-sage-400 text-xs font-bold uppercase tracking-widest hover:text-sage-900 transition-colors"
                >
                  Continue Browsing
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
