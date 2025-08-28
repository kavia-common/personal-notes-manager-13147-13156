"use client";

import { useEffect, useState } from "react";
import { Button, Input, TextArea } from "../ui";
import { Note } from "@/lib/api";

export type NoteEditorData = {
  title: string;
  content: string;
  category?: string;
};

export default function NoteEditor({
  initial,
  onSave,
  onDelete,
  saving,
}: {
  initial?: Note | null;
  onSave: (data: NoteEditorData) => Promise<void> | void;
  onDelete?: () => Promise<void> | void;
  saving?: boolean;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [content, setContent] = useState(initial?.content ?? "");
  const [category, setCategory] = useState(initial?.category ?? "");

  useEffect(() => {
    setTitle(initial?.title ?? "");
    setContent(initial?.content ?? "");
    setCategory((initial?.category as string) ?? "");
  }, [initial]);

  const handleSave = async () => {
    await onSave({ title, content, category: category || undefined });
  };

  return (
    <div className="flex flex-col h-full gap-3">
      <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
        <div className="md:col-span-4">
          <Input
            label="Title"
            placeholder="Note title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="md:col-span-2">
          <Input
            label="Category"
            placeholder="e.g. Work, Personal"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </div>
      </div>
      <div className="flex-1 min-h-[300px]">
        <TextArea
          label="Content"
          placeholder="Write your note..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="h-[60vh]"
        />
      </div>
      <div className="flex gap-2 justify-end">
        {onDelete && (
          <Button variant="danger" onClick={onDelete} aria-label="Delete note">
            Delete
          </Button>
        )}
        <Button onClick={handleSave} disabled={saving} aria-label="Save note">
          {saving ? "Saving..." : "Save"}
        </Button>
      </div>
    </div>
  );
}
