import React, { useState } from 'react';
import { X, Link2, Youtube, BookOpen, Bookmark, FileText } from 'lucide-react';
import { Resource } from '../../types';

interface AddResourceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddResource: (resource: Omit<Resource, 'id'>) => void;
}

export const AddResourceModal: React.FC<AddResourceModalProps> = ({
  isOpen,
  onClose,
  onAddResource,
}) => {
  const [type, setType] = useState<Resource['type']>('youtube');
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !url.trim()) return;

    onAddResource({
      type,
      title: title.trim(),
      url: url.trim(),
    });

    setTitle('');
    setUrl('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#062C38] border border-cyan-500/40 w-full max-w-md rounded-2xl p-6 shadow-[0_0_50px_rgba(6,182,212,0.25)] animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between pb-4 border-b border-[#093B4B] mb-5">
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Link2 className="w-5 h-5 text-cyan-400" />
            Add Important Resource Link
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-[#093B4B]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-200 mb-1.5">
              Resource Type
            </label>
            <div className="grid grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => setType('youtube')}
                className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 transition text-xs font-medium ${
                  type === 'youtube'
                    ? 'bg-red-950/80 border-red-500/60 text-red-400'
                    : 'bg-[#03141B] border-[#093B4B] text-slate-400 hover:text-slate-200'
                }`}
              >
                <Youtube className="w-4 h-4 text-red-500" />
                YouTube
              </button>
              <button
                type="button"
                onClick={() => setType('mdn')}
                className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 transition text-xs font-medium ${
                  type === 'mdn'
                    ? 'bg-cyan-950/80 border-cyan-500/60 text-cyan-300'
                    : 'bg-[#03141B] border-[#093B4B] text-slate-400 hover:text-slate-200'
                }`}
              >
                <BookOpen className="w-4 h-4 text-cyan-400" />
                Docs
              </button>
              <button
                type="button"
                onClick={() => setType('stackoverflow')}
                className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 transition text-xs font-medium ${
                  type === 'stackoverflow'
                    ? 'bg-blue-950/80 border-blue-500/60 text-blue-300'
                    : 'bg-[#03141B] border-[#093B4B] text-slate-400 hover:text-slate-200'
                }`}
              >
                <Bookmark className="w-4 h-4 text-blue-400" />
                Thread
              </button>
              <button
                type="button"
                onClick={() => setType('link')}
                className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 transition text-xs font-medium ${
                  type === 'link'
                    ? 'bg-emerald-950/80 border-emerald-500/60 text-emerald-300'
                    : 'bg-[#03141B] border-[#093B4B] text-slate-400 hover:text-slate-200'
                }`}
              >
                <FileText className="w-4 h-4 text-emerald-400" />
                PDF/Link
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-200 mb-1.5">
              Title <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. YouTube Video: Charyapada Explained"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#03141B] border border-[#093B4B] rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-200 mb-1.5">
              URL Link <span className="text-rose-400">*</span>
            </label>
            <input
              type="url"
              required
              placeholder="https://..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#03141B] border border-[#093B4B] rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400"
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
              Add Link
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
