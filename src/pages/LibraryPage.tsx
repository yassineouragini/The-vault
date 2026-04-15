import React from 'react';
import { Star, Plus, Search, ChevronDown, Calendar, ArrowLeft, ArrowRight, Eye, Edit, Trash2 } from 'lucide-react';
import { MOCK_MOVIES } from '../constants';
import { Page, Movie } from '../types';
import { cn } from '../lib/utils';

interface LibraryPageProps {
  onNavigate: (page: Page, movieId?: string) => void;
}

export const LibraryPage: React.FC<LibraryPageProps> = ({ onNavigate }) => {
  return (
    <main className="min-h-screen px-12 py-20 space-y-16 max-w-[1400px] mx-auto">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-8 border-b border-white/10 pb-12">
        <div className="space-y-4">
          <div className="editorial-label">Archive Collection</div>
          <h1 className="text-7xl font-bold tracking-tighter uppercase text-white">The Library</h1>
          <p className="editorial-description">A curated selection of cinematic milestones.</p>
        </div>
        <button 
          onClick={() => onNavigate('add')}
          className="bg-primary text-white px-10 py-5 font-bold uppercase tracking-widest text-xs transition-all hover:bg-white hover:text-black active:scale-95"
        >
          Add Entry
        </button>
      </div>

      {/* Filters Section */}
      <section className="flex flex-wrap gap-8 items-center text-[10px] uppercase tracking-[2px] font-bold">
        <div className="flex-1 min-w-[300px] relative">
          <Search className="absolute left-0 top-1/2 -translate-y-1/2 text-primary w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search Archive..." 
            className="w-full bg-transparent border-b border-white/10 py-4 pl-8 pr-4 text-white focus:border-primary outline-none transition-all placeholder:text-on-secondary-container"
          />
        </div>
        <div className="flex gap-12">
          <button className="text-white border-b border-primary pb-1">All Genres</button>
          <button className="text-on-secondary-container hover:text-white transition-colors">Sci-Fi</button>
          <button className="text-on-secondary-container hover:text-white transition-colors">Drama</button>
          <button className="text-on-secondary-container hover:text-white transition-colors">Action</button>
        </div>
      </section>

      {/* Movie Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
        {MOCK_MOVIES.map((movie) => (
          <div 
            key={movie.id} 
            className="group relative cursor-pointer"
            onClick={() => onNavigate('detail', movie.id)}
          >
            <div className="aspect-[3/4] relative overflow-hidden mb-6">
              <img 
                src={movie.posterUrl} 
                alt={movie.title} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 border border-white/5 group-hover:border-primary/50 transition-colors"></div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div className="editorial-label text-[9px]">{movie.genre[0]}</div>
                <div className="text-[10px] font-bold text-on-secondary-container">{movie.year}</div>
              </div>
              <h3 className="text-2xl font-bold text-white leading-tight group-hover:text-primary transition-colors uppercase tracking-tight">{movie.title}</h3>
              <div className="flex items-center gap-4 pt-2">
                <div className="h-[1px] flex-1 bg-white/10"></div>
                <span className="text-[10px] font-black tracking-widest text-primary">{movie.rating} / 10</span>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Pagination */}
      <nav className="flex justify-center items-center gap-4 py-12">
        <button className="w-12 h-12 flex items-center justify-center rounded-full bg-surface-high text-on-secondary-container hover:bg-primary-container hover:text-white transition-all">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          <button className="w-12 h-12 flex items-center justify-center rounded-xl bg-primary-container text-white font-bold">1</button>
          <button className="w-12 h-12 flex items-center justify-center rounded-xl bg-surface-high text-on-secondary-container hover:bg-white/10 transition-all font-bold">2</button>
          <button className="w-12 h-12 flex items-center justify-center rounded-xl bg-surface-high text-on-secondary-container hover:bg-white/10 transition-all font-bold">3</button>
          <span className="text-on-secondary-container px-2">...</span>
          <button className="w-12 h-12 flex items-center justify-center rounded-xl bg-surface-high text-on-secondary-container hover:bg-white/10 transition-all font-bold">12</button>
        </div>
        <button className="w-12 h-12 flex items-center justify-center rounded-full bg-surface-high text-on-secondary-container hover:bg-primary-container hover:text-white transition-all">
          <ArrowRight className="w-5 h-5" />
        </button>
      </nav>
    </main>
  );
};
