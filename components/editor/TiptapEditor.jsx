"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import { useEffect } from "react";

export default function TiptapEditor({ content, onChange }) {
  const editor = useEditor({
    extensions: [StarterKit, Image],

    content: content || "",

    editorProps: {
      attributes: {
        class: "form-control min-h-[300px] p-3 focus:outline-none",
      },
    },

    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  // Sync external changes
  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content || "");
    }
  }, [content, editor]);

  // Add image from URL
  const addImage = () => {
    const url = window.prompt("Enter image URL");
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  };

  if (!editor) return null;

  return (
    <div className="border rounded">
      {/* TOOLBAR */}{" "}
      <div className="border-bottom p-2 d-flex gap-2 flex-wrap">
        <button
          type="button"
          className="btn btn-sm btn-outline-dark"
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          Bold{" "}
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-dark"
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          Italic
        </button>

        <button
          type="button"
          className="btn btn-sm btn-outline-dark"
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
        >
          H2
        </button>

        <button
          type="button"
          className="btn btn-sm btn-outline-dark"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          List
        </button>

        <button
          type="button"
          className="btn btn-sm btn-outline-dark"
          onClick={addImage}
        >
          Image
        </button>
      </div>
      {/* EDITOR */}
      <EditorContent editor={editor} />
    </div>
  );
}
