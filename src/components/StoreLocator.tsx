import React from 'react';
import { motion } from 'motion/react';
import { MapPin, ArrowRight, ExternalLink } from 'lucide-react';

export function StoreLocator() {
  return (
    <section id="locator" className="py-24 bg-drp-dark relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-12">
        
        {/* Text / Search Info */}
        <div className="lg:w-1/3 flex flex-col justify-center">
          <motion.div
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 text-drp-neon text-sm font-bold tracking-[0.3em] uppercase mb-4">
              <MapPin className="w-4 h-4" /> Global Availability
            </div>
            <h2 className="text-5xl font-black italic tracking-tighter mb-6">
              FIND YOUR <br/>FLAVOR
            </h2>
            <p className="text-drp-silver mb-8">
              Craving the 23 blend? Enter your location to find the nearest retailers, fountain locations, and exclusive drop hotspots.
            </p>

            <div className="relative mb-8">
              <input 
                type="text" 
                placeholder="ZIP Code or City" 
                className="w-full bg-black border border-white/20 rounded-xl py-4 pl-6 pr-16 text-white focus:outline-none focus:border-drp-neon transition-colors"
                defaultValue="90210"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-white text-black p-2 rounded-lg hover:bg-drp-neon hover:text-white transition-colors flex items-center justify-center aspect-square">
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
               {[
                 { brand: 'SuperMart Elite', dist: '0.8 mi', stock: 'High' },
                 { brand: 'CornerBodega', dist: '1.2 mi', stock: 'Medium' },
                 { brand: 'Neon Drive-In', dist: '2.5 mi', stock: 'Exclusive Fountain' },
               ].map((store, idx) => (
                 <div key={idx} className="glass p-4 rounded-xl flex justify-between items-center hover:bg-white/5 transition-colors cursor-pointer group border border-transparent hover:border-drp-neon/30">
                    <div>
                      <h4 className="font-bold text-sm">{store.brand}</h4>
                      <p className="text-xs text-drp-silver flex gap-2">
                        <span>{store.dist}</span> • <span className={store.stock === 'High' ? 'text-green-400' : 'text-drp-neon'}>{store.stock}</span>
                      </p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-white/30 group-hover:text-drp-neon transition-colors" />
                 </div>
               ))}
            </div>
          </motion.div>
        </div>

        {/* Mock Map / Graphic */}
        <div className="lg:w-2/3">
           <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="w-full h-full min-h-[500px] glass rounded-[32px] border border-white/10 relative overflow-hidden flex items-center justify-center bg-[#0a0a0a]"
           >
              {/* Fake Map Grid Line styling */}
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik00MCAwaC0xdjQwaDFWMHoiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPgo8cGF0aCBkPSJNMCA0MHYtMWg0MHYxSDB6IiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz4KPC9zdmc+')] opacity-50 z-0"></div>
              
              {/* Pulsing Pin */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-24 h-24 rounded-full bg-drp-neon/10 animate-ping absolute"></div>
                <div className="w-16 h-16 rounded-full bg-drp-neon/30 animate-pulse absolute"></div>
                <div className="w-8 h-8 rounded-full bg-drp-neon shadow-[0_0_30px_#ff1e38] flex items-center justify-center relative z-20">
                   <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                
                <div className="glass mt-4 px-4 py-2 rounded-lg backdrop-blur-md text-xs font-bold tracking-widest border border-drp-neon/50">
                  YOUR ORIGIN
                </div>
              </div>

              {/* Other Pins */}
              <div className="absolute top-[20%] left-[30%] opacity-70">
                <div className="w-4 h-4 bg-white rounded-full shadow-[0_0_15px_white]"></div>
              </div>
              <div className="absolute top-[60%] left-[70%] opacity-70">
                <div className="w-4 h-4 bg-white rounded-full shadow-[0_0_15px_white]"></div>
              </div>
              <div className="absolute top-[40%] right-[15%] opacity-70">
                <div className="w-4 h-4 bg-drp-neon rounded-full shadow-[0_0_15px_#ff1e38]"></div>
              </div>

           </motion.div>
        </div>

      </div>
    </section>
  );
}
