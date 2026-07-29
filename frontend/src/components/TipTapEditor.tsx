import React, { useEffect, useState } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import { 
  Bold, 
  Italic, 
  Strikethrough, 
  Code, 
  Heading1, 
  Heading2, 
  List, 
  ListOrdered, 
  Quote, 
  Code2, 
  Undo, 
  Redo, 
  Check, 
  CloudUpload
} from 'lucide-react';

interface TipTapEditorProps {
  content: string;
  onSave: (newContent: string) => void;
}

export const TipTapEditor: React.FC<TipTapEditorProps> = ({ content, onSave }) => {
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving'>('saved');

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: 'Write your notes, formulas, or Google Docs-style rich study guide here...',
      }),
    ],
    content: content || '<p></p>',
    onUpdate: ({ editor }) => {
      setSaveStatus('saving');
      const html = editor.getHTML();
      onSave(html);
      setTimeout(() => setSaveStatus('saved'), 600);
    },
  });

  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content || '');
    }
  }, [content, editor]);

  if (!editor) return null;

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden shadow-inner flex flex-col">
      {/* Editor Toolbar */}
      <div className="bg-slate-900/90 border-b border-slate-800 p-2 flex flex-wrap items-center justify-between gap-1">
        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBold().run()}
            className={`p-1.5 rounded hover:bg-slate-800 transition ${
              editor.isActive('bold') ? 'bg-cyan-950 text-cyan-400' : 'text-slate-400'
            }`}
            title="Bold"
          >
            <Bold className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => editor.chain().focus().toggleItalic().run()}
            className={`p-1.5 rounded hover:bg-slate-800 transition ${
              editor.isActive('italic') ? 'bg-cyan-950 text-cyan-400' : 'text-slate-400'
            }`}
            title="Italic"
          >
            <Italic className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => editor.chain().focus().toggleStrike().run()}
            className={`p-1.5 rounded hover:bg-slate-800 transition ${
              editor.isActive('strike') ? 'bg-cyan-950 text-cyan-400' : 'text-slate-400'
            }`}
            title="Strikethrough"
          >
            <Strikethrough className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => editor.chain().focus().toggleCode().run()}
            className={`p-1.5 rounded hover:bg-slate-800 transition ${
              editor.isActive('code') ? 'bg-cyan-950 text-cyan-400' : 'text-slate-400'
            }`}
            title="Inline Code"
          >
            <Code className="w-4 h-4" />
          </button>

          <div className="w-[1px] h-4 bg-slate-800 my-auto mx-1" />

          <button
            type="button"
            onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
            className={`p-1.5 rounded hover:bg-slate-800 transition ${
              editor.isActive('heading', { level: 1 }) ? 'bg-cyan-950 text-cyan-400' : 'text-slate-400'
            }`}
            title="Heading 1"
          >
            <Heading1 className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
            className={`p-1.5 rounded hover:bg-slate-800 transition ${
              editor.isActive('heading', { level: 2 }) ? 'bg-cyan-950 text-cyan-400' : 'text-slate-400'
            }`}
            title="Heading 2"
          >
            <Heading2 className="w-4 h-4" />
          </button>

          <div className="w-[1px] h-4 bg-slate-800 my-auto mx-1" />

          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            className={`p-1.5 rounded hover:bg-slate-800 transition ${
              editor.isActive('bulletList') ? 'bg-cyan-950 text-cyan-400' : 'text-slate-400'
            }`}
            title="Bullet List"
          >
            <List className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            className={`p-1.5 rounded hover:bg-slate-800 transition ${
              editor.isActive('orderedList') ? 'bg-cyan-950 text-cyan-400' : 'text-slate-400'
            }`}
            title="Numbered List"
          >
            <ListOrdered className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
            className={`p-1.5 rounded hover:bg-slate-800 transition ${
              editor.isActive('blockquote') ? 'bg-cyan-950 text-cyan-400' : 'text-slate-400'
            }`}
            title="Quote"
          >
            <Quote className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => editor.chain().focus().toggleCodeBlock().run()}
            className={`p-1.5 rounded hover:bg-slate-800 transition ${
              editor.isActive('codeBlock') ? 'bg-cyan-950 text-cyan-400' : 'text-slate-400'
            }`}
            title="Code Block"
          >
            <Code2 className="w-4 h-4" />
          </button>

          <div className="w-[1px] h-4 bg-slate-800 my-auto mx-1" />

          <button
            type="button"
            onClick={() => editor.chain().focus().undo().run()}
            disabled={!editor.can().undo()}
            className="p-1.5 rounded hover:bg-slate-800 text-slate-400 disabled:opacity-30"
            title="Undo"
          >
            <Undo className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => editor.chain().focus().redo().run()}
            disabled={!editor.can().redo()}
            className="p-1.5 rounded hover:bg-slate-800 text-slate-400 disabled:opacity-30"
            title="Redo"
          >
            <Redo className="w-4 h-4" />
          </button>
        </div>

        {/* Auto-save Status Indicator */}
        <div className="flex items-center gap-1.5 text-xs px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
          {saveStatus === 'saving' ? (
            <>
              <CloudUpload className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span className="text-cyan-400">Saving...</span>
            </>
          ) : (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-slate-400">Saved</span>
            </>
          )}
        </div>
      </div>

      {/* Editor Content Area */}
      <div className="p-4 text-sm text-slate-100 min-h-[160px] focus:outline-none font-sans leading-relaxed">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
};
