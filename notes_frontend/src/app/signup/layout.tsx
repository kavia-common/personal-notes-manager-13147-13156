import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MyNotes - Sign up",
  description: "Create a new MyNotes account",
};

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
