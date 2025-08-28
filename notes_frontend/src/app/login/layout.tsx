import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MyNotes - Login",
  description: "Login to your MyNotes account",
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
