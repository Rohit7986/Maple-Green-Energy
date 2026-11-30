import type { Metadata } from "next";
import Image from "next/image";
import { benefits as page, related } from "@/content/pages";
import { CtaBand, PageHero, RelatedLinks } from "@/components/sections";
import { ArrowRight } from "@/components/ui";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: "/benefits-of-hydrogen-vehicles-over-battery/" },
  openGraph: { type: "article", images: ["/images/ev-charging.jpg"] },
};

export default function BenefitsPage() {
  return (
    <>
      <PageHero
        title={page.hero.title}
        text={page.hero.text}
        image="/images/banners/autumn-road.jpg"
        crumbs={[{ label: "Technology", href: "/technology/" }, { label: "Hydrogen vs Battery" }]}
      />

      <section className="py-20 lg:py-28">
        <div className="container-site">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="font-heading text-2xl font-bold leading-snug text-navy sm:text-3xl">
                FCEVs and BEVs both produce zero tailpipe emissions. Where they differ is range, refuelling, weight and how they handle the cold.
              </p>
              <p className="mt-6 text-lg">{page.intro}</p>
            </div>
            <Image
              src="/images/ev-charging.jpg"
              alt="Electric vehicle charging at a green energy station"
              width={1500}
              height={1001}
              sizes="(min-width: 1024px) 45vw, 100vw"
              preload
              className="aspect-[3/2] w-full rounded-xl object-cover"
            />
          </div>

          <ol className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {page.items.map((item, i) => (
              <li key={item.title} className="rounded-xl border border-navy/10 bg-white p-7 transition-shadow duration-300 hover:shadow-[0_24px_48px_-24px_rgba(5,39,48,0.3)]">
                <span className="text-brand-gradient font-heading text-4xl font-bold">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="mt-3 text-xl">{item.title}</h2>
                <p className="mt-3 text-[16px]">{item.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-16 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="rounded-xl bg-mist p-8 lg:p-10">
              <h2 className="text-2xl">The Challenges Ahead</h2>
              <p className="mt-4">{page.challenges}</p>
            </div>
            <div className="rounded-xl bg-navy p-8 text-white/85 lg:p-10">
              <p className="text-brand-gradient font-heading text-5xl font-bold">1-1-1</p>
              <h2 className="mt-3 text-2xl text-white">{page.hydrogenShot.title}</h2>
              <p className="mt-3">{page.hydrogenShot.text}</p>
              <a
                href={page.hydrogenShot.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 font-semibold text-mint hover:text-white"
              >
                {page.hydrogenShot.link.label}
                <ArrowRight />
              </a>
            </div>
          </div>
        </div>
      </section>

      <RelatedLinks items={[related.hydrogen, related.technology, related.faq]} />
      <CtaBand
        title="Join Us in Building a Sustainable Future"
        text="Want to learn more about hydrogen for transportation and heavy-duty applications? Get in touch with Maple Green Energy."
        button={{ label: "Get Started", href: "/contact/" }}
      />
    </>
  );
}
