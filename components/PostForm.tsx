"use client";

import { useState } from "react";

interface Props {
  initialTitle?: string;
  initialContent?: string;
  submitLabel: string;
  onSubmit: (title: string, content: string) => void;
  onCancel: () => void;
}

export default function PostForm({
  initialTitle = "",
  initialContent = "",
  submitLabel,
  onSubmit,
  onCancel,
}: Props) {
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    onSubmit(title.trim(), content.trim());
  };

  const valid = title.trim() && content.trim();

  return (
    <form onSubmit={handleSubmit} className="card p-7">
      <label className="mb-2 block text-sm font-semibold text-rabbit-cocoa">
        제목
      </label>
      <input
        className="input mb-5"
        placeholder="어떤 이야기를 들려줄까요? 🐰"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        maxLength={100}
      />

      <label className="mb-2 block text-sm font-semibold text-rabbit-cocoa">
        내용
      </label>
      <textarea
        className="input mb-6 min-h-[220px] resize-y"
        placeholder="자유롭게 이야기를 적어주세요 🥕"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <div className="flex justify-end gap-2">
        <button type="button" className="btn-ghost" onClick={onCancel}>
          취소
        </button>
        <button type="submit" className="btn-primary" disabled={!valid}>
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
