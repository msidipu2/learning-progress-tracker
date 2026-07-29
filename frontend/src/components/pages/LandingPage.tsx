import React from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Layers, 
  FileText, 
  Calendar, 
  ShieldCheck, 
  Zap, 
  Star, 
  Check, 
  Github
} from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onOpenAuth: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted, onOpenAuth }) => {
  return (
    <div className="min-h-screen bg-[#03141B] text-slate-100 font-sans selection:bg-teal-500 selection:text-white flex flex-col overflow-x-hidden">
      {/* Landing Header / Navbar */}
      <nav className="h-20 border-b border-[#093B4B]/80 bg-[#062C38]/90 backdrop-blur-xl sticky top-0 z-50 px-6 lg:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-teal-400 flex items-center justify-center text-slate-950 shadow-lg shadow-cyan-500/20">
            <BookOpen className="w-6 h-6 stroke-[2.5]" />
          </div>
          <span className="font-bold text-xl tracking-tight text-white">
            Learning Tracker <span className="text-cyan-400 text-xs px-2 py-0.5 rounded-full bg-cyan-950 border border-cyan-500/40 ml-1">SaaS</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#features" className="hover:text-cyan-300 transition">Features</a>
          <a href="#pricing" className="hover:text-cyan-300 transition">Pricing</a>
          <a href="#faq" className="hover:text-cyan-300 transition">FAQ</a>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={onOpenAuth}
            className="text-sm font-semibold text-slate-300 hover:text-white px-4 py-2 rounded-xl hover:bg-[#093B4B] transition"
          >
            Sign In
          </button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onGetStarted}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-500 hover:from-cyan-500 hover:to-teal-400 text-white font-bold text-sm flex items-center gap-2 shadow-lg shadow-cyan-500/30 transition"
          >
            <span>Get Started Free</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 px-6 lg:px-12 max-w-7xl mx-auto w-full text-center">
        {/* Ambient Glow Effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#062C38] border border-cyan-500/40 text-cyan-300 text-xs font-semibold mb-6 shadow-md"
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>SaaS Platform for Students, BCS Candidates & Self-Learners</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight max-w-5xl mx-auto mb-6"
        >
          Break Down Complex Roadmaps. <br />
          <span className="bg-gradient-to-r from-cyan-300 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
            Master Anything Hierarchically.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          Organize your learning into Roadmaps ➔ Modules ➔ Topics. Write Google Docs-style rich notes, manage sub-task checklists, and track daily activity with a GitHub-style heatmap.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onGetStarted}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-600 to-teal-500 text-white font-bold text-base flex items-center justify-center gap-3 shadow-xl shadow-cyan-600/30 transition"
          >
            <span>Get Started Free</span>
            <ArrowRight className="w-5 h-5" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onGetStarted}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#062C38] border border-cyan-500/40 text-cyan-200 font-bold text-base flex items-center justify-center gap-2 hover:bg-[#093B4B] transition shadow-lg"
          >
            <span>View Interactive Demo</span>
          </motion.button>
        </motion.div>

        {/* Animated Dark Teal Dashboard Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative rounded-3xl bg-[#062C38] border border-cyan-500/50 p-4 sm:p-8 shadow-[0_0_80px_rgba(6,182,212,0.25)] overflow-hidden"
        >
          <div className="flex items-center justify-between border-b border-[#093B4B] pb-4 mb-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500" />
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-xs text-slate-400 ml-2 font-mono">https://tracker.app/workspace</span>
            </div>
            <span className="text-xs font-semibold text-cyan-400 px-3 py-1 rounded-full bg-[#03141B] border border-cyan-500/30">
              Live Preview
            </span>
          </div>

          <div className="p-6 rounded-2xl bg-[#05212A] border border-[#093B4B] text-left">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">BCS Preparation Goal: 65% Complete</h3>
              <span className="text-teal-400 text-sm font-bold">65%</span>
            </div>
            <div className="w-full h-3 bg-[#03141B] rounded-full overflow-hidden mb-6 border border-[#093B4B]">
              <div className="h-full bg-gradient-to-r from-teal-400 to-cyan-400 w-[65%] rounded-full shadow-[0_0_12px_rgba(20,184,166,0.8)]" />
            </div>

            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-[#062C38] border border-cyan-500/40 flex items-center justify-between">
                <span className="font-semibold text-slate-100 text-sm">MODULE: Bangla Literature & Grammar</span>
                <span className="text-xs text-teal-300 bg-teal-950 px-2.5 py-1 rounded-full border border-teal-500/40 font-bold">60% done</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#062C38] border border-[#093B4B] flex items-center justify-between pl-8">
                <span className="font-medium text-slate-200 text-sm">Topic: Ancient Period (Charyapada)</span>
                <span className="text-xs text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded-full border border-emerald-500/40 font-bold">Completed</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Feature Showcase Section */}
      <section id="features" className="py-20 px-6 lg:px-12 max-w-7xl mx-auto w-full border-t border-[#093B4B]/80">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-4">
            Everything You Need to Master Any Subject
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
            Designed with high-end SaaS UX, structured hierarchy, and rich text note taking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            whileHover={{ y: -6 }}
            className="p-8 rounded-3xl bg-[#062C38] border border-cyan-500/40 shadow-xl"
          >
            <div className="p-4 bg-cyan-500/20 text-cyan-400 rounded-2xl w-fit mb-6 border border-cyan-500/30">
              <Layers className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">3-Level Hierarchy</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Break down complex roadmaps into Goal ➔ Modules ➔ Topics ➔ Sub-tasks with live progress calculations.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -6 }}
            className="p-8 rounded-3xl bg-[#062C38] border border-cyan-500/40 shadow-xl"
          >
            <div className="p-4 bg-teal-500/20 text-teal-400 rounded-2xl w-fit mb-6 border border-teal-500/30">
              <FileText className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Google Docs TipTap Notes</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Write rich formatted notes, code snippets, and study guides inside a slide-over drawer with auto-save.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -6 }}
            className="p-8 rounded-3xl bg-[#062C38] border border-cyan-500/40 shadow-xl"
          >
            <div className="p-4 bg-emerald-500/20 text-emerald-400 rounded-2xl w-fit mb-6 border border-emerald-500/30">
              <Calendar className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">GitHub-Style Heatmap</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Track 365 days of learning activity with contribution streaks, streak counts, and celebratory confetti!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-6 lg:px-12 max-w-7xl mx-auto w-full border-t border-[#093B4B]/80">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
            Choose the plan that fits your study track. No hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {/* Free Tier */}
          <div className="p-8 rounded-3xl bg-[#05212A] border border-[#093B4B] flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-300 mb-2">Free Starter</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold text-white">$0</span>
                <span className="text-slate-400 text-xs">/ forever</span>
              </div>
              <ul className="space-y-3 text-sm text-slate-300 mb-8">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400" /> Up to 3 Active Goals
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400" /> Basic Note Editor
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400" /> LocalStorage Persistence
                </li>
              </ul>
            </div>
            <button
              onClick={onGetStarted}
              className="w-full py-3 rounded-xl bg-[#093B4B] hover:bg-cyan-900 text-white font-bold text-sm transition"
            >
              Get Started Free
            </button>
          </div>

          {/* Pro Tier (Popular) */}
          <div className="p-8 rounded-3xl bg-[#062C38] border-2 border-cyan-400 flex flex-col justify-between relative shadow-[0_0_50px_rgba(6,182,212,0.25)]">
            <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-cyan-600 text-white text-xs font-extrabold tracking-wider uppercase shadow">
              Most Popular
            </span>
            <div>
              <h3 className="text-lg font-bold text-cyan-300 mb-2">Pro SaaS</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold text-white">$9</span>
                <span className="text-slate-300 text-xs">/ month</span>
              </div>
              <ul className="space-y-3 text-sm text-slate-200 mb-8">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-cyan-400" /> Unlimited Roadmap Goals
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-cyan-400" /> TipTap Google Docs Editor
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-cyan-400" /> 365-Day Contribution Heatmap
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-cyan-400" /> FastAPI Cloud Sync & Database
                </li>
              </ul>
            </div>
            <button
              onClick={onGetStarted}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-500 text-white font-bold text-sm shadow-lg shadow-cyan-600/30 transition"
            >
              Start 14-Day Free Trial
            </button>
          </div>

          {/* Lifetime Tier */}
          <div className="p-8 rounded-3xl bg-[#05212A] border border-[#093B4B] flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-purple-300 mb-2">Lifetime Access</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold text-white">$49</span>
                <span className="text-slate-400 text-xs">/ one-time</span>
              </div>
              <ul className="space-y-3 text-sm text-slate-300 mb-8">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-purple-400" /> Lifetime SaaS Access
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-purple-400" /> All Pro Features Included
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-purple-400" /> Admin Workspace Access
                </li>
              </ul>
            </div>
            <button
              onClick={onGetStarted}
              className="w-full py-3 rounded-xl bg-[#093B4B] hover:bg-purple-900 text-white font-bold text-sm transition"
            >
              Get Lifetime Access
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-[#093B4B]/80 py-10 px-6 lg:px-12 bg-[#041A22] text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Learning Progress Tracker SaaS. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-cyan-300 transition">Privacy Policy</a>
            <a href="#" className="hover:text-cyan-300 transition">Terms of Service</a>
            <a href="#" className="hover:text-cyan-300 transition">Documentation</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
