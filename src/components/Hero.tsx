import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown, Play } from 'lucide-react';

export function Hero({ heroImage }: { heroImage: string }) {
  const { scrollY } = useScroll();
  
  // Parallax effects
  const yImage = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacityText = useTransform(scrollY, [0, 500], [1, 0]);
  const scaleText = useTransform(scrollY, [0, 500], [1, 0.9]);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background with radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-drp-red)_0%,_var(--color-drp-dark)_70%)] opacity-40 z-0"></div>
      
      {/* Animated Fizz Particles */}
      <div className="absolute inset-0 z-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white opacity-20 blur-[1px]"
            style={{
              width: Math.random() * 8 + 4 + 'px',
              height: Math.random() * 8 + 4 + 'px',
              left: Math.random() * 100 + '%',
              bottom: '-10%',
            }}
            animate={{
              y: ['0vh', '-110vh'],
              x: [0, Math.random() * 50 - 25],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              ease: 'linear',
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      {/* Main Center Image */}
      <motion.div 
        style={{ y: yImage }}
        initial={{ scale: 0.8, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute z-10 w-[80%] md:w-[40%] max-w-[600px] h-[70vh] flex items-center justify-center"
      >
        <div className="relative w-full h-full">
          <div className="absolute inset-0 bg-drp-neon blur-[100px] opacity-20 rounded-full animate-pulse"></div>
          {heroImage ? (
            <img src={heroImage} alt="Dr Pepper Can" className="w-full h-full object-contain filter drop-shadow-[0_0_50px_rgba(255,30,56,0.5)] relative z-10" />
          ) : (
            <div className="w-full h-full bg-drp-gray rounded-2xl animate-pulse"></div>
          )}
        </div>
      </motion.div>

      {/* Hero Content */}
      <motion.div 
        style={{ opacity: opacityText, scale: scaleText }}
        className="relative z-20 flex flex-col items-center text-center mt-32 md:mt-0 pointer-events-none"
      >
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-6xl md:text-8xl lg:text-[10rem] font-black italic tracking-tighter leading-none text-glow"
        >
          TASTE<br/>DIFFERENT
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-6 text-lg md:text-xl font-body font-medium tracking-wide text-drp-silver max-w-lg px-6"
        >
          23 signature flavors. One undeniable experience. Pour it up and feel the frequency.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-6 pointer-events-auto"
        >
          <button className="bg-white text-drp-dark px-10 py-4 font-bold text-lg tracking-widest rounded-full hover:bg-drp-neon hover:text-white hover:scale-105 transition-all duration-300 box-glow">
            EXPLORE FLAVORS
          </button>
          <button className="flex items-center gap-3 text-white font-bold tracking-widest group hover:text-drp-neon transition-colors duration-300">
            <span className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center glass group-hover:border-drp-neon transition-colors duration-300">
              <Play className="w-5 h-5 ml-1" />
            </span>
            WATCH STORY
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/50"
      >
        <span className="text-xs font-bold tracking-[0.3em]">SCROLL</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-5 h-5 text-drp-neon" />
        </motion.div>
      </motion.div>
    </section>
  );
}
