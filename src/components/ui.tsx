import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline-light" | "outline-dark";
  className?: string;
};

export function Button({ href, children, variant = "primary", className = "" }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-[15px] font-semibold transition-all duration-200";
  const styles = {
    primary:
      "bg-brand-gradient text-white shadow-[0_8px_20px_-8px_rgba(0,189,156,0.7)] hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-8px_rgba(0,189,156,0.8)]",
    "outline-light": "border border-white/60 text-white hover:border-white hover:bg-white/10",
    "outline-dark": "border border-navy/20 text-navy hover:border-teal hover:text-teal",
  }[variant];
  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </Link>
  );
}

/** Small hexagon, echoing the logo mark */
export function Hex({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M12 2.5 20.5 7.25v9.5L12 21.5 3.5 16.75v-9.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className={`mb-4 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] ${
        light ? "text-mint" : "text-teal"
      }`}
    >
      <Hex className="h-3.5 w-3.5" />
      {children}
    </p>
  );
}

export function ArrowRight({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className}>
      <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
