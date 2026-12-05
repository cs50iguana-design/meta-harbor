import { site } from "@/content/siteContent";
import { LogoMark } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-line bg-ink-2/60">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <LogoMark withWordmark />
            <p className="mt-4 text-[12.5px] leading-relaxed text-mist">
              {site.brand.tagline}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3" aria-label="Footer navigation">
            {site.nav.links.map((l) => (
              <a key={l.href} href={l.href} className="text-[12.5px] text-mist transition-colors hover:text-accent">
                {l.label}
              </a>
            ))}
            <a href="#contact" className="text-[12.5px] font-medium text-accent">
              {site.nav.ctaLabel}
            </a>
          </nav>
        </div>

        <div className="mt-10 rounded-2xl border border-line bg-white/[0.015] px-5 py-4">
          <p className="text-[11.5px] leading-relaxed text-faint">{site.footer.honestyNote}</p>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-[11.5px] text-faint sm:flex-row">
          <span>© {year} {site.footer.rights} · {site.brand.founder}</span>
          <span>{site.contact.location}</span>
        </div>
      </div>
    </footer>
  );
}
