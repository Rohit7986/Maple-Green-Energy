import type { Metadata } from "next";
import { contact as page } from "@/content/pages";
import { site } from "@/content/site";
import { PageHero } from "@/components/sections";
import ContactForm from "@/components/ContactForm";
import { Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: "/contact/" },
};

function IconBox({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-brand-gradient grid h-12 w-12 shrink-0 place-items-center rounded-lg text-white" aria-hidden="true">
      {children}
    </span>
  );
}

const pin = (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" strokeLinejoin="round" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    email: site.email,
    logo: `${site.url}/images/brand/logo-stacked.png`,
    sameAs: [site.social.linkedin, site.social.youtube],
    address: [
      { "@type": "PostalAddress", streetAddress: "3750 McKee Road", addressLocality: "San Jose", addressRegion: "CA", addressCountry: "US" },
      { "@type": "PostalAddress", streetAddress: "201-13049 76 Avenue", addressLocality: "Surrey", addressRegion: "BC", addressCountry: "CA" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero title={page.hero.title} text={page.hero.text} image="/images/banners/autumn-foliage.jpg" crumbs={[{ label: "Contact" }]} />

      <section className="py-20 lg:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <Eyebrow>Get in touch</Eyebrow>
            <h2 className="text-3xl leading-tight sm:text-[2.6rem]">We&apos;d Love to Hear from You</h2>
            <p className="mt-5 text-lg">
              Whether you have a question about hydrogen, our technology or working with us, reach out and our team will respond.
            </p>

            <ul className="mt-10 space-y-6">
              <li className="flex gap-4">
                <IconBox>
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" strokeLinejoin="round" />
                  </svg>
                </IconBox>
                <div>
                  <p className="font-heading font-semibold text-navy">Email us</p>
                  <a href={`mailto:${site.email}`} className="text-teal hover:text-navy">
                    {site.email}
                  </a>
                </div>
              </li>
              {site.offices.map((o) => (
                <li key={o.label} className="flex gap-4">
                  <IconBox>{pin}</IconBox>
                  <div>
                    <p className="font-heading font-semibold text-navy">{o.label} office</p>
                    <address className="not-italic">{o.lines.join(", ")}</address>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex gap-4">
              <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy hover:text-teal">
                LinkedIn
              </a>
              <span className="text-navy/30" aria-hidden="true">
                |
              </span>
              <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy hover:text-teal">
                YouTube
              </a>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-[0_30px_60px_-24px_rgba(5,39,48,0.25)] ring-1 ring-navy/5 sm:p-10">
            <h2 className="text-2xl">{page.formTitle}</h2>
            <p className="mb-8 mt-2">{page.formText}</p>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="bg-mist py-20 lg:py-24">
        <div className="container-site">
          <Eyebrow>Our offices</Eyebrow>
          <h2 className="text-3xl leading-tight sm:text-[2.6rem]">Find Us</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {site.offices.map((o) => (
              <div key={o.label} className="overflow-hidden rounded-xl bg-white shadow-[0_20px_40px_-24px_rgba(5,39,48,0.25)]">
                <iframe
                  title={`Map of the ${o.label} office`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(o.mapQuery)}&t=m&z=14&output=embed`}
                  className="h-72 w-full border-0 bg-mist"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="p-6">
                  <p className="font-heading font-semibold text-navy">{o.label}</p>
                  <address className="not-italic">{o.lines.join(", ")}</address>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.mapQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block text-sm font-semibold text-teal hover:text-navy"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
