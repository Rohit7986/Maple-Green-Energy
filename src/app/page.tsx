import Image from "next/image";
import Link from "next/link";
import { home } from "@/content/home";
import { ArrowRight, Button, Eyebrow, Hex } from "@/components/ui";

export default function HomePage() {
  const { hero, about, story, hydrogen, whyUs, insights, cta } = home;

  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[640px] items-end overflow-hidden bg-navy pb-20 pt-36 sm:min-h-[720px] lg:min-h-[86vh] lg:items-center lg:pb-24">
        <Image
          src="/images/hero-hydrogen-pipeline.jpg"
          alt="Green hydrogen pipeline running through fields with wind turbines"
          fill
          sizes="100vw"
          fetchPriority="high"
          loading="eager"
          className="-z-20 object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/95 via-navy/75 to-navy/10" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-navy/70 to-transparent" />
        <div className="container-site">
          <div className="max-w-2xl">
            <Eyebrow light>{hero.eyebrow}</Eyebrow>
            <h1 className="text-[2.6rem] leading-[1.05] tracking-[-0.02em] text-white sm:text-6xl lg:text-[4.5rem]">
              {hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/85 sm:text-xl">{hero.text}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href={hero.primary.href}>
                {hero.primary.label}
                <ArrowRight />
              </Button>
              <Button href={hero.secondary.href} variant="outline-light">
                {hero.secondary.label}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20 lg:py-28">
        <div className="container-site grid items-center gap-10 lg:grid-cols-12 lg:gap-0">
          <div className="relative lg:col-span-6">
            <div className="absolute -left-4 -top-4 h-28 w-28 rounded-xl bg-brand-gradient opacity-90 sm:-left-6 sm:-top-6" aria-hidden="true" />
            <Image
              src="/images/eco-globe.jpg"
              alt="Small eco house with solar panels and wind turbines on a grass-covered globe"
              width={1000}
              height={629}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="relative aspect-[4/3.4] w-full rounded-xl object-cover"
            />
          </div>
          <div className="relative z-10 lg:col-span-6 lg:-ml-16">
            <div className="rounded-xl bg-white p-2 lg:p-12 lg:shadow-[0_30px_60px_-20px_rgba(5,39,48,0.18)]">
              <Eyebrow>{about.eyebrow}</Eyebrow>
              <h2 className="text-3xl leading-tight sm:text-[2.6rem]">{about.title}</h2>
              <p className="mt-6 font-heading text-lg font-semibold text-navy">{about.lead}</p>
              <p className="mt-3">{about.text}</p>
              <Button href={about.cta.href} className="mt-8">
                {about.cta.label}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Story: problem to pathway */}
      <section className="relative isolate overflow-hidden bg-navy py-20 text-white/80 lg:py-28">
        <Image
          src="/images/hex-lines.png"
          alt=""
          width={1280}
          height={720}
          className="pointer-events-none absolute -bottom-48 -right-72 -z-10 hidden w-[900px] max-w-none opacity-25 lg:block"
        />
        <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Eyebrow light>{story.eyebrow}</Eyebrow>
            <h2 className="text-3xl leading-tight text-white sm:text-[2.6rem]">{story.title}</h2>
            <ol className="mt-10 space-y-8">
              {[story.problem, story.pathway].map((step, i) => (
                <li key={step.label} className="flex gap-5">
                  <span className="text-brand-gradient w-14 shrink-0 font-heading text-4xl font-bold leading-none">0{i + 1}</span>
                  <div>
                    <h3 className="text-lg text-white">{step.label}</h3>
                    <p className="mt-2">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Button href={story.cta.href} className="mt-10">
              {story.cta.label}
              <ArrowRight />
            </Button>
          </div>
          <figure className="rounded-2xl bg-white p-4 shadow-2xl shadow-black/30 sm:p-6">
            <Image
              src="/images/gasification-diagram.png"
              alt="Diagram: biomass and wastes plus oxygen enter modular gasifiers, producing raw syngas that is cleaned and separated into hydrogen and carbon dioxide"
              width={1920}
              height={1080}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="w-full"
            />
            <figcaption className="mt-3 text-center text-sm text-slate">
              Simplified biomass gasification: residues in, hydrogen out.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Why Hydrogen */}
      <section className="py-20 lg:py-28">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Eyebrow>{hydrogen.eyebrow}</Eyebrow>
            <h2 className="text-3xl leading-tight sm:text-[2.6rem]">{hydrogen.title}</h2>
            {hydrogen.paragraphs.map((p) => (
              <p key={p} className="mt-5">
                {p}
              </p>
            ))}
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {hydrogen.benefits.map((b) => (
                <li key={b} className="flex items-center gap-3 rounded-lg bg-mist px-4 py-3 font-medium text-navy">
                  <Hex className="h-4 w-4 shrink-0 text-teal" />
                  {b}
                </li>
              ))}
            </ul>
            <Button href={hydrogen.cta.href} className="mt-10">
              {hydrogen.cta.label}
            </Button>
          </div>
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="absolute -bottom-5 -right-5 h-full w-full rounded-xl border-2 border-teal/50" aria-hidden="true" />
            <Image
              src="/images/hydrogen-hands.jpg"
              alt="Hands holding a glowing H2 hydrogen symbol surrounded by clean energy icons"
              width={1500}
              height={1000}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="relative aspect-[4/4.6] w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* Why choose us + values */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="container-site">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Image
              src="/images/team.jpg"
              alt="Team members collaborating in a bright office with plants"
              width={2000}
              height={1333}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="aspect-[3/2] w-full rounded-xl object-cover lg:order-2"
            />
            <div className="lg:order-1">
              <Eyebrow>{whyUs.eyebrow}</Eyebrow>
              <h2 className="text-3xl leading-tight sm:text-[2.6rem]">{whyUs.title}</h2>
              <p className="mt-6 font-heading text-lg font-semibold text-navy">{whyUs.lead}</p>
              <p className="mt-3">{whyUs.text}</p>
            </div>
          </div>

          <ul className="mt-16 grid gap-6 md:grid-cols-3">
            {whyUs.values.map((v, i) => (
              <li
                key={v.title}
                className="group rounded-xl bg-white p-8 shadow-[0_20px_40px_-24px_rgba(5,39,48,0.25)] transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="text-brand-gradient font-heading text-5xl font-bold">0{i + 1}</span>
                <h3 className="mt-4 text-xl">{v.title}</h3>
                <p className="mt-2 text-[16px]">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Insights */}
      <section className="py-20 lg:py-28">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>{insights.eyebrow}</Eyebrow>
              <h2 className="text-3xl leading-tight sm:text-[2.6rem]">{insights.title}</h2>
            </div>
            <Link
              href={insights.viewAll.href}
              className="inline-flex items-center gap-2 font-semibold text-teal transition-colors hover:text-navy"
            >
              {insights.viewAll.label}
              <ArrowRight />
            </Link>
          </div>
          <ul className="mt-12 grid gap-8 md:grid-cols-3">
            {insights.items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-navy/10 bg-white transition-shadow duration-300 hover:shadow-[0_24px_48px_-24px_rgba(5,39,48,0.3)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal">
                      {item.tag}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg leading-snug transition-colors group-hover:text-teal">{item.title}</h3>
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

      {/* CTA band */}
      <section className="relative isolate overflow-hidden py-24 lg:py-32">
        <Image
          src="/images/forest-village.jpg"
          alt=""
          fill
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/90 via-navy/75 to-navy/40" />
        <div className="container-site">
          <div className="max-w-2xl">
            <h2 className="text-3xl leading-tight text-white sm:text-5xl">{cta.title}</h2>
            <p className="mt-6 text-lg text-white/85">{cta.text}</p>
            <Button href={cta.button.href} className="mt-10">
              {cta.button.label}
              <ArrowRight />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
