import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

const flavors = [
  {
    id: 1,
    name: 'CLASSIC 23',
    subtitle: 'THE ORIGINAL LEGEND',
    description: 'The authentic blend of 23 unique flavors. Often imitated, never duplicated. Deep cherry red, complex, and unforgettably fizzy.',
    color: '#8C001A',
    neon: '#ff1e38',
    imageType: 'hero', // We will map this to the hero image
  },
  {
    id: 2,
    name: 'STRAWBERRIES & CREAM',
    subtitle: 'LUXURIOUSLY SMOOTH',
    description: 'A rich, decadent swirl of ripe strawberry and silky cream layered over the iconic 23 flavors. The ultimate modern indulgence.',
    color: '#ff69b4',
    neon: '#ff1493',
    imageType: 'strawberries', 
  },
  {
    id: 3,
    name: 'CHERRY',
    subtitle: 'EXTRA BOLD. EXTRA KICK.',
    description: 'We took the subtle cherry notes of the original and cranked them past 10. A vibrant, fruit-forward hit that leaves a lasting impression.',
    color: '#550000',
    neon: '#ff003c',
    imageType: 'cherry', 
  }
];

export function FlavorsInteractive({ images }: { images: Record<string, string> }) {
  const [activeFlavor, setActiveFlavor] = useState(0);

  const current = flavors[activeFlavor];

  return (
    <section id="flavors" className="py-32 relative min-h-screen flex items-center overflow-hidden">
      {/* Dynamic Background based on active flavor */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeFlavor}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.15 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{
            background: `radial-gradient(circle at center, ${current.color} 0%, var(--color-drp-dark) 70%)`
          }}
        />
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10 flex flex-col lg:flex-row items-center gap-16">
        
        {/* Left: Text Content & Selector */}
        <div className="lg:w-1/2 flex flex-col gap-8">
          <div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 text-sm font-bold tracking-[0.3em] text-drp-silver mb-4 uppercase"
              style={{ color: current.neon }}
            >
              <Sparkles className="w-4 h-4" /> Discover Your Match
            </motion.div>
            <AnimatePresence mode="wait">
              <motion.h2 
                key={current.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-5xl md:text-7xl font-black italic tracking-tighter"
              >
                {current.name}
              </motion.h2>
            </AnimatePresence>
            
            <AnimatePresence mode="wait">
              <motion.h3
                key={current.subtitle}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-xl md:text-2xl font-bold tracking-widest text-white/70 mt-2"
              >
                {current.subtitle}
              </motion.h3>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={current.description}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-drp-silver leading-relaxed max-w-md"
            >
              {current.description}
            </motion.p>
          </AnimatePresence>

          <div className="flex flex-wrap gap-4 mt-4">
            {flavors.map((flavor, index) => (
              <button
                key={flavor.id}
                onClick={() => setActiveFlavor(index)}
                className={`flex items-center gap-3 px-6 py-3 rounded-full font-bold tracking-widest text-sm transition-all duration-300 ${
                  activeFlavor === index 
                    ? 'bg-white text-drp-dark shadow-[0_0_20px_rgba(255,255,255,0.3)]' 
                    : 'glass text-white hover:bg-white/10'
                }`}
              >
                <span 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: flavor.neon, boxShadow: activeFlavor === index ? `0 0 10px ${flavor.neon}` : 'none' }}
                />
                {flavor.name.split(' ')[0]}
              </button>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, marginTop: 20 }}
            whileInView={{ opacity: 1, marginTop: 0 }}
            viewport={{ once: true }}
            className="pt-8"
          >
            <button className="flex items-center gap-3 font-bold tracking-widest text-sm hover:text-glow transition-all group" style={{ color: current.neon }}>
              VIEW NUTRITION FACTS
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* Right: 3D Image Display */}
        <div className="lg:w-1/2 w-full h-[50vh] lg:h-[70vh] relative perspective-1000">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.8, rotateY: -30, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, rotateY: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 1.2, rotateY: 30, filter: 'blur(10px)' }}
              transition={{ duration: 0.8, type: 'spring', bounce: 0.4 }}
              className="absolute inset-0 flex items-center justify-center p-8"
            >
              {images[current.imageType] ? (
                <img 
                  src={images[current.imageType]} 
                  alt={current.name} 
                  className="w-full h-full object-contain filter drop-shadow-2xl z-10 relative" 
                  style={{ filter: `drop-shadow(0 0 40px ${current.neon}40)` }}
                />
              ) : (
                <div className="w-64 h-[400px] bg-drp-gray rounded-3xl animate-pulse flex items-center justify-center border border-white/10">
                  <span className="text-white/20 font-bold tracking-widest transform -rotate-90 text-4xl">CAN</span>
                </div>
              )}
              
              {/* Decorative Rings */}
              <div 
                className="absolute w-[120%] h-[120%] rounded-full border-2 border-dashed opacity-10 animate-[spin_20s_linear_infinite] z-0 pointer-events-none"
                style={{ borderColor: current.neon }}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
