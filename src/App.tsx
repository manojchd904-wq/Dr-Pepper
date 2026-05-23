import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FlavorsInteractive } from './components/FlavorsInteractive';
import { CoreExperience } from './components/Story';
import { LimitedDrop } from './components/LimitedDrop';
import { SocialWall } from './components/SocialWall';
import { StoreLocator } from './components/StoreLocator';
import { LeadGen } from './components/LeadGen';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { useImages } from './hooks/useImages';

export default function App() {
  const images = useImages();
  const [user, setUser] = useState<{name: string} | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <div className="min-h-screen bg-drp-dark font-body selection:bg-drp-neon selection:text-white relative">
      {/* Optimized Performance Background Pattern */}
      <div 
        className="fixed inset-0 z-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `url(${images.bgPattern})`,
          backgroundSize: '400px',
          backgroundRepeat: 'repeat',
          backgroundPosition: 'center',
          transform: 'translateZ(0)' // Hardware acceleration
        }}
      />
      
      {/* Main Content */}
      <div className="relative z-10">
        <Navbar 
          user={user} 
          onOpenAuth={() => setIsAuthOpen(true)} 
          onLogout={() => setUser(null)} 
        />
        <AuthModal 
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
          onLogin={(name) => setUser({ name })}
        />

        <Hero heroImage={images.hero} />
        
        {/* The Lineup Section */}
        <section id="all-flavors" className="py-24 relative z-10 glass border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
            <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter mb-8">
              THE <span className="text-drp-neon">LINEUP</span>
            </h2>
            <div className="rounded-3xl overflow-hidden glass border border-white/10 p-2 max-w-5xl mx-auto relative shadow-[0_0_50px_rgba(255,30,56,0.1)]">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10 pointer-events-none"></div>
              <img 
                src={images.allFlavors} 
                alt="All Dr Pepper Flavors" 
                className="w-full h-auto object-cover rounded-2xl relative z-0"
              />
              <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center gap-4">
                <button className="bg-white/10 hover:bg-white text-white hover:text-black hover:shadow-[0_0_20px_rgba(255,255,255,0.8)] backdrop-blur-md px-6 py-2 rounded-full font-bold tracking-widest text-sm transition-all duration-300 pointer-events-auto border border-white/20">
                  DISCOVER THE VAULT
                </button>
              </div>
            </div>
          </div>
        </section>

        <FlavorsInteractive images={images} />
        <CoreExperience />
        <LimitedDrop dropImage={images.drop} />
        <SocialWall />
        <StoreLocator />
        <LeadGen />
        <Footer />
      </div>
    </div>
  );
}
