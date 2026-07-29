import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  ChevronRight, 
  Copy, 
  Check, 
  Youtube, 
  BookOpen, 
  Bookmark, 
  ExternalLink,
  Code2,
  Edit3,
  Plus,
  Trash2,
  FileText
} from 'lucide-react';
import { TopicNode } from '../types';
import { TipTapEditor } from './TipTapEditor';

interface DetailsDrawerProps {
  topic: TopicNode | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateNotes: (topicId: string, notes: string) => void;
  onOpenAddResourceModal: (topicId: string) => void;
  onDeleteResource: (topicId: string, resourceId: string) => void;
}

export const DetailsDrawer: React.FC<DetailsDrawerProps> = ({
  topic,
  isOpen,
  onClose,
  onUpdateNotes,
  onOpenAddResourceModal,
  onDeleteResource,
}) => {
  const [copied, setCopied] = useState(false);
  const [isEditingNotes, setIsEditingNotes] = useState(false);
  const [notesText, setNotesText] = useState('');

  useEffect(() => {
    if (topic) {
      setNotesText(topic.notes || topic.description || '');
      setIsEditingNotes(false);
    }
  }, [topic]);

  const handleCopyCode = () => {
    if (topic?.codeSnippet) {
      navigator.clipboard.writeText(topic.codeSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSaveNotes = (newNotes: string) => {
    setNotesText(newNotes);
    if (topic) {
      onUpdateNotes(topic.id, newNotes);
    }
  };

  const codeSnippet = topic?.codeSnippet || 
`// Concept Snippet
function studyTopic(name) {
  console.log("Mastering " + name);
}
studyTopic("${topic?.title || 'Topic'}");`;

  return (
    <AnimatePresence>
      {isOpen && topic && (
        <>
          {/* Glassmorphic Backdrop Overlay */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-md z-40"
          />

          {/* Glassmorphic Spring Slide-over Panel */}
          <motion.aside 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[500px] bg-[#062C38]/95 border-l border-cyan-500/50 shadow-[-25px_0_70px_rgba(6,182,212,0.3)] z-50 flex flex-col justify-between overflow-y-auto backdrop-blur-xl"
          >
            <div className="p-6">
              {/* Header Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-[#093B4B] mb-6">
                <div className="flex items-center gap-2 text-slate-300 text-sm font-medium">
                  <ChevronRight className="w-4 h-4 text-cyan-400" />
                  <span>Workspace</span>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.15, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-[#093B4B] transition"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Topic Title */}
              <div className="mb-6">
                <span className="text-xs uppercase tracking-wider font-bold text-cyan-300 block mb-1">
                  Topic Details & Rich Notes
                </span>
                <h2 className="text-2xl font-bold text-slate-100 tracking-tight">
                  {topic.title}
                </h2>
              </div>

              {/* Google Docs-Style TipTap Rich Text Editor */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-cyan-400" />
                    Rich Text Study Notes
                  </h3>
                  {!isEditingNotes && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setIsEditingNotes(true)}
                      className="flex items-center gap-1 text-xs text-cyan-300 hover:text-white font-medium px-2.5 py-1 rounded-lg hover:bg-[#093B4B] border border-cyan-500/30 transition shadow"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Edit Rich Note
                    </motion.button>
                  )}
                </div>

                {isEditingNotes ? (
                  <TipTapEditor content={notesText} onSave={handleSaveNotes} />
                ) : (
                  <div className="text-sm text-slate-200 leading-relaxed bg-[#041A22] border border-[#093B4B] rounded-xl p-4 min-h-[100px] prose prose-invert max-w-none shadow-inner">
                    {notesText ? (
                      <div dangerouslySetInnerHTML={{ __html: notesText }} />
                    ) : (
                      <p className="text-slate-400 italic">No study notes added yet. Click "Edit Rich Note" to use the Google Docs-style editor!</p>
                    )}
                  </div>
                )}
              </div>

              {/* Code Snippet Block */}
              <div className="mb-8">
                <h3 className="text-sm font-semibold text-slate-200 mb-2 flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-cyan-400" />
                  Code / Formula Snippet
                </h3>
                
                <div className="rounded-xl bg-[#03141B] border border-[#093B4B] overflow-hidden shadow-inner">
                  <div className="px-4 py-2.5 bg-[#041A22] border-b border-[#093B4B] flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-400">Code Snippet</span>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleCopyCode}
                      className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-400 transition"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400 font-semibold">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </motion.button>
                  </div>

                  <pre className="p-4 text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed">
                    <code>{codeSnippet}</code>
                  </pre>
                </div>
              </div>

              {/* Related Resources Manager */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-slate-200">Important Resources & Links</h3>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onOpenAddResourceModal(topic.id)}
                    className="flex items-center gap-1 text-xs text-cyan-300 hover:text-white font-semibold hover:bg-[#093B4B] px-2.5 py-1 rounded-lg border border-cyan-500/30 transition shadow"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Link
                  </motion.button>
                </div>

                <div className="flex flex-col gap-3">
                  {topic.resources && topic.resources.length > 0 ? (
                    topic.resources.map(res => (
                      <motion.div
                        key={res.id}
                        whileHover={{ scale: 1.02, x: 4 }}
                        className="flex items-center gap-3 p-3.5 rounded-xl bg-[#041A22] border border-[#093B4B] hover:border-cyan-400 hover:bg-[#083645] text-slate-200 text-xs sm:text-sm font-medium transition shadow-sm group"
                      >
                        {res.type === 'youtube' && <Youtube className="w-5 h-5 text-red-500 shrink-0" />}
                        {res.type === 'mdn' && <BookOpen className="w-5 h-5 text-cyan-400 shrink-0" />}
                        {res.type === 'stackoverflow' && <Bookmark className="w-5 h-5 text-blue-400 shrink-0" />}
                        {res.type === 'link' && <ExternalLink className="w-5 h-5 text-emerald-400 shrink-0" />}
                        
                        <a 
                          href={res.url} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="flex-1 hover:text-cyan-300 transition-colors truncate"
                        >
                          {res.title}
                        </a>

                        <button
                          onClick={() => onDeleteResource(topic.id, res.id)}
                          className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-rose-400 transition"
                          title="Delete Link"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </motion.div>
                    ))
                  ) : (
                    <div className="p-6 text-center border border-dashed border-[#093B4B] rounded-xl bg-[#041A22]/50">
                      <p className="text-xs text-slate-400 mb-2">No resource links added yet.</p>
                      <button
                        onClick={() => onOpenAddResourceModal(topic.id)}
                        className="text-xs font-semibold text-cyan-300 hover:underline"
                      >
                        + Add YouTube, Article, or PDF link
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-[#093B4B] text-center text-xs text-slate-400 bg-[#03141B]">
              Learning Progress Tracker • Glassmorphic Details Panel
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
