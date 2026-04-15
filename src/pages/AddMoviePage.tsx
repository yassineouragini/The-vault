import React from 'react';
import { Upload, X, Plus, Info, Image as ImageIcon } from 'lucide-react';
import { Page } from '../types';

interface AddMoviePageProps {
  onNavigate: (page: Page) => void;
}

export const AddMoviePage: React.FC<AddMoviePageProps> = ({ onNavigate }) => {
  return (
    <main className="max-w-5xl mx-auto px-12 py-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16 border-b border-white/10 pb-12">
        <div className="space-y-4">
          <div className="editorial-label">Vault Entry</div>
          <h1 className="text-7xl font-bold tracking-tighter uppercase text-white">New Archive</h1>
          <p className="editorial-description">Register a new cinematic milestone into the collection.</p>
        </div>
        <button 
          onClick={() => onNavigate('library')}
          className="text-[11px] font-bold uppercase tracking-widest text-on-secondary-container hover:text-primary flex items-center gap-2 transition-colors"
        >
          <X className="w-4 h-4" /> Discard Entry
        </button>
      </div>

      <form className="space-y-20">
        {/* Poster Upload Area */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-20">
          <div className="md:col-span-4">
            <label className="editorial-label mb-6 block">Visual Asset</label>
            <div className="aspect-[3/4] bg-surface-low border border-white/10 flex flex-col items-center justify-center gap-6 hover:border-primary transition-all cursor-pointer group relative overflow-hidden">
              <Upload className="w-8 h-8 text-on-secondary-container group-hover:text-primary transition-colors" />
              <div className="text-center px-6">
                <p className="text-[10px] font-bold uppercase tracking-widest text-white">Upload Poster</p>
                <p className="text-[9px] text-on-secondary-container uppercase tracking-tighter mt-2">Standard Archive Format</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-8 space-y-12">
            {/* Title & Basic Info */}
            <div className="space-y-10">
              <div className="space-y-3">
                <label className="editorial-label">Title</label>
                <input 
                  type="text" 
                  placeholder="ARCHIVE TITLE" 
                  className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:border-primary outline-none transition-all placeholder:text-on-secondary-container/30 text-2xl font-bold uppercase tracking-tight"
                />
              </div>
              <div className="grid grid-cols-2 gap-12">
                <div className="space-y-3">
                  <label className="editorial-label">Year</label>
                  <input 
                    type="number" 
                    placeholder="2024" 
                    className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:border-primary outline-none transition-all text-xl font-light"
                  />
                </div>
                <div className="space-y-3">
                  <label className="editorial-label">Duration</label>
                  <input 
                    type="text" 
                    placeholder="2H 28M" 
                    className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:border-primary outline-none transition-all text-xl font-light"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-3">
            <label className="editorial-label">Director</label>
            <input 
              type="text" 
              placeholder="DIRECTOR NAME" 
              className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:border-primary outline-none transition-all text-lg font-medium"
            />
          </div>
          <div className="space-y-3">
            <label className="editorial-label">Rating</label>
            <input 
              type="number" 
              step="0.1"
              placeholder="0.0" 
              className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:border-primary outline-none transition-all text-lg font-medium"
            />
          </div>
          <div className="md:col-span-2 space-y-3">
            <label className="editorial-label">Synopsis</label>
            <textarea 
              rows={4}
              placeholder="THE NARRATIVE ARC..." 
              className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:border-primary outline-none transition-all resize-none editorial-description text-xl"
            ></textarea>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex justify-end gap-12 pt-12 border-t border-white/10">
          <button 
            type="submit"
            className="bg-primary text-white px-16 py-6 font-bold uppercase tracking-[4px] text-xs hover:bg-white hover:text-black transition-all active:scale-95 shadow-2xl"
          >
            Commit to Archive
          </button>
        </div>
      </form>
    </main>
  );
};
