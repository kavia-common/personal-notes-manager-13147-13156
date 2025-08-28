import type { Metadata } from "next";
import "./globals.css";
import Topbar from "@/components/layout/Topbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "MyNotes",
  description: "A simple notes app with auth and search",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Topbar />
        <main className="mx-auto max-w-screen-2xl px-4 py-4">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
