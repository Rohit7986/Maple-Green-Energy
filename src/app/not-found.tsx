import type { Metadata } from "next";
import Link from "next/link";
import { Button, Hex } from "@/components/ui";
import { nav } from "@/content/site";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-navy pb-24 pt-40 text-white/80 sm:pt-48">
      <Hex className="absolute -right-24 top-24 -z-10 h-[420px] w-[420px] text-teal/15" />
      <div className="container-site max-w-3xl">
        <p className="text-brand-gradient font-heading text-7xl font-bold sm:text-8xl">404</p>
        <h1 className="mt-4 text-4xl text-white sm:text-5xl">Page Not Found</h1>
        <p className="mt-5 text-lg">
          The page you are looking for may have moved when we refreshed our website. Try one of these instead:
        </p>
        <ul className="mt-8 flex flex-wrap gap-3">
          {nav.flatMap((n) => [n, ...(n.children ?? [])]).map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="inline-block rounded-full border border-white/20 px-4 py-2 text-sm text-white transition-colors hover:border-mint hover:text-mint"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <Button href="/" className="mt-10">
          Back to Home
        </Button>
      </div>
    </section>
  );
}
