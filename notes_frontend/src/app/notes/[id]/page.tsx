"use client";

import { useEffect, useState } from "react";
import NoteEditor from "@/components/notes/NoteEditor";
import { Button, Card } from "@/components/ui";
import { Note, deleteNote, getNote, updateNote } from "@/lib/api";
import { getToken } from "@/lib/auth";
import { useParams, useRouter } from "next/navigation";

/**
 * PUBLIC_INTERFACE
 * Page for viewing and editing a single note.
 */
export default function NoteDetailPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const id = params?.id as string;

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.push("/login");
      return;
    }
    setLoading(true);
    getNote(token, id)
      .then(setNote)
      .finally(() => setLoading(false));
  }, [id, router]);

  const onSave = async (data: { title: string; content: string; category?: string }) => {
    const token = getToken();
    if (!token) {
      router.push("/login");
      return;
    }
    setSaving(true);
    try {
      const updated = await updateNote(token, id, data);
      setNote(updated);
    } finally {
      setSaving(false);
    }
  };

  const onDelete = async () => {
    const confirmed = window.confirm("Delete this note?");
    if (!confirmed) return;
    const token = getToken();
    if (!token) {
      router.push("/login");
      return;
    }
    await deleteNote(token, id);
    router.push("/notes");
  };

  if (loading) {
    return <div className="p-4 text-[var(--muted-foreground)]">Loading note...</div>;
  }
  if (!note) {
    return <div className="p-4 text-[var(--muted-foreground)]">Note not found.</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-4">
      <Card className="p-4 flex items-center justify-between">
        <div className="text-sm text-[var(--muted-foreground)]">Editing</div>
        <Button variant="ghost" onClick={() => router.push("/notes")}>Back to list</Button>
      </Card>
      <Card className="p-4">
        <NoteEditor initial={note} onSave={onSave} onDelete={onDelete} saving={saving} />
      </Card>
    </div>
  );
}
