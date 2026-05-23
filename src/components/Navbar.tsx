import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, ShoppingCart, User as UserIcon, MapPin, LogOut } from 'lucide-react';

export function Navbar({ 
  user, 
  onOpenAuth, 
  onLogout 
}: { 
  user: { name: string } | null;
  onOpenAuth: () => void;
  onLogout: () => void;
}) {
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass py-4 backdrop-blur-xl' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Mobile Menu Icon */}
        <button className="md:hidden text-white hover:text-drp-neon transition-colors">
          <Menu className="w-6 h-6" />
        </button>

        {/* Logo */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-2xl md:text-3xl font-black italic tracking-tighter cursor-pointer flex items-center gap-1 group"
        >
          <span className="text-white group-hover:text-drp-neon transition-colors duration-300">Dr</span>
          <span className="text-drp-neon">Pepper</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 font-bold text-sm tracking-widest text-drp-silver">
          <a href="#flavors" className="hover:text-white hover:text-glow transition-all">FLAVORS</a>
          <a href="#drop" className="hover:text-white hover:text-glow transition-all">LIMITED DROP</a>
          <a href="#all-flavors" className="hover:text-white hover:text-glow transition-all">THE LINEUP</a>
          <a href="#story" className="hover:text-white hover:text-glow transition-all">ORIGINS</a>
          <a href="#locator" className="hover:text-white hover:text-glow flex items-center gap-2 transition-all">
            <MapPin className="w-4 h-4 text-drp-neon" /> LOCATOR
          </a>
        </div>

        {/* Icons / CTA */}
        <div className="flex items-center gap-4 sm:gap-6">
          {user ? (
            <div className="hidden sm:flex items-center gap-4 border border-white/10 rounded-full px-4 py-1.5 bg-white/5">
              <span className="text-xs font-bold tracking-widest text-drp-silver">
                HELLO, {user.name.toUpperCase()}
              </span>
              <button 
                onClick={onLogout}
                className="text-drp-silver hover:text-drp-neon transition-colors"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button 
              onClick={onOpenAuth}
              className="text-white hover:text-drp-neon transition-colors hidden sm:block"
            >
              <UserIcon className="w-5 h-5" />
            </button>
          )}

          <button className="text-white hover:text-drp-neon transition-colors">
            <ShoppingCart className="w-5 h-5" />
          </button>
          <button className="hidden sm:block bg-drp-neon text-white px-6 py-2.5 text-xs font-bold tracking-widest rounded-full hover:bg-white hover:text-drp-dark hover:box-glow transition-all duration-300">
            BUY NOW
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
