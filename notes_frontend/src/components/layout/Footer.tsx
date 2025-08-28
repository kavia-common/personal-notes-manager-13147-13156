"use client";

export default function Footer() {
  return (
    <footer className="w-full border-t border-[var(--border)] bg-white mt-8">
      <div className="mx-auto max-w-screen-2xl px-4 py-4 text-xs text-[var(--muted-foreground)] flex justify-between">
        <span>&copy; {new Date().getFullYear()} MyNotes</span>
        <span>Built with Next.js</span>
      </div>
    </footer>
  );
}
