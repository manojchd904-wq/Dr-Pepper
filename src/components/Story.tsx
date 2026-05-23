import React from 'react';
import { motion } from 'motion/react';
import { Fingerprint, Mail, Smartphone } from 'lucide-react';

export function CoreExperience() {
  return (
    <section id="story" className="py-24 relative overflow-hidden bg-drp-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row gap-16 lg:gap-32 items-center">
          
          <div className="md:w-1/2 relative">
             <motion.div
               initial={{ opacity: 0, rotate: -10 }}
               whileInView={{ opacity: 1, rotate: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 1 }}
               className="aspect-[4/5] bg-drp-gray rounded-[40px] overflow-hidden relative border border-white/10"
             >
                {/* Visualizer Mock */}
                <div className="absolute inset-0 bg-gradient-to-br from-drp-red/40 to-transparent z-10 mix-blend-overlay"></div>
                <div className="absolute inset-0 flex items-center justify-center text-white/5 font-black text-9xl tracking-tighter uppercase transform -rotate-90 origin-center whitespace-nowrap">
                   Est. 1885
                </div>
             </motion.div>
             <motion.div 
               initial={{ y: 50, opacity: 0 }}
               whileInView={{ y: 0, opacity: 1 }}
               viewport={{ once: true }}
               transition={{ delay: 0.3 }}
               className="absolute -bottom-10 -right-10 glass p-8 rounded-3xl w-2/3 border border-white/20 shadow-2xl backdrop-blur-2xl"
             >
                <div className="w-12 h-12 bg-drp-neon rounded-full flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(255,30,56,0.5)]">
                  <Fingerprint className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-xl font-bold mb-2">23 SECRET INGREDIENTS</h4>
                <p className="text-sm text-drp-silver font-medium">A vault-locked formula forged over a century ago, creating a flavor profile that defies categorization.</p>
             </motion.div>
          </div>

          <div className="md:w-1/2 flex flex-col justify-center">
            <h2 className="text-4xl lg:text-6xl font-black italic tracking-tighter mb-8 leading-[1.1]">
              WE DON'T DO <span className="text-drp-neon text-glow">ORDINARY.</span>
            </h2>
            <p className="text-lg text-drp-silver font-medium leading-relaxed mb-12">
              Since 1885, Dr Pepper has been the drink for those who want more out of their glass. We are not a cola. We are not a root beer. We are a master blend of 23 distinct flavors, creating an experience entirely our own.
            </p>

            <div className="space-y-6">
              {[
                { title: 'CRAFTED COMPLEXITY', desc: 'Notes of amaretto, black cherry, dark plum, and caramel.' },
                { title: 'PERMANENTLY ICONIC', desc: 'The beverage that fueled pop culture, from stadiums to screens.' },
                { title: 'UNAPOLOGETIC TASTE', desc: 'Bold, fizzy, and deeply satisfying with a crisp finish.' }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="flex gap-4 items-start pb-6 border-b border-white/10 last:border-0"
                >
                  <span className="text-drp-neon font-black italic tracking-tighter text-2xl mt-1">
                    0{i+1}
                  </span>
                  <div>
                    <h5 className="font-bold tracking-widest text-white mb-1">{item.title}</h5>
                    <p className="text-drp-silver text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
