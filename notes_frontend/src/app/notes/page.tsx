"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import NoteListItem from "@/components/notes/NoteListItem";
import { Button, Card } from "@/components/ui";
import { Note, listNotes } from "@/lib/api";
import { getToken } from "@/lib/auth";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

/**
 * PUBLIC_INTERFACE
 * Notes page listing the user's notes with search and category filtering.
 */
export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const sp = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.push("/login");
      return;
    }
    const q = sp.get("q") ?? undefined;
    const cat = sp.get("category") ?? undefined;

    setLoading(true);
    listNotes(token, q || undefined, cat || undefined)
      .then(setNotes)
      .finally(() => setLoading(false));
  }, [sp, router]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-4 min-h-[70vh]">
      <Card className="p-0 overflow-hidden">
        <Sidebar />
      </Card>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold">Your Notes</h1>
          <Link href="/notes/new">
            <Button aria-label="Create new note">+ New Note</Button>
          </Link>
        </div>
        <Card className="p-2">
          {loading ? (
            <div className="p-4 text-[var(--muted-foreground)]">Loading notes...</div>
          ) : notes.length === 0 ? (
            <div className="p-4 text-[var(--muted-foreground)]">No notes found.</div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {notes.map((n) => (
                <NoteListItem key={n.id} note={n} />
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
