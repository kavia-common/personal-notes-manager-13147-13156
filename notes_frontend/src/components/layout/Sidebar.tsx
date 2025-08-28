"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button, Input } from "../ui";

const defaultCategories = ["All", "Work", "Personal", "Ideas", "Archive"];

export default function Sidebar() {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState(sp.get("q") ?? "");
  const [activeCat, setActiveCat] = useState(sp.get("category") ?? "All");

  useEffect(() => {
    setQuery(sp.get("q") ?? "");
    setActiveCat(sp.get("category") ?? "All");
  }, [sp]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(sp.toString());
    if (query) params.set("q", query);
    else params.delete("q");
    router.push(`${pathname}?${params.toString()}`);
  };

  const onCategoryClick = (cat: string) => {
    const params = new URLSearchParams(sp.toString());
    if (cat === "All") params.delete("category");
    else params.set("category", cat);
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <aside className="h-full w-full md:w-64 border-r border-[var(--border)] bg-[var(--sidebar-bg)] p-4 flex flex-col gap-4">
      <form onSubmit={onSubmit} className="flex gap-2">
        <Input
          placeholder="Search notes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1"
          aria-label="Search notes"
        />
        <Button type="submit" aria-label="Apply search">Search</Button>
      </form>

      <div>
        <div className="text-xs uppercase tracking-wide text-[var(--muted-foreground)] mb-2">
          Categories
        </div>
        <div className="flex flex-wrap md:flex-col gap-2">
          {defaultCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryClick(cat)}
              className={`text-sm rounded-md px-3 py-2 text-left hover:bg-[var(--muted)] ${
                (activeCat ?? "All") === cat ? "bg-[var(--muted)] font-medium" : ""
              }`}
              aria-label={`Filter by category ${cat}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-auto">
        <Link href="/notes/new">
          <Button variant="accent" full aria-label="Create a new note">+ New Note</Button>
        </Link>
      </div>
    </aside>
  );
}
