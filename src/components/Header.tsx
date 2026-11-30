"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/content/site";
import { Button } from "./ui";

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`h-4 w-4 ${className}`}>
      <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation (adjust state during render, per React docs)
  const [prevPath, setPrevPath] = useState(pathname);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setOpen(false);
    setOpenSub(null);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const solid = scrolled || open;
  const isActive = (href: string, children?: { href: string }[]) =>
    href === "/"
      ? pathname === "/"
      : pathname.startsWith(href) || !!children?.some((c) => pathname.startsWith(c.href));

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? "bg-white/95 shadow-[0_1px_0_rgba(5,39,48,0.08)] backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="container-site flex h-[76px] items-center justify-between gap-6">
        <Link href="/" className="shrink-0" aria-label="Maple Green Energy home">
          <Image
            src={solid ? "/images/brand/logo-color.png" : "/images/brand/logo-white.png"}
            alt="Maple Green Energy"
            width={solid ? 1028 : 1048}
            height={solid ? 278 : 305}
            className="h-11 w-auto sm:h-[52px]"
            preload
          />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => {
              const active = isActive(item.href, item.children);
              const color = solid
                ? active
                  ? "text-teal"
                  : "text-navy hover:text-teal"
                : active
                  ? "text-mint"
                  : "text-white hover:text-mint";
              return (
                <li key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1 rounded-md px-3 py-2 text-[15px] font-medium transition-colors ${color}`}
                    aria-current={pathname === item.href ? "page" : undefined}
                  >
                    {item.label}
                    {item.children && <Chevron className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />}
                  </Link>
                  {item.children && (
                    <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      <ul className="w-72 rounded-lg border border-navy/5 bg-white p-2 shadow-xl shadow-navy/10">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className={`block rounded-md px-4 py-2.5 text-[15px] transition-colors hover:bg-mist hover:text-teal ${
                                pathname === child.href ? "text-teal" : "text-navy"
                              }`}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <Button href="/contact/">Get Started</Button>
        </div>

        <button
          type="button"
          className={`-mr-2 rounded-md p-2 lg:hidden ${solid ? "text-navy" : "text-white"}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

    </header>
      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 top-[76px] z-40 overflow-y-auto bg-white transition-all duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="container-site py-6">
          <ul className="divide-y divide-navy/10">
            {nav.map((item) => (
              <li key={item.href}>
                <div className="flex items-center justify-between">
                  <Link
                    href={item.href}
                    className={`block py-4 font-heading text-lg font-semibold ${
                      isActive(item.href, item.children) ? "text-teal" : "text-navy"
                    }`}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <button
                      type="button"
                      className="rounded-md p-2 text-navy"
                      aria-expanded={openSub === item.href}
                      aria-label={`Show ${item.label} pages`}
                      onClick={() => setOpenSub((v) => (v === item.href ? null : item.href))}
                    >
                      <Chevron className={`h-5 w-5 transition-transform ${openSub === item.href ? "rotate-180" : ""}`} />
                    </button>
                  )}
                </div>
                {item.children && openSub === item.href && (
                  <ul className="mb-4 space-y-1 border-l-2 border-teal/40 pl-4">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} className="block py-2 text-[16px] text-slate hover:text-teal">
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <Button href="/contact/" className="mt-8 w-full">
            Get Started
          </Button>
        </nav>
      </div>
    </>
  );
}
