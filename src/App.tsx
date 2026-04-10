import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { get, set } from 'idb-keyval';
import { STICKERS, PAGES } from './constants';
import { StickerCard } from './components/StickerCard';
import { PackOpener } from './components/PackOpener';
import { LayoutGrid, BookOpen, Package, Trophy, Info, Wrench, Check, X, Image as ImageIcon, Trash2, Upload, Waves, CircleDot, ExternalLink } from 'lucide-react';

export default function App() {
  const [unlockedIds, setUnlockedIds] = useState<Set<number>>(new Set());
  const [customImages, setCustomImages] = useState<Record<number, { data: string; filename: string }>>({});
  const [currentPage, setCurrentPage] = useState(1);
  const [view, setView] = useState<'album' | 'shop' | 'service'>('album');
  const [isServiceAuth, setIsServiceAuth] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState(false);

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'GIRAWEB64') {
      setIsServiceAuth(true);
      setPasswordError(false);
    } else {
      setPasswordError(true);
      setPasswordInput('');
    }
  };
  const [showStats, setShowStats] = useState(false);
  const [bubbles, setBubbles] = useState<{ id: number; left: string; size: string; delay: string }[]>([]);

  // Generate bubbles
  useEffect(() => {
    const newBubbles = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: `${Math.random() * 20 + 10}px`,
      delay: `${Math.random() * 10}s`,
    }));
    setBubbles(newBubbles);
  }, []);

  // Load from localStorage & IndexedDB
  useEffect(() => {
    const savedUnlocked = localStorage.getItem('tivoli_album_unlocked');
    if (savedUnlocked) {
      try {
        const parsed = JSON.parse(savedUnlocked);
        if (Array.isArray(parsed)) {
          setUnlockedIds(new Set(parsed));
        }
      } catch (e) {
        console.error('Failed to parse unlocked stickers:', e);
      }
    }
    
    // Cleanup old localStorage large data if present
    localStorage.removeItem('tivoli_custom_images');
    
    // Load images from IndexedDB (async)
    get('tivoli_custom_images').then(savedImages => {
      if (savedImages) {
        setCustomImages(savedImages);
      }
    }).catch(err => console.error('Failed to load images from IndexedDB:', err));
  }, []);

  // Save to localStorage - only if not empty or after initial load
  useEffect(() => {
    if (unlockedIds.size > 0) {
      localStorage.setItem('tivoli_album_unlocked', JSON.stringify(Array.from(unlockedIds)));
    }
  }, [unlockedIds]);

  // Save to IndexedDB
  useEffect(() => {
    if (Object.keys(customImages).length > 0 || localStorage.getItem('tivoli_custom_images_migrated')) {
      set('tivoli_custom_images', customImages)
        .catch(err => console.error('Failed to save images to IndexedDB:', err));
      localStorage.setItem('tivoli_custom_images_migrated', 'true');
    }
  }, [customImages]);

  const handleImageUpload = (id: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const filename = file.name;
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setCustomImages(prev => ({ ...prev, [id]: { data: base64String, filename } }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = (id: number) => {
    setCustomImages(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const handleStickersFound = (ids: number[]) => {
    console.log('Stickers found:', ids);
    setUnlockedIds(prev => {
      const next = new Set(prev);
      ids.forEach(id => next.add(id));
      return next;
    });
  };

  const toggleSticker = (id: number) => {
    setUnlockedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const activePage = PAGES.find(p => p.id === currentPage)!;
  const pageStickers = STICKERS.filter(s => s.id >= activePage.stickerRange[0] && s.id <= activePage.stickerRange[1]);
  
  const totalUnlocked = unlockedIds.size;
  const progress = Math.round((totalUnlocked / 50) * 100);

  return (
    <div className="min-h-screen relative overflow-hidden pb-20">
      {/* Aquatic Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Water Polo Graphics */}
        <div className="absolute inset-0 opacity-10">
          <Waves className="absolute top-20 -left-10 w-64 h-64 text-tivoli-light rotate-12" />
          <CircleDot className="absolute bottom-40 -right-10 w-48 h-48 text-tivoli-aqua -rotate-12" />
          <Waves className="absolute bottom-10 left-1/4 w-40 h-40 text-tivoli-light opacity-50" />
          <CircleDot className="absolute top-1/3 right-1/4 w-24 h-24 text-tivoli-light opacity-30" />
        </div>
        
        {bubbles.map(bubble => (
          <div
            key={bubble.id}
            className="bubble"
            style={{
              left: bubble.left,
              width: bubble.size,
              height: bubble.size,
              animationDelay: bubble.delay,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <header className="water-gradient text-white py-8 px-4 sticky top-0 z-50 shadow-2xl wave-bg">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
          <div className="flex items-center gap-4">
            <motion.div 
              animate={{ y: [0, -5, 0], rotate: [3, -3, 3] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-tivoli-blue shadow-xl relative"
            >
              <Trophy className="w-10 h-10 relative z-10" />
              <CircleDot className="absolute -bottom-2 -right-2 w-8 h-8 text-tivoli-aqua fill-white" />
            </motion.div>
            <div>
              <h1 className="text-3xl font-display font-black tracking-tighter leading-none">TIVOLI SWIMMING CLUB</h1>
              <p className="text-tivoli-aqua text-xs font-bold uppercase tracking-[0.2em] mt-1">Digital Sticker Collection</p>
            </div>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-black text-white/60 uppercase tracking-widest">Album Progress</span>
                <span className="text-lg font-black text-tivoli-aqua">{totalUnlocked}/50</span>
              </div>
              <div className="w-56 h-3 bg-black/20 rounded-full overflow-hidden border border-white/10">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className="h-full bg-gradient-to-r from-tivoli-aqua to-tivoli-light shadow-[0_0_15px_rgba(127,255,212,0.5)]"
                />
              </div>
            </div>
            <button 
              onClick={() => setShowStats(!showStats)}
              className="p-3 bg-white/10 hover:bg-white/20 rounded-2xl transition-all border border-white/10 backdrop-blur-sm"
            >
              <Info className="w-6 h-6 text-tivoli-aqua" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 mt-12 relative z-10">
        {/* Navigation Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-white/40 backdrop-blur-xl p-1.5 rounded-2xl shadow-2xl border border-white/40 flex gap-2 flex-wrap justify-center">
            <button
              onClick={() => {
                if (view === 'service' && isServiceAuth) {
                  localStorage.removeItem('tivoli_last_pack_open');
                }
                setView('album');
                setIsServiceAuth(false);
                setPasswordInput('');
                setPasswordError(false);
              }}
              className={`flex items-center gap-3 px-8 py-3 rounded-xl font-black uppercase tracking-wider text-sm transition-all ${
                view === 'album' ? 'bg-tivoli-blue text-white shadow-lg scale-105' : 'text-slate-600 hover:bg-white/50'
              }`}
            >
              <BookOpen className="w-5 h-5" />
              <span>Album</span>
            </button>
            <button
              onClick={() => {
                if (view === 'service' && isServiceAuth) {
                  localStorage.removeItem('tivoli_last_pack_open');
                }
                setView('shop');
                setIsServiceAuth(false);
                setPasswordInput('');
                setPasswordError(false);
              }}
              className={`flex items-center gap-3 px-8 py-3 rounded-xl font-black uppercase tracking-wider text-sm transition-all ${
                view === 'shop' ? 'bg-tivoli-blue text-white shadow-lg scale-105' : 'text-slate-600 hover:bg-white/50'
              }`}
            >
              <Package className="w-5 h-5" />
              <span>Shop</span>
            </button>
            <button
              onClick={() => setView('service')}
              className={`flex items-center gap-3 px-8 py-3 rounded-xl font-black uppercase tracking-wider text-sm transition-all ${
                view === 'service' ? 'bg-tivoli-blue text-white shadow-lg scale-105' : 'text-slate-600 hover:bg-white/50'
              }`}
            >
              <Wrench className="w-5 h-5" />
              <span>Servizio</span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {view === 'album' ? (
            <motion.div
              key="album"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-10"
            >
              {/* Page Selector */}
              <div className="flex flex-wrap justify-center gap-3">
                {PAGES.map(page => (
                  <button
                    key={page.id}
                    onClick={() => setCurrentPage(page.id)}
                    className={`px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all border-2 ${
                      currentPage === page.id
                        ? 'bg-tivoli-light border-tivoli-light text-white shadow-[0_0_20px_rgba(0,174,239,0.3)] scale-110'
                        : 'bg-white/60 border-white text-slate-500 hover:border-tivoli-light hover:text-tivoli-light backdrop-blur-sm'
                    }`}
                  >
                    {page.title}
                  </button>
                ))}
              </div>

              {/* Page Content */}
              <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200">
                <div className="bg-slate-50 p-10 border-b border-slate-200">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-1.5 h-10 bg-tivoli-light rounded-full" />
                    <h2 className="text-4xl font-display font-black text-tivoli-blue uppercase tracking-tighter">
                      {activePage.title}
                    </h2>
                  </div>
                  <p className="text-slate-500 font-bold text-lg ml-6">{activePage.description}</p>
                </div>

                <div className="p-10 bg-slate-200/30">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-10">
                    {pageStickers.map(sticker => (
                      <div key={sticker.id} className="flex flex-col gap-3">
                        <StickerCard
                          sticker={sticker}
                          isUnlocked={unlockedIds.has(sticker.id)}
                          customImageUrl={customImages[sticker.id]?.data}
                          customFilename={customImages[sticker.id]?.filename}
                        />
                        <div className="text-center mt-2">
                          <p className={`text-[14px] font-black uppercase tracking-tight transition-colors ${unlockedIds.has(sticker.id) ? 'text-tivoli-blue' : 'text-slate-400'}`}>
                            {sticker.name}
                          </p>
                          <p className="text-[10px] font-black text-tivoli-blue/30 uppercase tracking-[0.3em] mt-1">
                            Figurina #{sticker.id.toString().padStart(2, '0')}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : view === 'shop' ? (
            <motion.div
              key="shop"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              className="flex justify-center py-12"
            >
              <PackOpener onStickersFound={handleStickersFound} customImages={customImages} />
            </motion.div>
          ) : (
            <motion.div
              key="service"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              className="glass-card rounded-[2.5rem] p-10 space-y-8"
            >
              {!isServiceAuth ? (
                <div className="max-w-md mx-auto py-12 text-center space-y-6">
                  <div className="w-20 h-20 bg-tivoli-blue/10 rounded-3xl flex items-center justify-center text-tivoli-blue mx-auto mb-4">
                    <Wrench className="w-10 h-10" />
                  </div>
                  <h2 className="text-3xl font-display font-black text-tivoli-blue uppercase tracking-tighter">Accesso Riservato</h2>
                  <p className="text-slate-500 font-bold">Inserisci la password per accedere agli strumenti di servizio.</p>
                  
                  <form onSubmit={handlePasswordSubmit} className="space-y-4">
                    <input
                      type="password"
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder="Password..."
                      className={`w-full px-6 py-4 rounded-2xl border-2 transition-all outline-none text-center font-bold text-lg ${
                        passwordError ? 'border-red-500 bg-red-50' : 'border-slate-200 focus:border-tivoli-blue'
                      }`}
                    />
                    {passwordError && (
                      <p className="text-red-500 text-sm font-bold animate-bounce">Password errata! Riprova.</p>
                    )}
                    <button
                      type="submit"
                      className="w-full py-4 bg-tivoli-blue text-white rounded-2xl font-black uppercase tracking-widest hover:bg-tivoli-light transition-all shadow-xl"
                    >
                      Accedi
                    </button>
                  </form>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-center bg-tivoli-blue/5 p-6 rounded-3xl border border-tivoli-blue/10">
                    <div>
                      <h2 className="text-3xl font-display font-black text-tivoli-blue uppercase tracking-tighter">Pagina di Servizio</h2>
                      <p className="text-slate-500 font-bold">Gestisci singolarmente ogni figurina dell'album.</p>
                      <p className="text-tivoli-light text-xs font-black uppercase mt-2">Nota: Le immagini predefinite sono caricate da Google Drive.</p>
                    </div>
                    <div className="flex flex-col gap-3">
                      <button 
                        onClick={() => {
                          setUnlockedIds(new Set(STICKERS.map(s => s.id)));
                          alert("Tutte le figurine sono state sbloccate nell'album!");
                        }}
                        className="px-8 py-4 bg-tivoli-blue text-white rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-tivoli-light transition-all shadow-xl flex items-center gap-3"
                      >
                        <Check className="w-5 h-5" />
                        Sblocca Tutto l'Album
                      </button>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => setUnlockedIds(new Set())}
                          className="flex-1 px-4 py-2 bg-red-500 text-white rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-red-600 transition-colors shadow-lg"
                        >
                          Svuota Album
                        </button>
                        <button 
                          onClick={() => {
                            localStorage.removeItem('tivoli_last_pack_open');
                            alert("Timer pacchetti resettato!");
                          }}
                          className="flex-1 px-4 py-2 bg-slate-500 text-white rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-slate-600 transition-colors shadow-lg"
                        >
                          Reset Timer
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {STICKERS.map(sticker => {
                      const isUnlocked = unlockedIds.has(sticker.id);
                      const displayUrl = customImages[sticker.id]?.data || sticker.imageUrl;
                      return (
                        <div 
                          key={sticker.id}
                          className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${
                            isUnlocked 
                              ? 'bg-tivoli-blue/10 border-tivoli-blue shadow-inner' 
                              : 'bg-white/50 border-slate-200'
                          }`}
                        >
                          <div className="flex justify-between w-full items-center">
                            <span className="text-lg font-black text-tivoli-blue">#{sticker.id}</span>
                            {sticker.imageUrl && (
                              <div className="group relative">
                                <Info className="w-4 h-4 text-tivoli-light cursor-help" />
                                <div className="absolute bottom-full right-0 mb-2 p-2 bg-black text-white text-[8px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                                  URL: {sticker.imageUrl.substring(0, 40)}...
                                </div>
                              </div>
                            )}
                          </div>
                          <p className="text-[12px] font-black text-tivoli-blue uppercase text-center line-clamp-1 mb-1">{sticker.name}</p>
                          
                          {/* Image Management */}
                          <div className="flex flex-col items-center gap-2 w-full">
                            {displayUrl ? (
                              <div className="relative group/img w-full aspect-[3/4] rounded-lg overflow-hidden border border-tivoli-light/20 bg-white">
                                <img 
                                  src={displayUrl} 
                                  alt={sticker.name} 
                                  className="w-full h-full object-cover"
                                  referrerPolicy="no-referrer"
                                  onError={(e) => {
                                    (e.target as HTMLImageElement).src = 'https://placehold.co/300x400?text=Errore+Link+Google';
                                  }}
                                />
                                <div className="absolute top-0 left-0 right-0 bg-black/40 text-white text-[8px] py-1 px-2 font-black uppercase tracking-tighter">
                                  {customImages[sticker.id] ? 'Personalizzata' : 'Predefinita'}
                                </div>
                                {customImages[sticker.id] && (
                                  <>
                                    <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-[8px] py-1 px-2 truncate font-bold">
                                      {customImages[sticker.id].filename}
                                    </div>
                                    <button 
                                      onClick={() => removeImage(sticker.id)}
                                      className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-md opacity-0 group-hover/img:opacity-100 transition-opacity"
                                    >
                                      <Trash2 className="w-3 h-3" />
                                    </button>
                                  </>
                                )}
                              </div>
                            ) : (
                              <div className="w-full aspect-[3/4] border-2 border-dashed border-slate-200 rounded-lg flex flex-col items-center justify-center gap-1 bg-slate-50">
                                <ImageIcon className="w-6 h-6 text-slate-300" />
                                <span className="text-[8px] font-black text-slate-400 uppercase">Nessuna Immagine</span>
                              </div>
                            )}
                            
                            <label className="w-full py-2 bg-white border border-slate-200 rounded-xl flex items-center justify-center gap-2 cursor-pointer hover:bg-slate-50 transition-all shadow-sm">
                              <Upload className="w-3 h-3 text-tivoli-blue" />
                              <span className="text-[10px] font-black text-tivoli-blue uppercase">Sostituisci</span>
                              <input 
                                type="file" 
                                accept="image/*" 
                                className="hidden" 
                                onChange={(e) => handleImageUpload(sticker.id, e)}
                              />
                            </label>
                          </div>

                          <div className="flex gap-2 w-full">
                            <button
                              onClick={() => toggleSticker(sticker.id)}
                              className={`flex-1 py-2 rounded-xl flex items-center justify-center gap-2 transition-all font-black uppercase text-[10px] tracking-widest ${
                                isUnlocked 
                                  ? 'bg-tivoli-blue text-white' 
                                  : 'bg-slate-200 text-slate-400 hover:bg-tivoli-light hover:text-white'
                              }`}
                            >
                              {isUnlocked ? (
                                <><Check className="w-3 h-3" /> Sbloccata</>
                              ) : (
                                <><X className="w-3 h-3" /> Bloccata</>
                              )}
                            </button>
                            {sticker.imageUrl && (
                              <a
                                href={sticker.imageUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 bg-slate-100 text-slate-500 rounded-xl hover:bg-tivoli-blue hover:text-white transition-all flex items-center justify-center"
                                title="Apri link originale"
                              >
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Stats Modal */}
      <AnimatePresence>
        {showStats && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-tivoli-blue/40 backdrop-blur-sm"
            onClick={() => setShowStats(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <h3 className="text-2xl font-display font-bold text-tivoli-blue mb-6">Statistiche Album</h3>
              <div className="space-y-4">
                {PAGES.map(page => {
                  const unlockedInPage = STICKERS.filter(s => 
                    s.page === page.id && unlockedIds.has(s.id)
                  ).length;
                  const totalInPage = page.stickerRange[1] - page.stickerRange[0] + 1;
                  const pageProgress = Math.round((unlockedInPage / totalInPage) * 100);

                  return (
                    <div key={page.id} className="space-y-1">
                      <div className="flex justify-between text-sm font-bold">
                        <span className="text-slate-700">{page.title}</span>
                        <span className="text-tivoli-blue">{unlockedInPage}/{totalInPage}</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-tivoli-light transition-all duration-500"
                          style={{ width: `${pageProgress}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              <button
                onClick={() => setShowStats(false)}
                className="w-full mt-8 py-3 bg-tivoli-blue text-white rounded-xl font-bold hover:bg-tivoli-light transition-colors"
              >
                Chiudi
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Nav (Mobile) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-2 flex justify-around md:hidden z-50">
        <button 
          onClick={() => {
            if (view === 'service' && isServiceAuth) {
              localStorage.removeItem('tivoli_last_pack_open');
            }
            setView('album');
            setIsServiceAuth(false);
            setPasswordInput('');
            setPasswordError(false);
          }}
          className={`flex flex-col items-center p-2 ${view === 'album' ? 'text-tivoli-blue' : 'text-slate-400'}`}
        >
          <BookOpen className="w-6 h-6" />
          <span className="text-[10px] font-bold">Album</span>
        </button>
        <button 
          onClick={() => {
            if (view === 'service' && isServiceAuth) {
              localStorage.removeItem('tivoli_last_pack_open');
            }
            setView('shop');
            setIsServiceAuth(false);
            setPasswordInput('');
            setPasswordError(false);
          }}
          className={`flex flex-col items-center p-2 ${view === 'shop' ? 'text-tivoli-blue' : 'text-slate-400'}`}
        >
          <Package className="w-6 h-6" />
          <span className="text-[10px] font-bold">Pacchetti</span>
        </button>
        <button 
          onClick={() => setView('service')}
          className={`flex flex-col items-center p-2 ${view === 'service' ? 'text-tivoli-blue' : 'text-slate-400'}`}
        >
          <Wrench className="w-6 h-6" />
          <span className="text-[10px] font-bold">Servizio</span>
        </button>
        <button 
          onClick={() => setShowStats(true)}
          className="flex flex-col items-center p-2 text-slate-400"
        >
          <LayoutGrid className="w-6 h-6" />
          <span className="text-[10px] font-bold">Stats</span>
        </button>
      </div>
    </div>
  );
}
