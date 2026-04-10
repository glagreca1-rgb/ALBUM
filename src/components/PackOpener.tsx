import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { STICKERS } from '../constants';
import { Sticker } from '../types';
import { Package, Sparkles, Clock } from 'lucide-react';

interface PackOpenerProps {
  onStickersFound: (stickers: number[]) => void;
  customImages: Record<number, { data: string; filename: string }>;
}

export const PackOpener: React.FC<PackOpenerProps> = ({ onStickersFound, customImages }) => {
  const [isOpening, setIsOpening] = useState(false);
  const [newStickers, setNewStickers] = useState<Sticker[]>([]);
  const [lastOpened, setLastOpened] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState<string>('');

  useEffect(() => {
    const saved = localStorage.getItem('tivoli_last_pack_open');
    if (saved) {
      setLastOpened(parseInt(saved));
    }
  }, []);

  useEffect(() => {
    if (!lastOpened) return;

    const timer = setInterval(() => {
      const now = Date.now();
      const nextAvailable = lastOpened + 24 * 60 * 60 * 1000;
      const diff = nextAvailable - now;

      if (diff <= 0) {
        setTimeLeft('');
        clearInterval(timer);
      } else {
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [lastOpened]);

  const canOpen = !lastOpened || Date.now() >= lastOpened + 24 * 60 * 60 * 1000;

  const openPack = () => {
    if (!canOpen) return;

    setIsOpening(true);
    setNewStickers([]);
    
    // Simulate pack opening delay
    setTimeout(() => {
      const found: Sticker[] = [];
      for (let i = 0; i < 5; i++) {
        const randomIndex = Math.floor(Math.random() * STICKERS.length);
        found.push(STICKERS[randomIndex]);
      }
      setNewStickers(found);
      onStickersFound(found.map(s => s.id));
      
      const now = Date.now();
      setLastOpened(now);
      localStorage.setItem('tivoli_last_pack_open', now.toString());
      setIsOpening(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col items-center gap-8 p-12 glass-card rounded-[3rem] max-w-2xl w-full">
      <div className="text-center">
        <h3 className="text-4xl font-display font-black text-tivoli-blue uppercase tracking-tighter mb-2">
          Get New Stickers!
        </h3>
        <p className="text-slate-500 font-bold">Dive into the pool and find the rarest collectibles.</p>
        <p className="text-tivoli-light text-xs font-black uppercase tracking-widest mt-2">
          Limit: 1 Pack per Day
        </p>
      </div>

      <div className="relative">
        <motion.button
          whileHover={canOpen && !isOpening ? { scale: 1.05, boxShadow: "0 20px 40px rgba(0,51,102,0.2)" } : {}}
          whileTap={canOpen && !isOpening ? { scale: 0.95 } : {}}
          onClick={openPack}
          disabled={!canOpen || isOpening}
          className={`relative group px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-white transition-all overflow-hidden ${
            !canOpen || isOpening ? 'bg-slate-400 cursor-not-allowed' : 'water-gradient'
          }`}
        >
          <div className="relative z-10 flex items-center gap-3">
            {isOpening ? (
              <Sparkles className="w-6 h-6 animate-spin text-tivoli-aqua" />
            ) : !canOpen ? (
              <Clock className="w-6 h-6" />
            ) : (
              <Package className="w-6 h-6 group-hover:rotate-12 transition-transform" />
            )}
            <span>
              {isOpening ? 'Opening Pack...' : !canOpen ? 'Next Pack in...' : 'Open Pack (5 Stickers)'}
            </span>
          </div>
          {canOpen && !isOpening && (
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
            />
          )}
        </motion.button>

        {!canOpen && timeLeft && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -bottom-10 left-0 right-0 text-center text-tivoli-blue font-black text-lg"
          >
            {timeLeft}
          </motion.div>
        )}
      </div>

      <div className="flex flex-wrap gap-4 min-h-[160px] items-center justify-center mt-4">
        <AnimatePresence mode="popLayout">
          {newStickers.map((sticker, idx) => (
            <motion.div
              key={`${sticker.id}-${idx}`}
              initial={{ scale: 0, rotate: -20, y: 50, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, y: 0, opacity: 1 }}
              transition={{ delay: idx * 0.1, type: 'spring', stiffness: 260, damping: 20 }}
              className="w-32 aspect-[3/4.2] bg-white rounded-2xl shadow-xl overflow-hidden relative"
            >
              <div className="w-full h-full relative">
                {(customImages[sticker.id] || sticker.imageUrl) ? (
                  <img 
                    src={customImages[sticker.id]?.data || sticker.imageUrl} 
                    alt={sticker.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-tivoli-blue/5 text-tivoli-blue/20">
                    <Package className="w-12 h-12" />
                  </div>
                )}
                
                {/* ID Badge */}
                <div className="absolute top-2 left-2 bg-black/40 backdrop-blur-sm text-white text-[8px] font-black px-1.5 py-0.5 rounded">
                  #{sticker.id}
                </div>

                {/* New Badge */}
                <div className="absolute top-2 right-2">
                  <div className="bg-tivoli-aqua text-tivoli-blue text-[8px] font-black px-2 py-0.5 rounded shadow-sm animate-pulse">
                    NEW!
                  </div>
                </div>

                {/* Name Overlay (Bottom) */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2 pt-4">
                  <p className="text-[9px] font-black text-white uppercase truncate leading-none">
                    {sticker.name}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
