import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, User as UserIcon } from 'lucide-react';

export function AuthModal({ 
  isOpen, 
  onClose, 
  onLogin 
}: { 
  isOpen: boolean; 
  onClose: () => void;
  onLogin: (name: string) => void;
}) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password && (isLogin || name)) {
      onLogin(isLogin ? (email.split('@')[0] || 'Pepper Fan') : name);
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md z-[101] p-6"
          >
            <div className="glass bg-drp-dark/90 rounded-3xl p-8 border border-drp-neon/30 relative overflow-hidden box-glow">
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-drp-neon/10 rounded-full blur-[80px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
              
              <button 
                onClick={onClose}
                className="absolute top-6 right-6 text-drp-silver hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="text-center mb-8">
                <h2 className="text-3xl font-black italic tracking-tighter mb-2">
                  {isLogin ? 'WELCOME BACK' : 'JOIN THE VAULT'}
                </h2>
                <p className="text-sm text-drp-silver">
                  {isLogin ? 'Sign in to access exclusive drops.' : 'Create an account for VIP access and rewards.'}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {!isLogin && (
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <UserIcon className="w-5 h-5 text-drp-silver/50" />
                    </div>
                    <input 
                      type="text"
                      className="w-full bg-black/50 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder-drp-silver/50 focus:outline-none focus:border-drp-neon focus:ring-1 focus:ring-drp-neon transition-all"
                      placeholder="Full Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                )}
                
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="w-5 h-5 text-drp-silver/50" />
                  </div>
                  <input 
                    type="email"
                    className="w-full bg-black/50 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder-drp-silver/50 focus:outline-none focus:border-drp-neon focus:ring-1 focus:ring-drp-neon transition-all"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="w-5 h-5 text-drp-silver/50" />
                  </div>
                  <input 
                    type="password"
                    className="w-full bg-black/50 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder-drp-silver/50 focus:outline-none focus:border-drp-neon focus:ring-1 focus:ring-drp-neon transition-all"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-drp-neon text-white py-4 rounded-xl font-bold tracking-widest hover:bg-white hover:text-drp-dark transition-all mt-6"
                >
                  {isLogin ? 'SIGN IN' : 'CREATE ACCOUNT'}
                </button>
              </form>

              <div className="mt-6 text-center">
                <button 
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-sm text-drp-silver hover:text-white transition-colors"
                >
                  {isLogin ? "Don't have an account? Sign Up" : 'Already have an account? Sign In'}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
