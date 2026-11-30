import type { Metadata } from "next";
import { faq as page, related } from "@/content/pages";
import { CtaBand, PageHero, RelatedLinks } from "@/components/sections";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: "/faq/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: page.items.map((i) => ({
    "@type": "Question",
    name: i.q,
    acceptedAnswer: { "@type": "Answer", text: i.a },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <PageHero
        title={page.hero.title}
        text={page.hero.text}
        image="/images/banners/autumn-mountains.jpg"
        crumbs={[{ label: "News and Resources", href: "/news-and-resources/" }, { label: "FAQ" }]}
      />

      <section className="py-20 lg:py-28">
        <div className="container-site max-w-4xl">
          <div className="space-y-4">
            {page.items.map((item, i) => (
              <details
                key={item.q}
                className="group rounded-xl border border-navy/10 bg-white transition-shadow open:shadow-[0_20px_40px_-24px_rgba(5,39,48,0.25)]"
                open={i === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 sm:px-8 [&::-webkit-details-marker]:hidden">
                  <h2 className="font-heading text-base font-semibold text-navy sm:text-lg">{item.q}</h2>
                  <span
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-mist text-teal transition-transform duration-300 group-open:rotate-45"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none">
                      <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </span>
                </summary>
                <div className="px-6 pb-6 sm:px-8">
                  <p>{item.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <RelatedLinks items={[related.hydrogen, related.technology, related.benefits]} />
      <CtaBand {...page.cta} />
    </>
  );
}
