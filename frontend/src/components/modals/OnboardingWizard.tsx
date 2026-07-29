import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  ArrowRight, 
  Check, 
  BookOpen, 
  Briefcase, 
  GraduationCap, 
  Rocket, 
  X 
} from 'lucide-react';
import { CategoryType } from '../../types';

interface OnboardingWizardProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (category: CategoryType, goalTitle: string) => void;
}

export const OnboardingWizard: React.FC<OnboardingWizardProps> = ({
  isOpen,
  onClose,
  onComplete,
}) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedRole, setSelectedRole] = useState<CategoryType>('BCS');
  const [goalTitle, setGoalTitle] = useState('BCS Preliminary 46th Track');

  if (!isOpen) return null;

  const handleRoleSelect = (role: CategoryType, defaultTitle: string) => {
    setSelectedRole(role);
    setGoalTitle(defaultTitle);
  };

  const handleFinish = () => {
    onComplete(selectedRole, goalTitle);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-[#062C38] border border-cyan-500/50 w-full max-w-xl rounded-3xl p-6 sm:p-8 shadow-[0_0_70px_rgba(6,182,212,0.3)] relative overflow-hidden backdrop-blur-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-[#093B4B] mb-6">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider">
                Step {step} of 2 • Personalize Workspace
              </span>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-[#093B4B]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {step === 1 ? (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <h2 className="text-2xl font-bold text-white mb-2">Select Your Study Role</h2>
              <p className="text-slate-300 text-sm mb-6">
                We will automatically tailor your learning roadmap hierarchy and initial modules.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {/* BCS Card */}
                <div
                  onClick={() => handleRoleSelect('BCS', 'BCS Preliminary 46th Preparation')}
                  className={`p-5 rounded-2xl border cursor-pointer transition flex flex-col gap-2 ${
                    selectedRole === 'BCS'
                      ? 'bg-[#093B4B] border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.25)]'
                      : 'bg-[#05212A] border-[#093B4B] hover:border-cyan-500/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <BookOpen className="w-6 h-6 text-cyan-400" />
                    {selectedRole === 'BCS' && <Check className="w-5 h-5 text-cyan-300" />}
                  </div>
                  <h4 className="font-bold text-white text-base">🇧🇩 BCS Candidate</h4>
                  <p className="text-xs text-slate-300">Bangla, English, Math, General Science & GK tracks</p>
                </div>

                {/* Student Card */}
                <div
                  onClick={() => handleRoleSelect('Student', 'Varsity Semester / Academic Goal')}
                  className={`p-5 rounded-2xl border cursor-pointer transition flex flex-col gap-2 ${
                    selectedRole === 'Student'
                      ? 'bg-[#093B4B] border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.25)]'
                      : 'bg-[#05212A] border-[#093B4B] hover:border-cyan-500/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <GraduationCap className="w-6 h-6 text-teal-400" />
                    {selectedRole === 'Student' && <Check className="w-5 h-5 text-teal-300" />}
                  </div>
                  <h4 className="font-bold text-white text-base">🎓 Student</h4>
                  <p className="text-xs text-slate-300">School, College, or Varsity semester course breakdown</p>
                </div>

                {/* Job Holder Card */}
                <div
                  onClick={() => handleRoleSelect('Job', 'Bank & Corporate Job Prep')}
                  className={`p-5 rounded-2xl border cursor-pointer transition flex flex-col gap-2 ${
                    selectedRole === 'Job'
                      ? 'bg-[#093B4B] border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.25)]'
                      : 'bg-[#05212A] border-[#093B4B] hover:border-cyan-500/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Briefcase className="w-6 h-6 text-amber-400" />
                    {selectedRole === 'Job' && <Check className="w-5 h-5 text-amber-300" />}
                  </div>
                  <h4 className="font-bold text-white text-base">💼 Job Candidate</h4>
                  <p className="text-xs text-slate-300">Bank Math, Analytical Ability & Career Aptitude</p>
                </div>

                {/* Self Learner Card */}
                <div
                  onClick={() => handleRoleSelect('Self-Learner', 'Full-Stack Web Development Track')}
                  className={`p-5 rounded-2xl border cursor-pointer transition flex flex-col gap-2 ${
                    selectedRole === 'Self-Learner'
                      ? 'bg-[#093B4B] border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.25)]'
                      : 'bg-[#05212A] border-[#093B4B] hover:border-cyan-500/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Rocket className="w-6 h-6 text-purple-400" />
                    {selectedRole === 'Self-Learner' && <Check className="w-5 h-5 text-purple-300" />}
                  </div>
                  <h4 className="font-bold text-white text-base">🚀 Self-Learner</h4>
                  <p className="text-xs text-slate-300">Tech Stack, Web Development, & Skill Roadmaps</p>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-500 text-white font-bold text-sm flex items-center gap-2 shadow-lg shadow-cyan-600/30 transition"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-2xl font-bold text-white mb-2">Name Your Goal Track</h2>
              <p className="text-slate-300 text-sm mb-6">
                Give a title to your first primary learning roadmap goal.
              </p>

              <div className="space-y-4 mb-8">
                <div>
                  <label className="block text-xs font-semibold text-slate-200 mb-1.5">
                    Goal Title <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={goalTitle}
                    onChange={(e) => setGoalTitle(e.target.value)}
                    className="w-full px-4 py-3 bg-[#03141B] border border-[#093B4B] rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400 font-semibold"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="text-slate-400 hover:text-white text-xs font-semibold px-4 py-2"
                >
                  Back
                </button>

                <button
                  onClick={handleFinish}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-500 text-white font-bold text-sm shadow-lg shadow-cyan-600/30 transition flex items-center gap-2"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>Launch Workspace</span>
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
