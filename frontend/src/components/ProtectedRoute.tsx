import React from 'react';
import { useAuth } from '../context/AuthContext';
import { ShieldAlert, Lock, ArrowRight } from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
  onOpenAuth?: () => void;
  onRedirectDashboard?: () => void;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requireAdmin = false,
  onOpenAuth,
  onRedirectDashboard,
}) => {
  const { isAuthenticated, user, isAdmin } = useAuth();

  // If user logged out or token missing, block immediately
  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-[450px] flex flex-col items-center justify-center p-8 text-center bg-[#062C38]/90 border border-cyan-500/40 rounded-3xl backdrop-blur-xl shadow-2xl m-6">
        <div className="p-4 bg-cyan-500/20 text-cyan-400 rounded-2xl mb-4 border border-cyan-500/30">
          <Lock className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Authentication Required</h3>
        <p className="text-slate-300 text-sm max-w-md mb-6">
          Your session has ended or you are logged out. Please sign in to access workspace roadmaps.
        </p>
        <button
          onClick={onOpenAuth}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-500 text-white font-bold text-sm flex items-center gap-2 shadow-lg shadow-cyan-600/30 transition"
        >
          <span>Sign In / Register</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  // If page requires Admin role and user is not an Admin, block immediately
  if (requireAdmin && !isAdmin) {
    return (
      <div className="min-h-[450px] flex flex-col items-center justify-center p-8 text-center bg-[#062C38]/90 border border-purple-500/40 rounded-3xl backdrop-blur-xl shadow-2xl m-6">
        <div className="p-4 bg-purple-500/20 text-purple-400 rounded-2xl mb-4 border border-purple-500/30">
          <ShieldAlert className="w-8 h-8 text-purple-400" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Admin Access Forbidden (403)</h3>
        <p className="text-slate-300 text-sm max-w-md mb-6">
          Access to the Admin Workspace is strictly restricted to Administrators. Current Role: <span className="text-cyan-300 font-bold">{user.role}</span>.
        </p>
        {onRedirectDashboard && (
          <button
            onClick={onRedirectDashboard}
            className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm transition shadow-lg"
          >
            Return to User Dashboard
          </button>
        )}
      </div>
    );
  }

  return <>{children}</>;
};
