import { site } from "@/content/siteContent";
import { LogoMark } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-ink">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <LogoMark withWordmark tone="dark" />
            <p className="mt-4 text-[12.5px] leading-relaxed text-slate-400">
              {site.brand.tagline}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3" aria-label="Footer navigation">
            {site.nav.links.map((l) => (
              <a key={l.href} href={l.href} className="py-2 text-[12.5px] text-slate-400 transition-colors hover:text-white">
                {l.label}
              </a>
            ))}
            <a href="#contact" className="inline-flex items-center rounded-full bg-brand px-4 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#2b5ce6]">
              {site.nav.ctaLabel}
            </a>
          </nav>
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4">
          <p className="text-[11.5px] leading-relaxed text-slate-400">{site.footer.honestyNote}</p>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-[11.5px] text-slate-500 sm:flex-row">
          <span>© {year} {site.footer.rights} · {site.brand.founder}</span>
          <span>{site.contact.location}</span>
        </div>
      </div>
    </footer>
  );
}
