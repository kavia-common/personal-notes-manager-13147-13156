import Link from "next/link";
import { Button, Card } from "@/components/ui";

export default function Home() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <Card className="p-8 max-w-xl w-full bg-white">
        <h1 className="text-2xl font-semibold mb-2">Welcome to MyNotes</h1>
        <p className="text-[var(--muted-foreground)] mb-6">
          Capture your thoughts, organize ideas, and search across all your notes. Simple and fast.
        </p>
        <div className="flex gap-3">
          <Link href="/notes"><Button>Open Notes</Button></Link>
          <Link href="/login"><Button variant="secondary">Login</Button></Link>
          <Link href="/signup"><Button variant="ghost">Sign up</Button></Link>
        </div>
      </Card>
    </div>
  );
}
