import React, { useState } from 'react';
import { HelpCircle, Bell, ChevronDown, LogOut, User as UserIcon, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface HeaderProps {
  title?: string;
  onOpenAuth?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ title = 'Core Tracking', onOpenAuth }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="h-16 border-b border-[#093B4B]/80 bg-[#062C38]/90 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-semibold text-slate-100 tracking-wide">{title}</h1>
      </div>

      <div className="flex items-center gap-4">
        <button className="text-slate-400 hover:text-slate-200 p-1.5 rounded-lg hover:bg-[#093B4B]/50 transition">
          <HelpCircle className="w-5 h-5" />
        </button>

        <button className="relative text-slate-400 hover:text-slate-200 p-1.5 rounded-lg hover:bg-[#093B4B]/50 transition">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center border border-slate-900">
            2
          </span>
        </button>

        {isAuthenticated && user ? (
          <div className="relative border-l border-[#093B4B] pl-3">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 text-left p-1 rounded-xl hover:bg-[#093B4B]/50 transition"
            >
              <img
                src={`https://api.dicebear.com/7.x/bottts/svg?seed=${user.email}`}
                alt={user.full_name}
                className="w-8 h-8 rounded-full ring-2 ring-cyan-500/40 bg-[#03141B]"
              />
              <div className="hidden sm:block">
                <p className="text-xs font-bold text-slate-100">{user.full_name}</p>
                <span className="text-[10px] text-cyan-300 px-1.5 py-0.2 rounded bg-cyan-950 border border-cyan-500/30">
                  {user.persona}
                </span>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>

            {/* Profile Dropdown Menu */}
            {dropdownOpen && (
              <div 
                onMouseLeave={() => setDropdownOpen(false)}
                className="absolute right-0 top-12 w-48 bg-[#062C38] border border-cyan-500/40 rounded-xl shadow-2xl p-2 z-50 text-xs font-medium space-y-1 animate-in fade-in zoom-in-95 duration-150"
              >
                <div className="p-2 border-b border-[#093B4B]">
                  <p className="font-bold text-slate-100">{user.full_name}</p>
                  <p className="text-[11px] text-slate-400 truncate">{user.email}</p>
                </div>
                <button
                  onClick={() => setDropdownOpen(false)}
                  className="w-full flex items-center gap-2 p-2 hover:bg-[#093B4B] rounded-lg text-slate-300 hover:text-white transition"
                >
                  <UserIcon className="w-4 h-4 text-cyan-400" />
                  My Profile
                </button>
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    logout();
                  }}
                  className="w-full flex items-center gap-2 p-2 hover:bg-rose-950/60 rounded-lg text-rose-400 transition font-semibold"
                >
                  <LogOut className="w-4 h-4 text-rose-400" />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={onOpenAuth}
            className="px-3.5 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow transition"
          >
            Sign In
          </button>
        )}
      </div>
    </header>
  );
};
