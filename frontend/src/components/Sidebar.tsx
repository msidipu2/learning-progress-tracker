import React from 'react';
import { FolderTree, Calendar, ShieldCheck, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface SidebarProps {
  activeView: 'dashboard' | 'heatmap' | 'admin';
  onChangeView: (view: 'dashboard' | 'heatmap' | 'admin') => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView, onChangeView }) => {
  const { user, isAdmin } = useAuth();
  const showAdminLink = user && user.role === 'ADMIN';

  return (
    <>
      {/* Desktop Sidebar (hidden on mobile) */}
      <aside className="hidden md:flex w-16 bg-[#041A22] border-r border-[#093B4B]/80 flex-col items-center py-4 justify-between h-screen sticky top-0 shrink-0 z-40">
        {/* Top Logo */}
        <div className="flex flex-col items-center gap-6 w-full">
          <button 
            onClick={() => onChangeView('dashboard')}
            className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-teal-400 flex items-center justify-center text-slate-950 shadow-lg shadow-cyan-500/20 hover:scale-105 transition-transform"
          >
            <svg className="w-6 h-6 stroke-current fill-none stroke-[2.5]" viewBox="0 0 24 24">
              <polygon points="12 2 2 7 12 12 22 7 12 2" />
              <polyline points="2 17 12 22 22 17" />
              <polyline points="2 12 12 17 22 12" />
            </svg>
          </button>

          {/* Navigation Items */}
          <nav className="flex flex-col items-center gap-3 w-full px-2">
            <button 
              onClick={() => onChangeView('dashboard')}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition ${
                activeView === 'dashboard'
                  ? 'text-cyan-300 bg-[#062C38] border border-cyan-500/50 shadow-[0_0_12px_rgba(6,182,212,0.25)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-[#062C38]/50'
              }`}
              title="User Workspace Dashboard"
            >
              <FolderTree className="w-5 h-5" />
            </button>

            <button 
              onClick={() => onChangeView('heatmap')}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition ${
                activeView === 'heatmap'
                  ? 'text-emerald-300 bg-[#062C38] border border-emerald-500/50 shadow-[0_0_12px_rgba(16,185,129,0.25)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-[#062C38]/50'
              }`}
              title="Daily Contribution Heatmap"
            >
              <Calendar className="w-5 h-5" />
            </button>

            {showAdminLink && (
              <button 
                onClick={() => onChangeView('admin')}
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition ${
                  activeView === 'admin'
                    ? 'text-purple-300 bg-[#062C38] border border-purple-500/50 shadow-[0_0_12px_rgba(168,85,247,0.25)]'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-[#062C38]/50'
                }`}
                title="Admin Workspace Control Center"
              >
                <ShieldCheck className="w-5 h-5 text-purple-400" />
              </button>
            )}
          </nav>
        </div>

        {/* Bottom Settings */}
        <div className="flex flex-col items-center gap-3 w-full">
          <button className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-slate-200 hover:bg-[#062C38]/50 transition">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Navigation Bar (visible on smartphones) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#041A22]/95 border-t border-[#093B4B] backdrop-blur-xl z-40 px-6 flex items-center justify-around shadow-2xl">
        <button
          onClick={() => onChangeView('dashboard')}
          className={`flex flex-col items-center gap-1 text-xs font-semibold transition ${
            activeView === 'dashboard' ? 'text-cyan-400' : 'text-slate-400'
          }`}
        >
          <FolderTree className="w-5 h-5" />
          <span>Tracker</span>
        </button>

        <button
          onClick={() => onChangeView('heatmap')}
          className={`flex flex-col items-center gap-1 text-xs font-semibold transition ${
            activeView === 'heatmap' ? 'text-emerald-400' : 'text-slate-400'
          }`}
        >
          <Calendar className="w-5 h-5" />
          <span>Heatmap</span>
        </button>

        {showAdminLink && (
          <button
            onClick={() => onChangeView('admin')}
            className={`flex flex-col items-center gap-1 text-xs font-semibold transition ${
              activeView === 'admin' ? 'text-purple-400' : 'text-slate-400'
            }`}
          >
            <ShieldCheck className="w-5 h-5" />
            <span>Admin</span>
          </button>
        )}
      </div>
    </>
  );
};
