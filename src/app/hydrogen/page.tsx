import type { Metadata } from "next";
import Image from "next/image";
import { hydrogenPage as page, related } from "@/content/pages";
import { CtaBand, PageHero, RelatedLinks, SectionTitle } from "@/components/sections";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: "/hydrogen/" },
};

export default function HydrogenPage() {
  return (
    <>
      <PageHero
        title={page.hero.title}
        text={page.hero.text}
        image="/images/banners/autumn-mountains.jpg"
        crumbs={[{ label: "Technology", href: "/technology/" }, { label: "Hydrogen" }]}
      />

      <section className="py-20 lg:py-28">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionTitle eyebrow={page.intro.eyebrow} title={page.intro.title} />
            {page.intro.paragraphs.map((p) => (
              <p key={p} className="mt-5 text-lg">
                {p}
              </p>
            ))}
          </div>
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="absolute -bottom-5 -right-5 h-full w-full rounded-xl border-2 border-teal/50" aria-hidden="true" />
            <Image
              src="/images/hydrogen-hands.jpg"
              alt="Hands holding a glowing H2 hydrogen symbol surrounded by clean energy icons"
              width={1500}
              height={1000}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="relative aspect-[4/3.6] w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-mist py-20 lg:py-28">
        <div className="container-site">
          <SectionTitle eyebrow="Benefits" title={page.benefitsTitle} className="max-w-2xl" />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {page.benefits.map((b) => (
              <li
                key={b.title}
                className="rounded-xl bg-white p-8 shadow-[0_20px_40px_-24px_rgba(5,39,48,0.25)] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex h-16 items-end">
                  <Image src={b.icon} alt="" width={120} height={80} className="h-14 w-auto" />
                </div>
                <h3 className="mt-6 text-xl">{b.title}</h3>
                <p className="mt-3 text-[16px]">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Image
            src="/images/hero-hydrogen-pipeline.jpg"
            alt="Green hydrogen pipeline with wind turbines in the background"
            width={1500}
            height={750}
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="aspect-[3/2] w-full rounded-xl object-cover"
          />
          <div>
            <SectionTitle eyebrow={page.commitment.eyebrow} title={page.commitment.title} />
            <p className="mt-6 text-lg">{page.commitment.text}</p>
          </div>
        </div>
      </section>

      <RelatedLinks items={[related.technology, related.benefits, related.faq]} />
      <CtaBand {...page.cta} image="/images/banners/autumn-lake.jpg" />
    </>
  );
}
