"use client";

import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "accent" | "danger";
  full?: boolean;
};

export function Button({ variant = "primary", full, className = "", ...props }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";
  const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
    primary:
      "bg-[var(--c-primary)] text-white hover:bg-[var(--c-primary-600)] focus:ring-[var(--c-primary)]",
    secondary:
      "bg-[var(--c-secondary-50)] text-[var(--c-secondary-800)] hover:bg-[var(--c-secondary-100)] focus:ring-[var(--c-secondary-300)]",
    ghost:
      "bg-transparent text-[var(--fg)] hover:bg-[var(--muted)] focus:ring-[var(--muted)]",
    accent:
      "bg-[var(--c-accent)] text-white hover:brightness-95 focus:ring-[var(--c-accent)]",
    danger:
      "bg-red-500 text-white hover:bg-red-600 focus:ring-red-400",
  };
  return (
    <button
      className={`${base} ${variants[variant]} ${full ? "w-full" : ""} px-3 py-2 ${className}`}
      {...props}
    />
  );
}

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & { label?: string; hint?: string };

export function Input({ label, hint, className = "", ...props }: InputProps) {
  return (
    <label className="block">
      {label && <span className="block text-sm text-[var(--muted-foreground)] mb-1">{label}</span>}
      <input
        className={`w-full rounded-md border border-[var(--border)] bg-white px-3 py-2 text-sm text-[var(--fg)] placeholder-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--c-primary)] ${className}`}
        {...props}
      />
      {hint && <span className="block text-xs mt-1 text-[var(--muted-foreground)]">{hint}</span>}
    </label>
  );
}

type TextAreaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string };

export function TextArea({ label, className = "", ...props }: TextAreaProps) {
  return (
    <label className="block h-full">
      {label && <span className="block text-sm text-[var(--muted-foreground)] mb-1">{label}</span>}
      <textarea
        className={`w-full h-full min-h-[200px] resize-none rounded-md border border-[var(--border)] bg-white px-3 py-2 text-sm text-[var(--fg)] placeholder-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--c-primary)] ${className}`}
        {...props}
      />
    </label>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-lg border border-[var(--border)] bg-white shadow-sm ${className}`}>
      {children}
    </div>
  );
}

export function Separator() {
  return <div className="h-px w-full bg-[var(--border)]" />;
}
