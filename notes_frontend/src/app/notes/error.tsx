"use client";

export default function NotesError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="p-6 bg-white rounded-md border border-[var(--border)]">
      <h2 className="text-lg font-semibold mb-2">Something went wrong</h2>
      <p className="text-sm text-red-600 mb-4">{error.message}</p>
      <button
        onClick={() => reset()}
        className="text-sm px-3 py-2 rounded-md bg-[var(--c-primary)] text-white"
      >
        Try again
      </button>
    </div>
  );
}
