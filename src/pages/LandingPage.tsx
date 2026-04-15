import React from 'react';
import { Play } from 'lucide-react';
import { Page } from '../types';

interface LandingPageProps {
  onNavigate: (page: Page) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <div className="relative min-h-screen flex items-center overflow-hidden px-8 md:px-16 pt-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-surface-lowest via-surface/40 to-transparent z-10"></div>
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-30 blur-3xl bg-primary-container rounded-full translate-x-1/2 -translate-y-1/4"></div>
        <div className="grid grid-cols-4 gap-4 absolute right-[-10%] top-[-10%] rotate-12 opacity-40 scale-125">
          <div className="space-y-4 pt-12">
            <img className="rounded-xl w-full h-64 object-cover shadow-2xl" src="https://picsum.photos/seed/movie1/400/600" alt="Movie 1" referrerPolicy="no-referrer" />
            <img className="rounded-xl w-full h-80 object-cover shadow-2xl" src="https://picsum.photos/seed/movie2/400/600" alt="Movie 2" referrerPolicy="no-referrer" />
          </div>
          <div className="space-y-4">
            <img className="rounded-xl w-full h-96 object-cover shadow-2xl" src="https://picsum.photos/seed/movie3/400/600" alt="Movie 3" referrerPolicy="no-referrer" />
            <img className="rounded-xl w-full h-72 object-cover shadow-2xl" src="https://picsum.photos/seed/movie4/400/600" alt="Movie 4" referrerPolicy="no-referrer" />
          </div>
          <div className="space-y-4 pt-24">
            <img className="rounded-xl w-full h-64 object-cover shadow-2xl" src="https://picsum.photos/seed/movie5/400/600" alt="Movie 5" referrerPolicy="no-referrer" />
            <img className="rounded-xl w-full h-80 object-cover shadow-2xl" src="https://picsum.photos/seed/movie6/400/600" alt="Movie 6" referrerPolicy="no-referrer" />
          </div>
          <div className="space-y-4 pt-4">
            <img className="rounded-xl w-full h-72 object-cover shadow-2xl" src="https://picsum.photos/seed/movie7/400/600" alt="Movie 7" referrerPolicy="no-referrer" />
            <img className="rounded-xl w-full h-96 object-cover shadow-2xl" src="https://picsum.photos/seed/movie8/400/600" alt="Movie 8" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-5xl">
        <div className="editorial-label mb-6">Cinematic Curation</div>
        <h1 className="editorial-heading mb-8">
          THE<br /> <span className="text-primary">VAULT</span>
        </h1>
        <div className="flex flex-col md:flex-row gap-12 items-end border-t border-white/10 pt-8">
          <p className="editorial-description max-w-sm">
            An exploration of cinematic form and the digital archive. Curating the world's most profound visual narratives.
          </p>
          <div className="flex gap-6 ml-auto">
            <button 
              onClick={() => onNavigate('library')}
              className="text-[11px] font-bold uppercase tracking-[3px] text-white border border-white/20 px-8 py-4 hover:bg-white hover:text-black transition-all"
            >
              Enter Library
            </button>
            <div className="text-right">
              <span className="text-5xl font-light leading-none">01</span>
              <p className="text-[10px] opacity-50 uppercase tracking-widest mt-1">Edition</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
