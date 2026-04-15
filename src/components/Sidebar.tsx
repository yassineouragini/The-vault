import React from 'react';
import { LayoutDashboard, BarChart3, Users, Settings } from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeItem: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeItem }) => {
  const items = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'users', label: 'Manage Users', icon: Users },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 z-40 flex flex-col py-8 bg-surface-lowest/80 backdrop-blur-2xl border-r border-white/5">
      <div className="px-6 mb-12">
        <h1 className="text-lg font-bold text-primary-container uppercase tracking-widest">Admin Panel</h1>
        <p className="text-[10px] text-on-secondary-container font-medium tracking-[0.2em] uppercase mt-1">System Controller</p>
      </div>
      <nav className="flex-1 space-y-1">
        {items.map((item) => (
          <a
            key={item.id}
            href="#"
            className={cn(
              "flex items-center px-6 py-3 transition-all duration-300",
              activeItem === item.id
                ? "bg-gradient-to-r from-primary-container/20 to-transparent border-l-4 border-primary-container text-white"
                : "text-on-secondary-container hover:text-white hover:bg-white/5"
            )}
          >
            <item.icon className="w-5 h-5 mr-4" />
            <span className="font-medium text-sm">{item.label}</span>
          </a>
        ))}
      </nav>
      <div className="mt-auto px-6 pt-8 border-t border-white/5">
        <div className="flex items-center gap-3">
          <img 
            className="w-10 h-10 rounded-full border border-outline-variant/30" 
            src="https://picsum.photos/seed/admin/100/100" 
            alt="Admin"
            referrerPolicy="no-referrer"
          />
          <div className="overflow-hidden">
            <p className="text-sm font-bold text-white truncate">Admin Avatar</p>
            <p className="text-[10px] text-on-surface-variant truncate uppercase tracking-tighter">Superuser</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
