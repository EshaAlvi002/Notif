// app/components/RichTextEditor.tsx (FIXED VERSION)

"use client";

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { useEffect } from 'react';
import { Libre_Franklin } from "next/font/google";

const libre = Libre_Franklin({ subsets: ["latin"], weight: ["400"] });

type RichTextEditorProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export default function RichTextEditor({ value, onChange, placeholder }: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: value,
    immediatelyRender: false, // FIX: Add this to prevent SSR hydration issues
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: `${libre.className} prose prose-sm max-w-none focus:outline-none min-h-[200px] px-4 py-3 border border-[#DDD] rounded-md`,
      },
    },
  });

  // Sync external value changes with editor
  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value);
    }
  }, [value, editor]);

  if (!editor) {
    return (
      <div className={`${libre.className} min-h-[200px] px-4 py-3 border border-[#DDD] rounded-md bg-gray-50 flex items-center justify-center text-gray-500`}>
        Loading editor...
      </div>
    );
  }

  return (
    <div className="border border-[#DDD] rounded-md overflow-hidden">
      {/* Toolbar */}
      <div className="bg-[#F8F6F2] border-b border-[#DDD] p-2 flex flex-wrap gap-1">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`px-3 py-1.5 rounded text-sm font-medium transition ${
            editor.isActive('bold')
              ? 'bg-[#2F3A2E] text-white'
              : 'bg-white text-[#181818] hover:bg-gray-100'
          }`}
          title="Bold (Ctrl+B)"
        >
          <strong>B</strong>
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`px-3 py-1.5 rounded text-sm font-medium transition ${
            editor.isActive('italic')
              ? 'bg-[#2F3A2E] text-white'
              : 'bg-white text-[#181818] hover:bg-gray-100'
          }`}
          title="Italic (Ctrl+I)"
        >
          <em>I</em>
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={`px-3 py-1.5 rounded text-sm font-medium transition ${
            editor.isActive('strike')
              ? 'bg-[#2F3A2E] text-white'
              : 'bg-white text-[#181818] hover:bg-gray-100'
          }`}
          title="Strikethrough"
        >
          <s>S</s>
        </button>

        <div className="w-px h-6 bg-[#DDD] mx-1" />

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={`px-3 py-1.5 rounded text-sm font-medium transition ${
            editor.isActive('heading', { level: 2 })
              ? 'bg-[#2F3A2E] text-white'
              : 'bg-white text-[#181818] hover:bg-gray-100'
          }`}
          title="Heading 2"
        >
          H2
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          className={`px-3 py-1.5 rounded text-sm font-medium transition ${
            editor.isActive('heading', { level: 3 })
              ? 'bg-[#2F3A2E] text-white'
              : 'bg-white text-[#181818] hover:bg-gray-100'
          }`}
          title="Heading 3"
        >
          H3
        </button>

        <div className="w-px h-6 bg-[#DDD] mx-1" />

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`px-3 py-1.5 rounded text-sm font-medium transition ${
            editor.isActive('bulletList')
              ? 'bg-[#2F3A2E] text-white'
              : 'bg-white text-[#181818] hover:bg-gray-100'
          }`}
          title="Bullet List"
        >
          • List
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`px-3 py-1.5 rounded text-sm font-medium transition ${
            editor.isActive('orderedList')
              ? 'bg-[#2F3A2E] text-white'
              : 'bg-white text-[#181818] hover:bg-gray-100'
          }`}
          title="Numbered List"
        >
          1. List
        </button>

        <div className="w-px h-6 bg-[#DDD] mx-1" />

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={`px-3 py-1.5 rounded text-sm font-medium transition ${
            editor.isActive('blockquote')
              ? 'bg-[#2F3A2E] text-white'
              : 'bg-white text-[#181818] hover:bg-gray-100'
          }`}
          title="Quote"
        >
          " Quote
        </button>

        <div className="w-px h-6 bg-[#DDD] mx-1" />

        <button
          type="button"
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          className="px-3 py-1.5 rounded text-sm font-medium bg-white text-[#181818] hover:bg-gray-100 transition"
          title="Horizontal Line"
        >
          ―
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
          className="px-3 py-1.5 rounded text-sm font-medium bg-white text-[#181818] hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
          title="Undo (Ctrl+Z)"
        >
          ↶ Undo
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
          className="px-3 py-1.5 rounded text-sm font-medium bg-white text-[#181818] hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
          title="Redo (Ctrl+Y)"
        >
          ↷ Redo
        </button>
      </div>

      {/* Editor Content */}
      <div className="bg-white">
        <EditorContent editor={editor} />
        {!value && placeholder && (
          <div className={`${libre.className} absolute top-[52px] left-4 text-gray-400 pointer-events-none`}>
            {placeholder}
          </div>
        )}
      </div>

      {/* Character/Word Count */}
      <div className="bg-[#F8F6F2] border-t border-[#DDD] px-4 py-2 flex justify-between text-xs text-[#181818]/60">
        <span>
          {editor.storage.characterCount?.characters() || 0} characters
        </span>
        <span>
          {editor.storage.characterCount?.words() || 0} words
        </span>
      </div>
    </div>
  );
}