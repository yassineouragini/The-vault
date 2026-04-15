import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-surface-lowest w-full py-12 px-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex flex-col items-center md:items-start gap-2">
        <span className="text-sm font-bold text-white uppercase tracking-tighter">CineVault</span>
        <p className="text-xs uppercase tracking-[0.05em] text-on-secondary-container">
          © 2024 CineVault. The Digital Curator.
        </p>
      </div>
      <div className="flex gap-8">
        <a className="text-xs uppercase tracking-[0.05em] text-on-secondary-container hover:text-primary-container transition-colors" href="#">About</a>
        <a className="text-xs uppercase tracking-[0.05em] text-on-secondary-container hover:text-primary-container transition-colors" href="#">Contact</a>
        <a className="text-xs uppercase tracking-[0.05em] text-on-secondary-container hover:text-primary-container transition-colors" href="#">GitHub</a>
      </div>
      <div className="flex gap-4">
        <span className="text-on-secondary-container cursor-pointer hover:text-white material-symbols-outlined">public</span>
        <span className="text-on-secondary-container cursor-pointer hover:text-white material-symbols-outlined">rss_feed</span>
      </div>
    </footer>
  );
};
