"use client";

import NoteEditor from "@/components/notes/NoteEditor";
import { Card } from "@/components/ui";
import { createNote } from "@/lib/api";
import { getToken } from "@/lib/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";

/**
 * PUBLIC_INTERFACE
 * Page to create a new note.
 */
export default function NewNotePage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);

  const onSave = async (data: { title: string; content: string; category?: string }) => {
    const token = getToken();
    if (!token) {
      router.push("/login");
      return;
    }
    try {
      setSaving(true);
      const note = await createNote(token, data);
      router.push(`/notes/${note.id}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-4">
      <Card className="p-0">
        {/* Empty sidebar space for layout consistency */}
        <div className="p-4 text-sm text-[var(--muted-foreground)]">Create a new note</div>
      </Card>
      <Card className="p-4">
        <NoteEditor onSave={onSave} saving={saving} />
      </Card>
    </div>
  );
}
