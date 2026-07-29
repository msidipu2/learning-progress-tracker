import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronDown, 
  ChevronRight, 
  Layers, 
  Box, 
  Check, 
  CheckSquare, 
  Square, 
  MoreVertical, 
  AlertCircle,
  Plus,
  FileText,
  Link2,
  Edit2,
  Trash2,
  Target,
  Users,
  BookOpen,
  GraduationCap,
  Briefcase,
  Rocket
} from 'lucide-react';
import { TopicNode, CategoryType } from '../types';
import { triggerCompletionConfetti } from '../utils/confetti';

interface DashboardProps {
  goals: TopicNode[];
  activeGoalId: string;
  onSelectGoal: (id: string) => void;
  selectedTopicId: string | null;
  onSelectTopic: (topic: TopicNode) => void;
  onOpenCreateModal: (parentId?: string, defaultType?: 'goal' | 'module' | 'topic') => void;
  onOpenAddResourceModal: (topicId: string) => void;
  onToggleSubTask: (goalId: string, nodeId: string, subTaskId: string) => void;
  onToggleTopicCompleted: (goalId: string, nodeId: string) => void;
  onDeleteNode: (goalId: string, nodeId: string) => void;
  onEditNodeTitle: (goalId: string, nodeId: string, newTitle: string) => void;
}

// Animated Counter Component
const AnimatedCounter: React.FC<{ value: number }> = ({ value }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) {
      setDisplayValue(end);
      return;
    }

    const duration = 600;
    const stepTime = Math.abs(Math.floor(duration / (end - start || 1)));
    const timer = setInterval(() => {
      start += 1;
      setDisplayValue(start);
      if (start >= end) {
        clearInterval(timer);
        setDisplayValue(end);
      }
    }, Math.max(stepTime, 15));

    return () => clearInterval(timer);
  }, [value]);

  return <span>{displayValue}%</span>;
};

export const Dashboard: React.FC<DashboardProps> = ({
  goals,
  activeGoalId,
  onSelectGoal,
  selectedTopicId,
  onSelectTopic,
  onOpenCreateModal,
  onOpenAddResourceModal,
  onToggleSubTask,
  onToggleTopicCompleted,
  onDeleteNode,
  onEditNodeTitle,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | 'ALL'>('ALL');
  const [expandedNodes, setExpandedNodes] = useState<Record<string, boolean>>({
    'goal-bcs': true,
    'goal-webdev': true,
    'goal-bank': true,
    'module-bangla': true,
    'topic-literature': true,
    'topic-translation': true,
    'sub-ancient-period': true,
    'sub-medieval-period': true,
    'module-frontend': true,
    'module-math': true,
  });

  const toggleExpand = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedNodes(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCategorySelect = (cat: CategoryType | 'ALL') => {
    setSelectedCategory(cat);
    const matchingGoals = goals.filter(g => cat === 'ALL' ? true : g.category === cat);
    if (matchingGoals.length > 0) {
      onSelectGoal(matchingGoals[0].id);
    }
  };

  const filteredGoals = goals.filter(g => 
    selectedCategory === 'ALL' ? true : g.category === selectedCategory
  );

  const currentGoal = filteredGoals.find(g => g.id === activeGoalId) || filteredGoals[0] || goals[0];

  const getPersonaBadgeInfo = (category?: CategoryType) => {
    switch (category) {
      case 'Student':
        return { label: 'STUDENT TRACK', bg: 'bg-teal-950/90 text-teal-300 border-teal-500/40' };
      case 'Job':
        return { label: 'JOB CANDIDATE TRACK', bg: 'bg-amber-950/90 text-amber-300 border-amber-500/40' };
      case 'Self-Learner':
        return { label: 'SELF-LEARNER TRACK', bg: 'bg-purple-950/90 text-purple-300 border-purple-500/40' };
      default:
        return { label: 'BCS CANDIDATE TRACK', bg: 'bg-cyan-950/90 text-cyan-300 border-cyan-500/40' };
    }
  };

  return (
    <div className="flex-1 p-3 sm:p-6 md:p-8 pb-24 md:pb-8 overflow-y-auto max-w-5xl mx-auto w-full font-sans">
      {/* Category / Persona Selector Tabs */}
      <motion.div 
        layout
        className="mb-6 flex flex-wrap items-center justify-between gap-3 bg-[#062C38]/90 border border-[#093B4B] p-2 sm:p-3 rounded-2xl backdrop-blur-md shadow-lg"
      >
        <div className="flex items-center gap-1.5 overflow-x-auto py-1 scrollbar-none w-full sm:w-auto">
          <span className="text-xs font-bold text-cyan-300 px-1 shrink-0 flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-cyan-400" />
            Persona:
          </span>
          {(['ALL', 'BCS', 'Student', 'Job', 'Self-Learner'] as const).map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleCategorySelect(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition shrink-0 relative ${
                selectedCategory === cat
                  ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30'
                  : 'text-slate-300 hover:text-white hover:bg-[#093B4B]/60'
              }`}
            >
              {cat === 'ALL' && 'All Tracks'}
              {cat === 'BCS' && '🇧🇩 BCS'}
              {cat === 'Student' && '🎓 Student'}
              {cat === 'Job' && '💼 Job Holder'}
              {cat === 'Self-Learner' && '🚀 Self-Learner'}
            </motion.button>
          ))}
        </div>

        {/* Create New Goal Button */}
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => onOpenCreateModal(undefined, 'goal')}
          className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-500 hover:from-cyan-500 hover:to-teal-400 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-cyan-500/30 transition shrink-0 ml-auto"
        >
          <Plus className="w-4 h-4" />
          New Goal
        </motion.button>
      </motion.div>

      {/* Goal Tabs if Multiple Goals Exist in category */}
      {filteredGoals.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-2">
          {filteredGoals.map((g) => (
            <motion.button
              key={g.id}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelectGoal(g.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border transition shrink-0 ${
                g.id === currentGoal?.id
                  ? 'bg-[#093B4B] border-cyan-400 text-cyan-200 shadow-[0_0_15px_rgba(6,182,212,0.25)]'
                  : 'bg-[#062C38]/70 border-[#093B4B] text-slate-300 hover:text-white'
              }`}
            >
              <Target className="w-3.5 h-3.5 text-cyan-400" />
              <span>{g.title}</span>
              <span className="px-1.5 py-0.5 rounded bg-cyan-950 text-[10px] text-cyan-300 border border-cyan-500/30">
                {g.progress || 0}%
              </span>
            </motion.button>
          ))}
        </div>
      )}

      {/* Main Roadmap Goal Card */}
      {currentGoal ? (
        <motion.div 
          key={currentGoal.id}
          layout
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 rounded-2xl bg-[#062C38] border border-cyan-500/50 p-3.5 sm:p-5 shadow-[0_0_40px_rgba(6,182,212,0.2)] relative overflow-hidden backdrop-blur-md"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
            <div className="flex items-center gap-2.5">
              <motion.button 
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => toggleExpand(currentGoal.id, e)}
                className="text-slate-300 hover:text-white p-1 rounded-lg hover:bg-[#093B4B] transition shrink-0"
              >
                {expandedNodes[currentGoal.id] ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
              </motion.button>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${getPersonaBadgeInfo(currentGoal.category).bg}`}>
                    {getPersonaBadgeInfo(currentGoal.category).label}
                  </span>
                  <h2 className="text-lg sm:text-2xl font-semibold text-slate-100 tracking-tight">
                    {currentGoal.title}
                  </h2>
                </div>
              </div>
            </div>

            {/* Glowing Animated Progress Bar */}
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="w-full sm:w-64 h-3 bg-[#03141B] rounded-full overflow-hidden border border-[#093B4B] p-0.5 relative">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${currentGoal.progress || 0}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-300 rounded-full shadow-[0_0_15px_rgba(20,184,166,0.9)] relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse" />
                </motion.div>
              </div>
              <span className="text-base sm:text-xl font-bold text-slate-100 min-w-[45px]">
                <AnimatedCounter value={currentGoal.progress || 0} />
              </span>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onOpenCreateModal(currentGoal.id, 'module')}
                className="p-1.5 sm:p-2 rounded-xl bg-[#093B4B] hover:bg-cyan-900 text-slate-200 hover:text-white border border-cyan-500/40 transition shadow shrink-0"
                title="Add Module"
              >
                <Plus className="w-4 h-4" />
              </motion.button>
            </div>
          </div>

          {/* Nested Tree Content */}
          <AnimatePresence>
            {expandedNodes[currentGoal.id] && currentGoal.children && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="mt-4 pt-3 border-t border-[#093B4B] flex flex-col gap-3 pl-1 sm:pl-4 overflow-hidden"
              >
                {currentGoal.children.map(node => (
                  <TreeNode 
                    key={node.id}
                    goalId={currentGoal.id}
                    node={node} 
                    expandedNodes={expandedNodes}
                    toggleExpand={toggleExpand}
                    selectedTopicId={selectedTopicId}
                    onSelectTopic={onSelectTopic}
                    onOpenCreateModal={onOpenCreateModal}
                    onOpenAddResourceModal={onOpenAddResourceModal}
                    onToggleSubTask={onToggleSubTask}
                    onToggleTopicCompleted={onToggleTopicCompleted}
                    onDeleteNode={onDeleteNode}
                    onEditNodeTitle={onEditNodeTitle}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="p-8 text-center rounded-2xl bg-[#062C38] border border-[#093B4B]">
          <p className="text-slate-300 text-sm mb-4">No learning goal found in this category.</p>
          <button
            onClick={() => onOpenCreateModal(undefined, 'goal')}
            className="px-4 py-2 rounded-xl bg-cyan-600 text-white font-bold text-xs"
          >
            Create Your First Goal
          </button>
        </div>
      )}
    </div>
  );
};

interface TreeNodeProps {
  goalId: string;
  node: TopicNode;
  expandedNodes: Record<string, boolean>;
  toggleExpand: (id: string, e: React.MouseEvent) => void;
  selectedTopicId: string | null;
  onSelectTopic: (topic: TopicNode) => void;
  onOpenCreateModal: (parentId?: string, defaultType?: 'goal' | 'module' | 'topic') => void;
  onOpenAddResourceModal: (topicId: string) => void;
  onToggleSubTask: (goalId: string, nodeId: string, subTaskId: string) => void;
  onToggleTopicCompleted: (goalId: string, nodeId: string) => void;
  onDeleteNode: (goalId: string, nodeId: string) => void;
  onEditNodeTitle: (goalId: string, nodeId: string, newTitle: string) => void;
}

const TreeNode: React.FC<TreeNodeProps> = ({
  goalId,
  node,
  expandedNodes,
  toggleExpand,
  selectedTopicId,
  onSelectTopic,
  onOpenCreateModal,
  onOpenAddResourceModal,
  onToggleSubTask,
  onToggleTopicCompleted,
  onDeleteNode,
  onEditNodeTitle,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(node.title);

  const isSelected = selectedTopicId === node.id;
  const isExpanded = expandedNodes[node.id];

  const handleCardClick = () => {
    onSelectTopic(node);
  };

  const handleSaveTitle = (e: React.FormEvent) => {
    e.preventDefault();
    if (editedTitle.trim() && editedTitle !== node.title) {
      onEditNodeTitle(goalId, node.id, editedTitle.trim());
    }
    setIsEditing(false);
  };

  const handleToggleTopic = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleTopicCompleted(goalId, node.id);
    if (!node.completed && node.progress !== 100) {
      triggerCompletionConfetti();
    }
  };

  const handleToggleSubTaskClick = (subTaskId: string, currentCompleted: boolean) => {
    onToggleSubTask(goalId, node.id, subTaskId);
    if (!currentCompleted) {
      triggerCompletionConfetti();
    }
  };

  const renderBadge = () => {
    if (node.status === 'completed' || node.completed || node.progress === 100) {
      return (
        <motion.span 
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-emerald-950/90 border border-emerald-500/40 text-emerald-300 text-[11px] sm:text-xs font-semibold flex items-center gap-1 shadow-[0_0_12px_rgba(16,185,129,0.3)]"
        >
          <Check className="w-3 h-3 stroke-[3]" />
          Completed
        </motion.span>
      );
    }
    if (node.progress !== undefined && node.type !== 'goal') {
      return (
        <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-teal-950/80 border border-teal-500/40 text-teal-300 text-[11px] sm:text-xs font-semibold flex items-center gap-1">
          {node.progress}% done
        </span>
      );
    }
    if (node.status === 'revision' || node.revisionNeeded) {
      return (
        <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-amber-950/90 border border-amber-500/50 text-amber-300 text-[11px] sm:text-xs font-semibold flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          Revision
        </span>
      );
    }
    return (
      <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-[#03141B] border border-[#093B4B] text-slate-400 text-[11px] sm:text-xs font-medium">
        Not Started
      </span>
    );
  };

  return (
    <div className="relative pl-3 sm:pl-6 before:absolute before:left-1.5 sm:before:left-2 before:top-0 before:bottom-0 before:w-[2px] before:bg-[#093B4B] last:before:bottom-6">
      <div className="absolute left-1.5 sm:left-2 top-5 sm:top-6 w-3 sm:w-4 h-[2px] bg-[#093B4B]" />

      <motion.div 
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        onClick={handleCardClick}
        className={`group relative rounded-xl border p-3 sm:p-4 transition-all duration-200 cursor-pointer flex flex-col gap-2.5 ${
          isSelected 
            ? 'bg-[#083A4A] border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.3)]' 
            : 'bg-[#05212A] border-[#093B4B] hover:border-cyan-500/50 hover:bg-[#072935]'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
            {node.children && node.children.length > 0 ? (
              <motion.button 
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => toggleExpand(node.id, e)}
                className="text-slate-400 hover:text-white p-1 rounded hover:bg-[#093B4B] transition shrink-0"
              >
                {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </motion.button>
            ) : null}

            {node.type === 'module' && (
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.85 }}
                onClick={handleToggleTopic}
                className="p-1 sm:p-1.5 bg-[#093B4B] hover:bg-[#0c4a5e] text-cyan-300 hover:text-emerald-400 rounded-lg shrink-0 border border-cyan-500/30 transition"
                title="Toggle Module Completion"
              >
                {node.completed || node.progress === 100 ? (
                  <CheckSquare className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Layers className="w-4 h-4 text-cyan-300" />
                )}
              </motion.button>
            )}

            {(node.type === 'topic' || node.type === 'subtopic') && (
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.85 }}
                onClick={handleToggleTopic}
                className="p-1 text-slate-400 hover:text-cyan-400 shrink-0"
                title="Toggle Completion"
              >
                {node.completed || node.progress === 100 ? (
                  <CheckSquare className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-emerald-400" />
                ) : (
                  <Square className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-slate-500" />
                )}
              </motion.button>
            )}

            {isEditing ? (
              <form onSubmit={handleSaveTitle} onClick={(e) => e.stopPropagation()} className="flex-1">
                <input
                  type="text"
                  autoFocus
                  value={editedTitle}
                  onChange={(e) => setEditedTitle(e.target.value)}
                  onBlur={handleSaveTitle}
                  className="w-full bg-[#03141B] px-2 py-1 rounded border border-cyan-400 text-xs sm:text-sm text-white focus:outline-none"
                />
              </form>
            ) : (
              <span className="font-semibold text-slate-200 text-xs sm:text-base group-hover:text-cyan-300 transition-colors truncate">
                {node.title}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {renderBadge()}

            {/* Touch-Friendly Action Buttons (Always accessible on mobile, hover on desktop) */}
            <div className="opacity-100 sm:opacity-0 sm:group-hover:opacity-100 flex items-center gap-0.5 sm:gap-1 transition-opacity bg-[#062C38] border border-[#093B4B] rounded-lg p-0.5 shadow">
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectTopic(node);
                }}
                className="p-1 sm:p-1.5 hover:bg-[#093B4B] hover:text-cyan-300 text-slate-300 rounded transition"
                title="Notes & Resources"
              >
                <FileText className="w-3.5 h-3.5" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenAddResourceModal(node.id);
                }}
                className="p-1 sm:p-1.5 hover:bg-[#093B4B] hover:text-cyan-300 text-slate-300 rounded transition"
                title="Add Resource Link"
              >
                <Link2 className="w-3.5 h-3.5" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenCreateModal(node.id, 'topic');
                }}
                className="p-1 sm:p-1.5 hover:bg-[#093B4B] hover:text-cyan-300 text-slate-300 rounded transition"
                title="Add Sub-topic"
              >
                <Plus className="w-3.5 h-3.5" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsEditing(true);
                }}
                className="p-1 sm:p-1.5 hover:bg-[#093B4B] hover:text-white text-slate-300 rounded transition"
                title="Edit Title"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (confirm(`Delete "${node.title}"?`)) {
                    onDeleteNode(goalId, node.id);
                  }
                }}
                className="p-1 sm:p-1.5 hover:bg-rose-950 hover:text-rose-400 text-slate-300 rounded transition"
                title="Delete"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </motion.button>
            </div>
          </div>
        </div>

        {node.subTasks && node.subTasks.length > 0 && (
          <div className="mt-1 pt-2 border-t border-[#093B4B]/60 flex flex-col gap-2 pl-4 sm:pl-6">
            {node.subTasks.map(st => (
              <motion.div 
                key={st.id} 
                whileHover={{ x: 3 }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleSubTaskClick(st.id, st.completed);
                }}
                className="flex items-center gap-2 text-xs text-slate-300 hover:text-white cursor-pointer py-0.5 group/st"
              >
                <div className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded flex items-center justify-center border transition ${st.completed ? 'bg-cyan-500 border-cyan-400 text-slate-950' : 'border-[#093B4B] bg-[#03141B]'}`}>
                  {st.completed && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
                
                <div 
                  className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full border-2 border-current flex-shrink-0"
                  style={{ color: st.color || '#14b8a6' }}
                />
                
                <span className={`font-medium ${st.completed ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                  {st.title}
                </span>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>

      <AnimatePresence>
        {isExpanded && node.children && node.children.length > 0 && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col gap-2.5 mt-2.5 overflow-hidden"
          >
            {node.children.map(child => (
              <TreeNode
                key={child.id}
                goalId={goalId}
                node={child}
                expandedNodes={expandedNodes}
                toggleExpand={toggleExpand}
                selectedTopicId={selectedTopicId}
                onSelectTopic={onSelectTopic}
                onOpenCreateModal={onOpenCreateModal}
                onOpenAddResourceModal={onOpenAddResourceModal}
                onToggleSubTask={onToggleSubTask}
                onToggleTopicCompleted={onToggleTopicCompleted}
                onDeleteNode={onDeleteNode}
                onEditNodeTitle={onEditNodeTitle}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
