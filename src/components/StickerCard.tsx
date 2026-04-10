import React from 'react';
import { motion } from 'motion/react';
import { Sticker, StickerType } from '../types';
import { Trophy, Star, Shield, Users, CircleDot } from 'lucide-react';

interface StickerProps {
  sticker: Sticker;
  isUnlocked: boolean;
  customImageUrl?: string;
  customFilename?: string;
  onClick?: () => void;
}

export const StickerCard: React.FC<StickerProps> = ({ sticker, isUnlocked, customImageUrl, customFilename, onClick }) => {
  const getTypeIcon = () => {
    switch (sticker.type) {
      case StickerType.HOLOGRAPHIC: return <Shield className="w-4 h-4" />;
      case StickerType.GOLD: return <Trophy className="w-4 h-4" />;
      case StickerType.PUZZLE: return <Star className="w-4 h-4" />;
      default: return <Users className="w-4 h-4" />;
    }
  };

  const getStickerStyle = () => {
    if (!isUnlocked) return 'bg-slate-300/40 border-slate-400 border-dashed border-4 backdrop-blur-sm hover:bg-slate-300/60 transition-colors shadow-inner';
    
    // Special Sticker Animations
    if (sticker.id === 3) return 'sticker-silver shadow-[0_0_20px_rgba(255,255,255,0.5)]';
    if (sticker.id === 8) return 'sticker-red shadow-[0_0_20px_rgba(255,0,0,0.4)]';
    if (sticker.id === 13) return 'sticker-green shadow-[0_0_20px_rgba(0,255,0,0.4)]';
    if (sticker.id === 41) return 'sticker-puzzle-blue shadow-[0_0_20px_rgba(0,0,255,0.4)]';

    switch (sticker.type) {
      case StickerType.HOLOGRAPHIC: return 'sticker-holo shadow-[0_0_20px_rgba(255,255,255,0.5)]';
      case StickerType.GOLD: return 'sticker-gold shadow-[0_0_20px_rgba(212,175,55,0.4)]';
      case StickerType.PUZZLE: return 'bg-white shadow-lg';
      default: return 'bg-white shadow-md';
    }
  };

  const displayImageUrl = customImageUrl || sticker.imageUrl;

  return (
    <motion.div
      whileHover={isUnlocked ? { scale: 1.08, rotate: 2, zIndex: 10 } : { scale: 1.02 }}
      whileTap={isUnlocked ? { scale: 0.95 } : {}}
      onClick={onClick}
      className={`relative aspect-[3/4.2] rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all duration-500 overflow-hidden ${getStickerStyle()}`}
    >
      <div className={`absolute top-3 left-3 text-[12px] font-black z-20 ${isUnlocked ? 'opacity-50 text-white drop-shadow-md' : 'text-slate-400'}`}>
        #{sticker.id}
      </div>

      {isUnlocked ? (
        <>
          <div className="w-full h-full overflow-hidden">
            {displayImageUrl ? (
              <img 
                src={displayImageUrl} 
                alt={sticker.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className={`w-full h-full flex items-center justify-center ${sticker.type === StickerType.GOLD ? 'bg-yellow-100/50 text-yellow-600' : 'bg-tivoli-blue/10 text-tivoli-blue'}`}>
                {getTypeIcon()}
              </div>
            )}
          </div>
          {sticker.type !== StickerType.NORMAL && (
            <div className="absolute top-3 right-3 z-20">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Star className={`w-5 h-5 fill-current drop-shadow-md ${
                  sticker.id === 3 ? 'text-slate-200' :
                  sticker.id === 8 ? 'text-red-400' :
                  sticker.id === 13 ? 'text-green-400' :
                  sticker.id === 41 ? 'text-blue-400' :
                  sticker.type === StickerType.GOLD ? 'text-yellow-400' : 'text-tivoli-aqua'
                }`} />
              </motion.div>
            </div>
          )}
        </>
      ) : (
        <div className="flex flex-col items-center gap-3">
          <div className="text-slate-300 font-black text-6xl relative">
            {sticker.id}
            <CircleDot className="absolute -top-4 -right-4 w-6 h-6 text-slate-200 opacity-50" />
          </div>
          <div className="text-[12px] font-black text-slate-400 uppercase tracking-widest">
            Slot Vuoto
          </div>
        </div>
      )}
    </motion.div>
  );
};
