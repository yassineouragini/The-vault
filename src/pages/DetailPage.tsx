import React from 'react';
import { Star, Play, Edit, Trash2, ChevronRight, ArrowRight } from 'lucide-react';
import { MOCK_MOVIES } from '../constants';
import { Page } from '../types';

interface DetailPageProps {
  movieId: string;
  onNavigate: (page: Page, movieId?: string) => void;
}

export const DetailPage: React.FC<DetailPageProps> = ({ movieId, onNavigate }) => {
  const movie = MOCK_MOVIES.find(m => m.id === movieId) || MOCK_MOVIES[4]; // Default to Eternal Void

  return (
    <main className="relative min-h-screen">
      {/* Hero Blurred Background */}
      <div className="absolute top-0 left-0 w-full h-[716px] overflow-hidden -z-10">
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent z-10"></div>
        <img 
          src={movie.posterUrl} 
          alt="" 
          className="w-full h-full object-cover blur-3xl opacity-30 scale-110" 
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Content Container */}
      <div className="max-w-7xl mx-auto px-8 pt-12 pb-24">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 mb-8 text-xs font-bold uppercase tracking-[0.05em] text-on-secondary-container">
          <button onClick={() => onNavigate('library')} className="hover:text-primary transition-colors">Movies</button>
          <ChevronRight className="w-3 h-3" />
          <span className="text-white">{movie.title}</span>
        </nav>

        {/* Main Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
          {/* Large Poster Left */}
          <div className="lg:col-span-5 sticky top-24">
            <div className="relative group">
              <img 
                src={movie.posterUrl} 
                alt={movie.title} 
                className="relative w-full aspect-[3/4] object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 border border-white/10 group-hover:border-primary/50 transition-colors"></div>
            </div>
            
            {/* Action Row */}
            <div className="mt-12 flex flex-col gap-6">
              <button className="w-full py-6 bg-primary text-white font-bold uppercase tracking-[4px] text-xs hover:bg-white hover:text-black transition-all active:scale-95 shadow-2xl">
                Watch Archive
              </button>
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-on-secondary-container">
                <button className="hover:text-primary transition-colors">Edit Entry</button>
                <button className="hover:text-red-500 transition-colors">Remove from Vault</button>
              </div>
            </div>
          </div>

          {/* Right Side Details */}
          <div className="lg:col-span-7">
            <div className="flex flex-col gap-10">
              {/* Metadata Tags */}
              <div className="editorial-label">
                {movie.genre.join(' • ')}
              </div>

              {/* Title & Year */}
              <div>
                <h1 className="text-[96px] font-bold tracking-[-4px] leading-[0.85] text-white mb-6 uppercase">
                  {movie.title}
                </h1>
                <div className="flex items-center gap-6">
                  <span className="text-4xl font-light text-primary">{movie.year}</span>
                  <div className="h-[1px] w-20 bg-white/20"></div>
                  <span className="text-xs font-bold uppercase tracking-widest text-on-secondary-container">{movie.duration}</span>
                </div>
              </div>

              {/* Description */}
              <div className="py-12 border-y border-white/10">
                <p className="editorial-description text-2xl">
                  {movie.description}
                </p>
              </div>

              {/* Info Grid */}
              <div className="grid grid-cols-2 gap-12 text-[11px] uppercase tracking-[2px]">
                <div className="space-y-3">
                  <span className="font-bold text-primary">Director</span>
                  <p className="text-white font-medium">{movie.director}</p>
                </div>
                <div className="space-y-3">
                  <span className="font-bold text-primary">Rating</span>
                  <p className="text-white font-medium">{movie.rating} / 10</p>
                </div>
                <div className="col-span-2 space-y-3">
                  <span className="font-bold text-primary">Cast</span>
                  <p className="text-on-surface-variant leading-relaxed">
                    {movie.cast.join(', ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Movies Section */}
        <section className="mt-32">
          <div className="flex items-center justify-between mb-12">
            <h3 className="text-3xl font-black tracking-tighter uppercase">Similar Movies</h3>
            <button 
              onClick={() => onNavigate('library')}
              className="text-sm font-bold uppercase tracking-widest text-primary flex items-center gap-2 hover:translate-x-1 transition-transform"
            >
              View Collection <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {MOCK_MOVIES.slice(0, 4).map((m) => (
              <div 
                key={m.id} 
                className="group cursor-pointer"
                onClick={() => onNavigate('detail', m.id)}
              >
                <div className="relative aspect-[2/3] overflow-hidden rounded-xl mb-4 red-glow-hover transition-all duration-500">
                  <img src={m.posterUrl} alt={m.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <span className="text-xs font-bold uppercase text-white bg-primary-container px-3 py-1 rounded-full">Watch Now</span>
                  </div>
                </div>
                <h4 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">{m.title}</h4>
                <p className="text-sm text-on-secondary-container">{m.genre[0]} • {m.year}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};
