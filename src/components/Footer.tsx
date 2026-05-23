import React from 'react';
import { Twitter, Instagram, Youtube, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black pt-24 pb-8 border-t border-white/10 relative overflow-hidden">
      {/* Decorative large font in background */}
      <div className="absolute -bottom-20 left-0 w-full text-center pointer-events-none overflow-hidden opacity-[0.02]">
        <span className="font-black italic text-[20vw] leading-none whitespace-nowrap">DR PEPPER</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1 */}
          <div>
            <div className="text-3xl font-black italic tracking-tighter cursor-pointer flex items-center gap-1 mb-6">
              <span className="text-white">Dr</span>
              <span className="text-drp-neon">Pepper</span>
            </div>
            <p className="text-sm text-drp-silver font-medium mb-6 max-w-xs">
              The 23-flavor blend that hits different. Engineered for those who want more out of their glass.
            </p>
            <div className="flex gap-4">
              {[Twitter, Instagram, Youtube, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-drp-neon hover:border-drp-neon transition-colors group">
                  <Icon className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="font-bold tracking-widest text-sm mb-6 text-white uppercase">Experience</h4>
            <ul className="space-y-4 text-sm text-drp-silver font-medium">
              <li><a href="#" className="hover:text-drp-neon transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-drp-neon transition-colors">The 23 Flavors</a></li>
              <li><a href="#" className="hover:text-drp-neon transition-colors">Limited Vault Drops</a></li>
              <li><a href="#" className="hover:text-drp-neon transition-colors">Apparel & Merch</a></li>
              <li><a href="#" className="hover:text-drp-neon transition-colors">Pepper Perks Rewards</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="font-bold tracking-widest text-sm mb-6 text-white uppercase">Support</h4>
            <ul className="space-y-4 text-sm text-drp-silver font-medium">
              <li><a href="#" className="hover:text-drp-neon transition-colors">Store Locator</a></li>
              <li><a href="#" className="hover:text-drp-neon transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-drp-neon transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-drp-neon transition-colors">Shipping & Returns</a></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h4 className="font-bold tracking-widest text-sm mb-6 text-white uppercase">Legal</h4>
            <ul className="space-y-4 text-sm text-drp-silver font-medium">
              <li><a href="#" className="hover:text-drp-neon transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-drp-neon transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-drp-neon transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-drp-neon transition-colors">Accessibility</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-drp-silver font-medium tracking-widest">
          <p>© {new Date().getFullYear()} DR PEPPER/SEVEN UP, INC. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6">
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> ALL SYSTEMS OPERATIONAL</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
