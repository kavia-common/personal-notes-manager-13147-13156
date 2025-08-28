"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { clearAuth, getUser } from "@/lib/auth";
import { Button } from "../ui";
import { useEffect, useState } from "react";

export default function Topbar() {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const u = getUser();
    setUserEmail(u?.email ?? null);
  }, []);

  const logout = () => {
    clearAuth();
    router.push("/login");
  };

  return (
    <header className="w-full border-b border-[var(--border)] bg-white">
      <div className="mx-auto max-w-screen-2xl px-4 h-14 flex items-center justify-between">
        <Link href="/notes" className="flex items-center gap-2">
          <div className="w-2 h-6 rounded bg-[var(--c-primary)]" />
          <span className="text-base font-semibold tracking-wide text-[var(--fg)]">
            MyNotes
          </span>
        </Link>

        <div className="flex items-center gap-3">
          {userEmail ? (
            <>
              <span className="text-sm text-[var(--muted-foreground)]">{userEmail}</span>
              <Button variant="ghost" onClick={logout} aria-label="Logout">Logout</Button>
            </>
          ) : (
            <div className="flex gap-2">
              <Link href="/login"><Button variant="ghost">Login</Button></Link>
              <Link href="/signup"><Button variant="primary">Sign up</Button></Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
