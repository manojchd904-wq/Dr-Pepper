import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Clock, Lock, ShieldAlert } from 'lucide-react';

export function LimitedDrop({ dropImage }: { dropImage: string }) {
  const [timeLeft, setTimeLeft] = useState({ h: 4, m: 12, s: 59 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.s > 0) return { ...prev, s: prev.s - 1 };
        if (prev.m > 0) return { ...prev, m: prev.m - 1, s: 59 };
        if (prev.h > 0) return { ...prev, h: prev.h - 1, m: 59, s: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="drop" className="py-24 relative overflow-hidden bg-black/50 border-y border-drp-neon/20">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[2px] bg-drp-neon/30 blur-sm transform rotate-45"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[2px] bg-drp-neon/30 blur-sm transform -rotate-45"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col md:flex-row items-center gap-12 lg:gap-24">
        
        {/* Left: Content */}
        <div className="md:w-1/2 flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 bg-drp-neon/10 border border-drp-neon/50 text-drp-neon px-4 py-1.5 rounded-full text-xs font-bold tracking-[0.2em] w-fit">
            <span className="w-2 h-2 rounded-full bg-drp-neon animate-pulse"></span>
            LIMITED DROP ZERO
          </div>
          
          <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter text-white">
            DARK MATT<span className="text-drp-neon">E</span>R <br/>EDITION
          </h2>
          
          <p className="text-drp-silver font-medium max-w-md">
            Encased in unreflective Vantablack coating, infused with notes of black cherry and cosmic vanilla. Only 500 cases manufactured globally. Never to be restocked.
          </p>

          <div className="glass p-6 rounded-2xl flex flex-col gap-4 mt-4 border-white/10 relative overflow-hidden group">
            <div className="absolute inset-0 bg-drp-neon/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="flex justify-between items-end">
              <div>
                <p className="text-xs text-drp-silver font-bold tracking-widest mb-2 flex items-center gap-2">
                  <Clock className="w-4 h-4" /> DROP LOCKS IN:
                </p>
                <div className="flex gap-4 font-display text-4xl md:text-5xl font-black text-white">
                  <span>0{timeLeft.h}</span><span className="text-drp-neon">:</span>
                  <span>{timeLeft.m < 10 ? `0${timeLeft.m}` : timeLeft.m}</span><span className="text-drp-neon">:</span>
                  <span>{timeLeft.s < 10 ? `0${timeLeft.s}` : timeLeft.s}</span>
                </div>
              </div>
            </div>

            <div className="w-full bg-black/50 rounded-full h-2 mt-2 overflow-hidden border border-white/5">
              <motion.div 
                className="bg-drp-neon h-full"
                initial={{ width: '100%' }}
                animate={{ width: '12%' }}
                transition={{ duration: 10, ease: 'linear' }}
              />
            </div>
            <p className="text-xs text-drp-neon font-bold tracking-widest text-right mt-1">12% STOCK REMAINING</p>

          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-drp-neon text-white w-full py-5 rounded-xl font-black tracking-[0.2em] text-lg hover:box-glow transition-all flex justify-center items-center gap-3 relative overflow-hidden"
          >
            <Lock className="w-5 h-5" /> REVEAL EARLY ACCESS
            {/* Glitch overlay line */}
            <div className="absolute inset-0 w-full h-[2px] bg-white/50 animate-[translate-y_2s_infinite]"></div>
          </motion.button>
        </div>

        {/* Right: Drop Visual */}
        <div className="md:w-1/2 w-full flex justify-center">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="relative px-8 py-12 glass rounded-3xl w-full max-w-md aspect-[4/5] flex items-center justify-center group"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-drp-neon/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl"></div>
            
            {dropImage ? (
              <img src={dropImage} alt="Limited Drop Box" className="w-full h-full object-cover rounded-xl filter drop-shadow-2xl" />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center opacity-30 gap-4">
                <ShieldAlert className="w-16 h-16 text-white" />
                <span className="font-bold tracking-widest text-white">ASSET CLASSIFIED</span>
              </div>
            )}
            
            {/* Floating Badges */}
            <div className="absolute -top-4 -right-4 bg-drp-dark border border-drp-neon text-drp-neon px-4 py-2 rounded-full font-bold text-xs tracking-widest transform rotate-12 shadow-[0_0_15px_rgba(255,30,56,0.3)]">
              MINT / 500
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
