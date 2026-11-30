import type { Metadata } from "next";
import Image from "next/image";
import { related, technology as page } from "@/content/pages";
import { CtaBand, PageHero, RelatedLinks, SectionTitle } from "@/components/sections";
import { Button, Hex } from "@/components/ui";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: "/technology/" },
};

function Equation({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0 rounded-xl border border-navy/10 bg-white p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">{label}</p>
      <p className="mt-3 overflow-x-auto whitespace-nowrap font-heading text-lg font-semibold text-navy sm:text-xl">{children}</p>
    </div>
  );
}

export default function TechnologyPage() {
  return (
    <>
      <PageHero title={page.hero.title} text={page.hero.text} image="/images/banners/autumn-lake.jpg" crumbs={[{ label: "Technology" }]} />

      {/* Intro */}
      <section className="py-20 lg:py-28">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionTitle eyebrow={page.intro.eyebrow} title={page.intro.title} />
            {page.intro.paragraphs.map((p) => (
              <p key={p} className="mt-5 text-lg">
                {p}
              </p>
            ))}
            <Button href="/contact/" className="mt-8">
              Contact Now
            </Button>
          </div>
          <Image
            src="/images/hydrogen-storage.jpg"
            alt="Hydrogen storage tanks beside solar panels and wind turbines"
            width={1500}
            height={826}
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="aspect-[4/3] w-full rounded-xl object-cover"
          />
        </div>
      </section>

      {/* Biomass */}
      <section className="bg-mist py-20 lg:py-24">
        <div className="container-site grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <SectionTitle title={page.biomass.title} />
            <p className="mt-6 text-lg">{page.biomass.text}</p>
          </div>
          <ul className="grid content-center gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {page.biomass.examples.map((e) => (
              <li key={e} className="flex items-center gap-3 rounded-lg bg-white px-5 py-4 font-medium text-navy">
                <Hex className="h-4 w-4 shrink-0 text-teal" />
                {e}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 lg:py-28">
        <div className="container-site">
          <SectionTitle title={page.process.title} className="max-w-3xl" />
          <p className="mt-6 max-w-4xl text-lg">{page.process.text}</p>

          <figure className="mt-12 rounded-2xl border border-navy/10 bg-white p-4 sm:p-8">
            <Image
              src="/images/gasification-diagram.png"
              alt="Diagram: biomass and wastes plus oxygen enter modular gasifiers, producing raw syngas that is cleaned and separated into hydrogen and carbon dioxide"
              width={1920}
              height={1080}
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="hidden w-full sm:block"
            />
            <Image
              src="/images/gasification-diagram-vertical.png"
              alt="Diagram: biomass and wastes plus oxygen enter modular gasifiers, producing raw syngas that is cleaned and separated into hydrogen and carbon dioxide"
              width={440}
              height={1862}
              className="mx-auto w-full max-w-[260px] sm:hidden"
            />
            <figcaption className="mt-4 text-center text-sm text-slate">Simplified biomass gasification process.</figcaption>
          </figure>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Equation label="Simplified example reaction">
              C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + O<sub>2</sub> + H<sub>2</sub>O &rarr; CO + CO<sub>2</sub> + H<sub>2</sub> + other species
            </Equation>
            <Equation label="Water-gas shift reaction">
              CO + H<sub>2</sub>O &rarr; CO<sub>2</sub> + H<sub>2</sub> <span className="text-base font-normal text-slate">(+ small amount of heat)</span>
            </Equation>
          </div>
          <p className="mt-4 text-[15px] italic text-slate">
            <strong className="not-italic text-navy">Note:</strong> {page.process.note}
          </p>

          <div className="mt-12 rounded-xl bg-mist p-8 lg:p-10">
            <h3 className="text-xl">Pyrolysis</h3>
            <p className="mt-3">{page.process.pyrolysis}</p>
            <p className="mt-5 text-sm font-medium text-teal">{page.process.credit}</p>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="relative isolate overflow-hidden bg-navy py-20 text-white/80 lg:py-28">
        <div className="container-site">
          <SectionTitle eyebrow="The case for biomass" title={page.why.title} light className="max-w-3xl" />
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {page.why.points.map((pt, i) => (
              <li key={pt.title} className="rounded-xl border border-white/10 bg-white/5 p-8">
                <span className="text-brand-gradient font-heading text-5xl font-bold">0{i + 1}</span>
                <h3 className="mt-4 text-xl text-white">{pt.title}</h3>
                <p className="mt-3">{pt.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RelatedLinks items={[related.hydrogen, related.benefits, related.faq]} />
      <CtaBand
        title="Interested in Clean Hydrogen?"
        text="Talk to Maple Green Energy about hydrogen production via biomass gasification and how it can support your energy and environmental goals."
        button={{ label: "Contact Now", href: "/contact/" }}
      />
    </>
  );
}
