import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Smartphone, ArrowRight } from 'lucide-react';

export function LeadGen() {
  const [activeTab, setActiveTab] = useState<'email' | 'sms'>('email');

  return (
    <section className="py-24 relative overflow-hidden bg-black">
      {/* Dynamic Grid Background */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik02MCAwaC0xdjYwaDFWMHoiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPgo8cGF0aCBkPSJNMCA2MHYtMWg2MHYxSDB6IiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz4KPC9zdmc+')] opacity-20 z-0 mask-image:linear-gradient(to_bottom,transparent,black,transparent)"></div>
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-[40px] p-8 md:p-16 border border-drp-red/30 shadow-[0_0_50px_rgba(140,0,26,0.3)] relative overflow-hidden"
        >
          {/* Animated Glow behind form */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-drp-neon/20 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/4"></div>

          <div className="text-center mb-12 relative z-10">
            <h2 className="text-4xl md:text-5xl font-black italic tracking-tighter mb-4">
              ENTER THE <span className="text-drp-neon">VAULT</span>
            </h2>
            <p className="text-drp-silver font-medium">
              Join the inner circle. Get early access to limited flavor drops, exclusive merch, and VIP sweepstakes before anyone else.
            </p>
          </div>

          <div className="flex bg-black/50 p-1 rounded-full w-fit mx-auto mb-8 relative z-10 border border-white/10">
            <button 
              onClick={() => setActiveTab('email')}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm tracking-widest transition-all ${
                activeTab === 'email' ? 'bg-white text-drp-dark shadow-lg' : 'text-drp-silver hover:text-white'
              }`}
            >
              <Mail className="w-4 h-4" /> EMAIL
            </button>
            <button 
              onClick={() => setActiveTab('sms')}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm tracking-widest transition-all ${
                activeTab === 'sms' ? 'bg-white text-drp-dark shadow-lg' : 'text-drp-silver hover:text-white'
              }`}
            >
              <Smartphone className="w-4 h-4" /> SMS
            </button>
          </div>

          <form className="relative z-10 flex flex-col sm:flex-row gap-4 w-full max-w-xl mx-auto">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                {activeTab === 'email' ? <Mail className="w-5 h-5 text-drp-silver/50" /> : <Smartphone className="w-5 h-5 text-drp-silver/50" />}
              </div>
              <input 
                type={activeTab === 'email' ? 'email' : 'tel'} 
                placeholder={activeTab === 'email' ? 'Enter your email address' : 'Enter your mobile number'}
                className="w-full bg-black/60 border border-white/20 rounded-full py-5 pl-14 pr-6 text-white placeholder-drp-silver/50 focus:outline-none focus:border-drp-neon focus:ring-1 focus:ring-drp-neon transition-all"
              />
            </div>
            <button type="button" className="bg-drp-neon text-white px-8 py-5 rounded-full font-bold tracking-widest hover:bg-white hover:text-drp-dark transition-all flex items-center justify-center gap-2 flex-shrink-0 group">
              UNLOCK <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <p className="text-center text-xs text-drp-silver/50 mt-6 relative z-10 uppercase tracking-widest">
            By joining, you agree to our terms of service and privacy policy. We don't spam.
          </p>

        </motion.div>
      </div>
    </section>
  );
}
