import React from 'react';
import { Search, User } from 'lucide-react';
import { Page } from '../types';
import { cn } from '../lib/utils';

interface NavbarProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onPageChange }) => {
  const navItems: { label: string; page: Page }[] = [
    { label: 'Home', page: 'landing' },
    { label: 'Movies', page: 'library' },
    { label: 'Add Movie', page: 'add' },
    { label: 'Admin', page: 'admin' },
  ];

  return (
    <nav className="sticky top-0 w-full z-50 glass-panel flex justify-between items-center px-12 py-6">
      <div className="flex items-center gap-16">
        <span 
          className="text-3xl font-black tracking-tighter text-primary cursor-pointer"
          onClick={() => onPageChange('landing')}
        >
          V
        </span>
        <div className="hidden md:flex gap-10 items-center text-[11px] uppercase tracking-[2px] font-bold">
          {navItems.map((item) => (
            <button
              key={item.page}
              onClick={() => onPageChange(item.page)}
              className={cn(
                "transition-colors hover:text-primary",
                currentPage === item.page 
                  ? "text-white" 
                  : "text-on-secondary-container"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-6">
        <Search className="w-5 h-5 text-on-secondary-container hover:text-white cursor-pointer transition-all" />
        <div className="w-[1px] h-6 bg-white/10"></div>
        <button 
          onClick={() => onPageChange('login')}
          className="text-[11px] font-bold uppercase tracking-widest text-primary hover:text-white transition-colors"
        >
          Account
        </button>
      </div>
    </nav>
  );
};
