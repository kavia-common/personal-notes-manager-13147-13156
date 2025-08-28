"use client";

import Link from "next/link";
import { Note } from "@/lib/api";

export default function NoteListItem({ note, active }: { note: Note; active?: boolean }) {
  return (
    <Link
      href={`/notes/${note.id}`}
      className={`block rounded-md px-3 py-2 hover:bg-[var(--muted)] ${
        active ? "bg-[var(--muted)]" : ""
      }`}
      aria-label={`Open note ${note.title}`}
    >
      <div className="text-sm font-medium text-[var(--fg)] line-clamp-1">{note.title || "Untitled"}</div>
      <div className="text-xs text-[var(--muted-foreground)] line-clamp-1">
        {note.content || "No content"}
      </div>
    </Link>
  );
}
