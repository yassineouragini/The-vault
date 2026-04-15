import React from 'react';
import { Mail, Lock, ArrowRight, Github, Chrome } from 'lucide-react';
import { Page } from '../types';

interface LoginPageProps {
  onNavigate: (page: Page) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-8">
      {/* Background Cinematic Visuals */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-surface-lowest via-surface/80 to-surface-lowest z-10"></div>
        <img 
          src="https://picsum.photos/seed/cinema/1920/1080?blur=10" 
          alt="" 
          className="w-full h-full object-cover opacity-40 scale-105" 
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-container/10 blur-[120px] rounded-full"></div>
      </div>

      <div className="w-full max-w-md space-y-12 relative z-20">
        <div className="text-center space-y-6">
          <h1 
            className="text-6xl font-black tracking-tighter text-primary cursor-pointer"
            onClick={() => onNavigate('landing')}
          >
            V
          </h1>
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-white tracking-tight uppercase">Access Archive</h2>
            <p className="editorial-description text-sm">Sign in to manage the digital vault.</p>
          </div>
        </div>

        <div className="bg-surface-low/80 backdrop-blur-2xl p-10 border border-white/10 shadow-2xl space-y-10">
          <div className="space-y-6">
            <div className="space-y-3">
              <label className="block text-[10px] font-bold uppercase tracking-[0.3em] text-primary ml-1">Identity</label>
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:border-primary outline-none transition-all placeholder:text-on-secondary-container/30 text-xs tracking-widest"
              />
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center ml-1">
                <label className="block text-[10px] font-bold uppercase tracking-[0.3em] text-primary">Credential</label>
              </div>
              <input 
                type="password" 
                placeholder="PASSWORD" 
                className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:border-primary outline-none transition-all placeholder:text-on-secondary-container/30 text-xs tracking-widest"
              />
            </div>
          </div>

          <button 
            onClick={() => onNavigate('library')}
            className="w-full bg-primary text-white py-5 font-bold text-xs uppercase tracking-[4px] hover:bg-white hover:text-black transition-all active:scale-95"
          >
            Authenticate
          </button>

          <div className="flex justify-center gap-8 text-[10px] font-bold uppercase tracking-widest text-on-secondary-container">
            <button className="hover:text-white transition-colors">Google</button>
            <button className="hover:text-white transition-colors">GitHub</button>
          </div>
        </div>

        <p className="text-center text-xs text-on-secondary-container font-medium">
          Don't have an account? <button className="text-primary font-bold hover:underline">Create one now</button>
        </p>
      </div>
    </div>
  );
};
