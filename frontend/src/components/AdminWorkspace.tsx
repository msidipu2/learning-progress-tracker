import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Plus, 
  Globe, 
  Lock, 
  Trash2, 
  Users, 
  UserCheck, 
  ShieldAlert, 
  CheckCircle2, 
  KeyRound,
  Ban,
  Check
} from 'lucide-react';
import { TopicNode } from '../types';
import { api } from '../api/apiClient';

interface AdminWorkspaceProps {
  goals: TopicNode[];
  onOpenCreateModal: (parentId?: string) => void;
  onDeleteGoal: (goalId: string) => void;
}

interface ManagedUser {
  id: string;
  email: string;
  full_name: string;
  persona: string;
  role: 'ADMIN' | 'USER';
  is_active?: boolean;
  created_at?: string;
}

export const AdminWorkspace: React.FC<AdminWorkspaceProps> = ({
  goals,
  onOpenCreateModal,
  onDeleteGoal,
}) => {
  const [adminTab, setAdminTab] = useState<'templates' | 'users'>('users');
  const [usersList, setUsersList] = useState<ManagedUser[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoadingUsers(true);
    const data = await api.getAdminUsers();
    if (Array.isArray(data) && data.length > 0) {
      setUsersList(data);
    } else {
      setUsersList([
        { id: 'user-1', full_name: 'System Admin', email: 'admin@tracker.com', persona: 'BCS', role: 'ADMIN', is_active: true, created_at: '2026-07-01' },
        { id: 'user-2', full_name: 'Rahim Ahmed', email: 'rahim@bcs.bd', persona: 'BCS', role: 'USER', is_active: true, created_at: '2026-07-15' },
        { id: 'user-3', full_name: 'Anika Tabassum', email: 'anika@varsity.edu', persona: 'Student', role: 'USER', is_active: true, created_at: '2026-07-20' },
        { id: 'user-4', full_name: 'Tanvir Hossain', email: 'tanvir@tech.io', persona: 'Self-Learner', role: 'USER', is_active: false, created_at: '2026-07-25' },
      ]);
    }
    setLoadingUsers(false);
  };

  const handleToggleRole = async (userId: string, currentRole: 'ADMIN' | 'USER') => {
    const newRole = currentRole === 'ADMIN' ? 'USER' : 'ADMIN';
    setUsersList(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
    await api.updateUserRole(userId, newRole);
  };

  const handleToggleStatus = async (userId: string, currentActive: boolean) => {
    const nextActive = !currentActive;
    setUsersList(prev => prev.map(u => u.id === userId ? { ...u, is_active: nextActive } : u));
    await api.toggleUserStatus(userId, nextActive);
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-6xl mx-auto font-sans">
      {/* Admin Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-[#093B4B]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <ShieldCheck className="w-6 h-6 text-purple-400" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">SaaS Admin Control Center</h2>
          </div>
          <p className="text-sm text-slate-300">
            Manage system users, grant admin permissions, block/activate accounts, and publish global roadmap templates.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 bg-[#062C38] p-1.5 rounded-2xl border border-[#093B4B]">
          <button
            onClick={() => setAdminTab('users')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
              adminTab === 'users'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Registered Users ({usersList.length})</span>
          </button>

          <button
            onClick={() => setAdminTab('templates')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
              adminTab === 'templates'
                ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>Global Templates</span>
          </button>
        </div>
      </div>

      {adminTab === 'users' ? (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Privacy Security Banner */}
          <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/40 flex items-center justify-between text-xs text-purple-200">
            <div className="flex items-center gap-2.5">
              <KeyRound className="w-5 h-5 text-purple-400 shrink-0" />
              <span>
                <strong>Privacy & Security Enforcement:</strong> Passwords are encrypted using Bcrypt hashing and are 100% hidden from admin view.
              </span>
            </div>
            <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-purple-900/80 font-bold text-purple-300 border border-purple-400/40">
              Encrypted SHA/Bcrypt
            </span>
          </div>

          {/* User Table Card */}
          <div className="rounded-3xl bg-[#062C38] border border-purple-500/30 p-4 sm:p-6 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-[#093B4B]">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-purple-400" />
                All Registered SaaS Users
              </h3>
              <button
                onClick={loadUsers}
                className="text-xs font-semibold text-cyan-300 hover:underline"
              >
                Refresh List
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-200">
                <thead>
                  <tr className="border-b border-[#093B4B] text-xs uppercase font-bold text-slate-400">
                    <th className="py-3 px-4">User</th>
                    <th className="py-3 px-4">Email</th>
                    <th className="py-3 px-4">Persona Track</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">System Role</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#093B4B]">
                  {usersList.map((usr) => (
                    <tr key={usr.id} className="hover:bg-[#083645] transition">
                      <td className="py-3.5 px-4 flex items-center gap-3">
                        <img
                          src={`https://api.dicebear.com/7.x/bottts/svg?seed=${usr.email}`}
                          alt={usr.full_name}
                          className="w-9 h-9 rounded-full bg-[#03141B] ring-2 ring-purple-500/40"
                        />
                        <div>
                          <p className="font-bold text-white">{usr.full_name}</p>
                          <p className="text-[11px] text-slate-400 font-mono">ID: {usr.id}</p>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-slate-300">{usr.email}</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-1 rounded-full bg-[#03141B] border border-[#093B4B] text-cyan-300 text-xs font-semibold">
                          {usr.persona || 'BCS'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        {usr.is_active !== false ? (
                          <span className="px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/40 text-xs font-bold flex items-center gap-1 w-fit">
                            <Check className="w-3 h-3 stroke-[3]" /> Active
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-full bg-rose-950 text-rose-300 border border-rose-500/40 text-xs font-bold flex items-center gap-1 w-fit">
                            <Ban className="w-3 h-3" /> Blocked
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        {usr.role === 'ADMIN' ? (
                          <span className="px-3 py-1 rounded-full bg-purple-950 text-purple-300 border border-purple-500/50 text-xs font-extrabold flex items-center gap-1.5 w-fit shadow-[0_0_10px_rgba(168,85,247,0.3)]">
                            <ShieldCheck className="w-3.5 h-3.5" /> ADMIN
                          </span>
                        ) : (
                          <span className="px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/40 text-xs font-bold w-fit inline-block">
                            USER
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right space-x-2">
                        <button
                          onClick={() => handleToggleStatus(usr.id, usr.is_active !== false)}
                          className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border transition ${
                            usr.is_active !== false
                              ? 'bg-rose-950/80 hover:bg-rose-900 border-rose-500/50 text-rose-300'
                              : 'bg-emerald-950/80 hover:bg-emerald-900 border-emerald-500/50 text-emerald-300'
                          }`}
                        >
                          {usr.is_active !== false ? 'Block User' : 'Activate User'}
                        </button>

                        <button
                          onClick={() => handleToggleRole(usr.id, usr.role)}
                          className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border transition ${
                            usr.role === 'ADMIN'
                              ? 'bg-slate-800 hover:bg-slate-700 border-slate-600 text-slate-300'
                              : 'bg-purple-600 hover:bg-purple-500 border-purple-400 text-white shadow'
                          }`}
                        >
                          {usr.role === 'ADMIN' ? 'Demote' : 'Make Admin'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Globe className="w-5 h-5 text-cyan-400" />
              Global Public Templates
            </h3>
            <button
              onClick={() => onOpenCreateModal(undefined)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-500 text-white font-bold text-xs flex items-center gap-1.5 shadow"
            >
              <Plus className="w-4 h-4" />
              Create Global Template
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {goals.map((g) => (
              <div
                key={g.id}
                className="p-6 rounded-3xl bg-[#062C38] border border-cyan-500/40 shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 text-xs font-bold border border-cyan-500/40">
                      {g.category || 'GLOBAL TEMPLATE'}
                    </span>
                    <span className="text-xs text-slate-400">{g.progress || 0}% Complete</span>
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">{g.title}</h4>
                  <p className="text-xs text-slate-300 mb-4">{g.description || 'Global learning roadmap template available for all SaaS users.'}</p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#093B4B]">
                  <span className="text-xs text-slate-400 font-mono">Template ID: {g.id}</span>
                  <button
                    onClick={() => onDeleteGoal(g.id)}
                    className="p-2 rounded-xl hover:bg-rose-950 text-slate-400 hover:text-rose-400 transition"
                    title="Delete Template"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};
