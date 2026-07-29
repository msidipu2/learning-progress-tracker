import React, { useState, useEffect } from 'react';
import { X, Plus, Target, Layers, FileText } from 'lucide-react';
import { CategoryType } from '../../types';

interface CreateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: {
    type: 'goal' | 'module' | 'topic';
    title: string;
    description?: string;
    category?: CategoryType;
    parentId?: string;
  }) => void;
  parentOptions?: { id: string; title: string; type: string }[];
  initialParentId?: string;
}

export const CreateModal: React.FC<CreateModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  parentOptions = [],
  initialParentId,
}) => {
  const [createType, setCreateType] = useState<'goal' | 'module' | 'topic'>('goal');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<CategoryType>('BCS');
  const [parentId, setParentId] = useState<string>('');

  useEffect(() => {
    if (isOpen) {
      if (initialParentId) {
        setParentId(initialParentId);
        const opt = parentOptions.find((o) => o.id === initialParentId);
        if (opt?.type === 'goal') {
          setCreateType('module');
        } else {
          setCreateType('topic');
        }
      } else if (parentOptions.length > 0) {
        setParentId(parentOptions[0].id);
      }
    }
  }, [isOpen, initialParentId, parentOptions]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSubmit({
      type: createType,
      title: title.trim(),
      description: description.trim(),
      category: createType === 'goal' ? category : undefined,
      parentId: createType !== 'goal' ? (parentId || initialParentId) : undefined,
    });

    setTitle('');
    setDescription('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#062C38] border border-cyan-500/40 w-full max-w-lg rounded-2xl p-6 shadow-[0_0_50px_rgba(6,182,212,0.25)] animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between pb-4 border-b border-[#093B4B] mb-5">
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Plus className="w-5 h-5 text-cyan-400" />
            Add New Item
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-[#093B4B]">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Type Selector Tabs */}
        <div className="grid grid-cols-3 gap-2 mb-5 p-1 bg-[#03141B] border border-[#093B4B] rounded-xl">
          <button
            type="button"
            onClick={() => setCreateType('goal')}
            className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
              createType === 'goal'
                ? 'bg-cyan-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            New Goal
          </button>
          <button
            type="button"
            onClick={() => setCreateType('module')}
            className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
              createType === 'module'
                ? 'bg-cyan-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            New Module
          </button>
          <button
            type="button"
            onClick={() => setCreateType('topic')}
            className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
              createType === 'topic'
                ? 'bg-cyan-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Sub-Topic
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-200 mb-1.5">
              Title <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              required
              placeholder={
                createType === 'goal'
                  ? 'e.g. BCS Preliminary 46th Track'
                  : createType === 'module'
                  ? 'e.g. MODULE: English Grammar'
                  : 'e.g. Sub-Topic: Noun & Pronoun Rules'
              }
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#03141B] border border-[#093B4B] rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400"
            />
          </div>

          {createType === 'goal' && (
            <div>
              <label className="block text-xs font-semibold text-slate-200 mb-1.5">
                Audience / Category Persona
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as CategoryType)}
                className="w-full px-3.5 py-2.5 bg-[#03141B] border border-[#093B4B] rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
              >
                <option value="BCS">BCS Examinee</option>
                <option value="Student">Student (School / College / Varsity)</option>
                <option value="Job">Job Holder / Candidate</option>
                <option value="Self-Learner">Self-Learner (Tech / Skills)</option>
              </select>
            </div>
          )}

          {createType !== 'goal' && parentOptions.length > 0 && (
            <div>
              <label className="block text-xs font-semibold text-slate-200 mb-1.5">
                Attach Under Parent Item
              </label>
              <select
                value={parentId}
                onChange={(e) => setParentId(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#03141B] border border-[#093B4B] rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
              >
                {parentOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    [{opt.type.toUpperCase()}] {opt.title}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-200 mb-1.5">
              Description (Optional)
            </label>
            <textarea
              rows={3}
              placeholder="Add key objectives or notes overview..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#03141B] border border-[#093B4B] rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#093B4B]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white rounded-xl hover:bg-[#093B4B] transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-semibold bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl shadow-lg shadow-cyan-600/20 transition"
            >
              Create Item
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
