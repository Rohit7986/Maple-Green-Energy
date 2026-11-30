import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { footerColumns, site } from "@/content/site";

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.77 2.5 4.77 5.75v5.7h-4v-5.05c0-1.2-.02-2.75-1.75-2.75-1.75 0-2.02 1.3-2.02 2.66v5.14h-4v-11Z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.77-1.77C18.27 5 12 5 12 5s-6.27 0-7.83.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.77 1.77C5.73 19 12 19 12 19s6.27 0 7.83-.43a2.5 2.5 0 0 0 1.77-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-mist">
      <Image
        src="/images/hex-lines.png"
        alt=""
        width={1280}
        height={720}
        className="pointer-events-none absolute -bottom-72 -right-80 hidden w-[900px] max-w-none opacity-40 lg:block"
      />
      <div className="container-site relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:py-20">
        <div>
          <Link href="/" aria-label="Maple Green Energy home">
            <Image src="/images/brand/logo-color.png" alt="Maple Green Energy" width={1028} height={278} className="h-14 w-auto" />
          </Link>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-slate">{site.footerBlurb}</p>
          <div className="mt-6 flex gap-3">
            <a
              href={site.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Maple Green Energy on LinkedIn"
              className="grid h-10 w-10 place-items-center rounded-full bg-white text-navy shadow-sm transition-colors hover:bg-teal hover:text-white"
            >
              <LinkedInIcon />
            </a>
            <a
              href={site.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Maple Green Energy on YouTube"
              className="grid h-10 w-10 place-items-center rounded-full bg-white text-navy shadow-sm transition-colors hover:bg-teal hover:text-white"
            >
              <YouTubeIcon />
            </a>
          </div>
        </div>

        {footerColumns.map((col) => (
          <div key={col.title}>
            <h2 className="text-base">{col.title}</h2>
            <span className="mt-3 block h-0.5 w-8 bg-brand-gradient" />
            <ul className="mt-5 space-y-3">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[15px] text-slate transition-colors hover:text-teal">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h2 className="text-base">Contact</h2>
          <span className="mt-3 block h-0.5 w-8 bg-brand-gradient" />
          <div className="mt-5 space-y-4 text-[15px]">
            {site.offices.map((o) => (
              <address key={o.label} className="not-italic leading-relaxed text-slate">
                <span className="font-semibold text-navy">{o.label}</span>
                <br />
                {o.lines.join(", ")}
              </address>
            ))}
            <a href={`mailto:${site.email}`} className="inline-block font-medium text-teal hover:text-navy">
              {site.email}
            </a>
          </div>
        </div>
      </div>

      <div className="relative border-t border-navy/10">
        <div className="container-site flex flex-col gap-2 py-6 text-sm text-slate sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; <CurrentYear /> {site.name}. All rights reserved.
          </p>
          <p>
            Powered by{" "}
            <a href={site.credit.href} target="_blank" rel="noopener" className="font-medium text-navy hover:text-teal">
              {site.credit.label}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
