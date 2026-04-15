import React from 'react';
import { Sidebar } from '../components/Sidebar';
import { TrendingUp, Users, Film, Activity, ArrowUpRight, ArrowDownRight, MoreVertical } from 'lucide-react';
import { MOCK_MOVIES } from '../constants';
import { cn } from '../lib/utils';

export const AdminDashboard: React.FC = () => {
  const stats = [
    { label: 'Total Movies', value: '1,284', icon: Film, trend: '+12%', positive: true },
    { label: 'Active Users', value: '8,432', icon: Users, trend: '+5.4%', positive: true },
    { label: 'Avg. Rating', value: '7.8', icon: TrendingUp, trend: '-0.2%', positive: false },
    { label: 'System Load', value: '24%', icon: Activity, trend: 'Stable', positive: true },
  ];

  return (
    <div className="flex min-h-screen bg-surface-lowest">
      <Sidebar activeItem="dashboard" />
      
      <main className="flex-1 ml-64 p-16 space-y-16">
        {/* Header */}
        <div className="flex justify-between items-end border-b border-white/10 pb-12">
          <div className="space-y-4">
            <div className="editorial-label">System Controller</div>
            <h2 className="text-6xl font-bold tracking-tighter uppercase text-white">The Dashboard</h2>
            <p className="editorial-description">Real-time metrics for the digital archive infrastructure.</p>
          </div>
          <div className="flex gap-8">
            <button className="text-[10px] font-bold uppercase tracking-widest text-on-secondary-container hover:text-white transition-colors">Export Report</button>
            <button className="bg-primary px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-white hover:bg-white hover:text-black transition-all">Refresh Data</button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="editorial-label text-[9px]">{stat.label}</div>
                <div className={cn(
                  "text-[9px] font-bold uppercase tracking-widest",
                  stat.positive ? "text-green-500" : "text-primary"
                )}>
                  {stat.trend}
                </div>
              </div>
              <div className="flex items-end gap-4">
                <h3 className="text-5xl font-light text-white leading-none">{stat.value}</h3>
                <div className="h-[1px] flex-1 bg-white/10 mb-2"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
          {/* Recent Additions Table */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <h3 className="font-bold text-xs uppercase tracking-[3px]">Recent Entries</h3>
              <button className="text-[9px] font-bold text-primary uppercase tracking-widest hover:underline">View Archive</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="text-[9px] uppercase tracking-[2px] text-on-secondary-container border-b border-white/5">
                    <th className="py-4 font-bold">Archive ID</th>
                    <th className="py-4 font-bold">Genre</th>
                    <th className="py-4 font-bold">Metric</th>
                    <th className="py-4 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {MOCK_MOVIES.slice(0, 5).map((movie) => (
                    <tr key={movie.id} className="hover:bg-white/[0.02] transition-colors group">
                      <td className="py-6">
                        <div className="flex items-center gap-4">
                          <div className="w-8 h-12 bg-surface-low border border-white/10 overflow-hidden">
                            <img src={movie.posterUrl} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" alt="" referrerPolicy="no-referrer" />
                          </div>
                          <span className="font-bold text-xs text-white uppercase tracking-tight">{movie.title}</span>
                        </div>
                      </td>
                      <td className="py-6 text-[10px] font-medium text-on-surface-variant uppercase tracking-widest">{movie.genre[0]}</td>
                      <td className="py-6">
                        <span className="text-xs font-bold text-primary">{movie.rating}</span>
                      </td>
                      <td className="py-6">
                        <span className="text-[9px] font-bold uppercase tracking-widest border border-green-500/30 text-green-500 px-2 py-1">Active</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Activity Feed */}
          <div className="space-y-10">
            <h3 className="font-bold text-xs uppercase tracking-[3px] border-b border-white/10 pb-4">System Logs</h3>
            <div className="space-y-8">
              {[
                { user: 'S. J.', action: 'archived', target: 'The Last Horizon', time: '2m ago' },
                { user: 'SYS', action: 'backed up', target: 'Vault_DB', time: '15m ago' },
                { user: 'ADM', action: 'updated', target: 'Permissions', time: '1h ago' },
                { user: 'M. R.', action: 'removed', target: 'Draft_04', time: '3h ago' },
              ].map((log, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <div className="text-[10px] font-bold text-primary border border-primary/30 px-2 py-1">
                    {log.user}
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-[11px] text-on-surface-variant leading-tight">
                      {log.action} <span className="text-white font-bold uppercase tracking-tight">{log.target}</span>
                    </p>
                    <p className="text-[9px] text-on-secondary-container uppercase tracking-widest">{log.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full py-3 bg-surface-high rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-all">View Full Logs</button>
          </div>
        </div>
      </main>
    </div>
  );
};
