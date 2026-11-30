import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Button, Eyebrow } from "./ui";

type Crumb = { label: string; href?: string };

/** Banner used at the top of every inner page */
export function PageHero({
  title,
  text,
  image,
  crumbs,
}: {
  title: string;
  text?: string;
  image: string;
  crumbs: Crumb[];
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy pb-16 pt-36 sm:pb-20 sm:pt-44">
      <Image src={image} alt="" fill sizes="100vw" fetchPriority="high" loading="eager" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/50" />
      <div className="container-site">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-white/70">
            <li>
              <Link href="/" className="hover:text-mint">
                Home
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {c.href ? (
                  <Link href={c.href} className="hover:text-mint">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-mint" aria-current="page">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="max-w-4xl text-4xl leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-lg text-white/85 sm:text-xl">{text}</p>}
      </div>
    </section>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  light = false,
  className = "",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  light?: boolean;
  className?: string;
  as?: "h2" | "h3";
}) {
  return (
    <div className={className}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <Tag className={`text-3xl leading-tight sm:text-[2.6rem] ${light ? "text-white" : ""}`}>{title}</Tag>
    </div>
  );
}

/** Full-width photo band with a call to action */
export function CtaBand({
  title,
  text,
  button,
  image = "/images/forest-village.jpg",
  secondary,
}: {
  title: string;
  text: string;
  button: { label: string; href: string };
  image?: string;
  secondary?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden py-24 lg:py-32">
      <Image src={image} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/90 via-navy/75 to-navy/40" />
      <div className="container-site">
        <div className="max-w-2xl">
          <h2 className="text-3xl leading-tight text-white sm:text-5xl">{title}</h2>
          <p className="mt-6 text-lg text-white/85">{text}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href={button.href}>
              {button.label}
              <ArrowRight />
            </Button>
            {secondary}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Cards linking to related pages */
export function RelatedLinks({
  title = "Keep exploring",
  items,
}: {
  title?: string;
  items: { title: string; text: string; href: string }[];
}) {
  return (
    <section className="bg-mist py-20 lg:py-24">
      <div className="container-site">
        <SectionTitle eyebrow="Resources" title={title} />
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group flex h-full flex-col rounded-xl bg-white p-7 shadow-[0_20px_40px_-24px_rgba(5,39,48,0.25)] transition-transform duration-300 hover:-translate-y-1"
              >
                <h3 className="text-lg leading-snug transition-colors group-hover:text-teal">{item.title}</h3>
                <p className="mt-3 flex-1 text-[15px]">{item.text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal">
                  Read more <ArrowRight />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
