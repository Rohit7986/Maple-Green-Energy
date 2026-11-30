import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { news as page } from "@/content/pages";
import { CtaBand, PageHero, SectionTitle } from "@/components/sections";
import { ArrowRight } from "@/components/ui";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: "/news-and-resources/" },
};

export default function NewsPage() {
  return (
    <>
      <PageHero title={page.hero.title} text={page.hero.text} image="/images/banners/autumn-woods.jpg" crumbs={[{ label: "News and Resources" }]} />

      <section className="py-20 lg:py-28">
        <div className="container-site">
          <SectionTitle eyebrow={page.intro.eyebrow} title={page.intro.title} className="max-w-4xl" />
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {page.intro.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist py-20 lg:py-28">
        <div className="container-site">
          <SectionTitle eyebrow="Resources" title="Articles and Explainers" />
          <ul className="mt-12 grid gap-8 md:grid-cols-2">
            {page.resources.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group grid h-full overflow-hidden rounded-xl bg-white shadow-[0_20px_40px_-24px_rgba(5,39,48,0.25)] transition-shadow duration-300 hover:shadow-[0_24px_48px_-20px_rgba(5,39,48,0.35)] sm:grid-cols-[0.9fr_1.1fr]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden sm:aspect-auto">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(min-width: 768px) 25vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col p-6 sm:p-7">
                    <span className="text-xs font-semibold uppercase tracking-wider text-teal">{item.tag}</span>
                    <h3 className="mt-2 text-lg leading-snug transition-colors group-hover:text-teal">{item.title}</h3>
                    <p className="mt-3 flex-1 text-[15px]">{item.text}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal">
                      Read more <ArrowRight />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="container-site">
          <SectionTitle eyebrow="In the news" title="Hydrogen in the Headlines" />
          <ul className="mt-10 divide-y divide-navy/10 border-y border-navy/10">
            {page.external.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
                >
                  <div>
                    <p className="text-sm font-medium text-teal">{item.source}</p>
                    <p className="mt-1 font-heading text-lg font-semibold text-navy transition-colors group-hover:text-teal">{item.title}</p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-slate group-hover:text-teal">
                    Read article <ArrowRight />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Have a Question About Hydrogen?"
        text="Our team is happy to share what we know about hydrogen, biomass gasification and the path to a hydrogen-powered future."
        button={{ label: "Contact Us", href: "/contact/" }}
      />
    </>
  );
}
