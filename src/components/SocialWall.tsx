import React from 'react';
import { motion } from 'motion/react';
import { LayoutGrid, Share2, Heart, MessageCircle } from 'lucide-react';

const MOCK_POSTS = [
  { id: 1, type: 'video', likes: '1.2M', handle: '@drpepper' },
  { id: 2, type: 'image', likes: '840K', handle: '@creator_vibes' },
  { id: 3, type: 'video', likes: '2.1M', handle: '@flavorhunt' },
  { id: 4, type: 'image', likes: '450K', handle: '@streetstyle' },
  { id: 5, type: 'video', likes: '5.5M', handle: '@drpepper' },
  { id: 6, type: 'image', likes: '320K', handle: '@daily_sip' },
];

export function SocialWall() {
  return (
    <section className="py-32 bg-drp-dark relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-black italic tracking-tighter"
            >
              #TASTE<span className="text-glow text-drp-neon">DIFFERENT</span>
            </motion.h2>
            <p className="text-drp-silver font-medium mt-4 max-w-md">
              Join the movement. Tag your moments with #TasteDifferent for a chance to be featured in the vault and unlock exclusive drops.
            </p>
          </div>
          
          <button className="flex items-center gap-2 border border-white/20 px-6 py-3 rounded-full hover:bg-white hover:text-drp-dark font-bold tracking-widest text-sm transition-all">
            <LayoutGrid className="w-4 h-4" /> VIEW ALL
          </button>
        </div>

        {/* Masonry Grid Simulation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_POSTS.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className={`relative rounded-3xl overflow-hidden group cursor-pointer ${
                post.type === 'video' ? 'aspect-[9/16]' : 'aspect-square'
              } glass`}
            >
              {/* Fake Image Content */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
              <div className="w-full h-full bg-drp-gray flex items-center justify-center opacity-50 transition-transform duration-700 group-hover:scale-105">
                 {post.type === 'video' ? '🎬' : '📸'}
              </div>

              {/* Holographic Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-drp-neon/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-20 mix-blend-color-dodge"></div>

              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 z-30 flex flex-col justify-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <span className="font-bold tracking-widest text-sm mb-3">
                  {post.handle}
                </span>
                <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  <div className="flex items-center gap-4 text-xs font-bold">
                    <span className="flex items-center gap-1"><Heart className="w-4 h-4 text-drp-neon" /> {post.likes}</span>
                    <span className="flex items-center gap-1"><MessageCircle className="w-4 h-4" /> {Math.floor(Math.random()*10)}K</span>
                  </div>
                  <button className="bg-white/20 p-2 rounded-full hover:bg-white hover:text-drp-dark transition-colors">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Floating Follow Badge */}
        <div className="mt-16 flex justify-center">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="glass rounded-full px-8 py-4 flex items-center gap-6 cursor-pointer border-white/20 hover:border-drp-neon transition-colors"
          >
            <div className="flex -space-x-4">
               {[1, 2, 3].map(i => (
                 <div key={i} className="w-10 h-10 rounded-full border-2 border-drp-dark bg-gray-600"></div>
               ))}
            </div>
            <div>
              <p className="font-bold tracking-widest text-sm">JOIN 10M+ DISRUPTORS</p>
              <p className="text-xs text-drp-silver flex items-center gap-2">Follow @drpepper <ArrowRight className="w-3 h-3"/></p>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}

const ArrowRight = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);
