import type { Metadata } from "next";
import Image from "next/image";
import { about, related } from "@/content/pages";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { CtaBand, PageHero, RelatedLinks, SectionTitle } from "@/components/sections";
import { Button } from "@/components/ui";

export const metadata: Metadata = {
  title: about.meta.title,
  description: about.meta.description,
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero title={about.hero.title} text={about.hero.text} image="/images/banners/autumn-road.jpg" crumbs={[{ label: "About" }]} />

      {/* Intro */}
      <section className="py-20 lg:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionTitle eyebrow={about.intro.eyebrow} title={about.intro.title} />
            <p className="mt-6 text-lg">{about.intro.text}</p>
          </div>
          <div className="relative">
            <div className="absolute -bottom-5 -left-5 h-full w-full rounded-xl bg-brand-gradient opacity-90" aria-hidden="true" />
            <Image
              src="/images/wind-farm.jpg"
              alt="Wind turbines generating renewable energy above green fields"
              width={2000}
              height={1333}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="relative aspect-[3/2] w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="relative isolate overflow-hidden bg-navy py-20 text-white/80 lg:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Image
            src="/images/autumn-road-vertical.jpg"
            alt="A road winding through colourful autumn trees"
            width={667}
            height={1000}
            sizes="(min-width: 1024px) 35vw, 100vw"
            className="aspect-[4/3] w-full rounded-xl object-cover lg:aspect-[4/5]"
          />
          <div>
            <SectionTitle eyebrow={about.story.eyebrow} title={about.story.title} light />
            {about.story.paragraphs.map((p) => (
              <p key={p} className="mt-6 text-lg">
                {p}
              </p>
            ))}
            <Button href="/technology/" className="mt-10">
              See the technology we champion
            </Button>
          </div>
        </div>
      </section>

      {/* Mission and values */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="container-site">
          <div className="max-w-3xl">
            <SectionTitle eyebrow={about.mission.eyebrow} title={about.mission.title} />
            <p className="mt-6 text-lg">{about.mission.text}</p>
          </div>
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {home.whyUs.values.map((v, i) => (
              <li key={v.title} className="rounded-xl bg-white p-8 shadow-[0_20px_40px_-24px_rgba(5,39,48,0.25)]">
                <span className="text-brand-gradient font-heading text-5xl font-bold">0{i + 1}</span>
                <h3 className="mt-4 text-xl">{v.title}</h3>
                <p className="mt-2 text-[16px]">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Achievements + partnerships */}
      <section className="py-20 lg:py-28">
        <div className="container-site grid gap-12 md:grid-cols-2 lg:gap-20">
          {[about.achievements, about.partnerships].map((block) => (
            <div key={block.title} className="border-t-2 border-teal/30 pt-10">
              <SectionTitle eyebrow={block.eyebrow} title={block.title} as="h2" />
              <p className="mt-6">{block.text}</p>
            </div>
          ))}
        </div>
      </section>

      <RelatedLinks items={[related.technology, related.hydrogen, related.faq]} />

      <CtaBand
        title={about.cta.title}
        text={about.cta.text}
        button={about.cta.button}
        secondary={
          <Button href={site.social.linkedin} variant="outline-light">
            Follow on LinkedIn
          </Button>
        }
      />
    </>
  );
}
