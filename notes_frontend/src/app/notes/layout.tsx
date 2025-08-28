import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MyNotes - Notes",
  description: "Browse and manage your notes",
};

export default function NotesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
