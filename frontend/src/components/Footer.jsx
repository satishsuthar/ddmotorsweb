import { Instagram, Facebook, Youtube, ArrowUp } from "lucide-react";
import { BRAND, NAV_LINKS, CONTACT } from "../data/site";
import { scrollToId } from "./SmoothScroll";

const SOCIAL_ICONS = { Instagram, Facebook, Youtube };

export default function Footer() {
  return (
    <footer data-testid="footer" className="relative border-t border-white/10 bg-ink pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <button onClick={() => scrollToId("home")} className="flex items-center gap-3">
              <img src={BRAND.logoMark} alt="DD Motors" className="h-12 w-12 object-contain" />
              <span className="flex flex-col leading-none text-left">
                <span className="font-display text-xl font-semibold tracking-wide text-white">
                  {BRAND.name}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.36em] text-brand-light">
                  {BRAND.city}
                </span>
              </span>
            </button>
            <p className="mt-6 text-slate-400 max-w-sm leading-relaxed">
              Jodhpur's benchmark for car servicing, detailing and care. Genuine
              parts, master technicians and a promise to make every drive
              confident.
            </p>
            <div className="mt-6 flex gap-3">
              {CONTACT.socials.map((s, i) => {
                const Icon = SOCIAL_ICONS[s.icon];
                return (
                  <a
                    key={i}
                    href={s.href}
                    data-testid={`footer-social-${s.icon.toLowerCase()}`}
                    className="grid place-items-center h-11 w-11 border border-white/10 text-slate-400 hover:text-white hover:border-brand/60 hover:bg-brand/10 transition-colors"
                    aria-label={s.icon}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.28em] text-slate-500 mb-5">
              Explore
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => scrollToId(l.id)}
                    data-testid={`footer-link-${l.id}`}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="text-xs uppercase tracking-[0.28em] text-slate-500 mb-5">
              Reach us
            </h4>
            <ul className="space-y-3 text-slate-300">
              <li>{CONTACT.address}</li>
              <li>
                <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="hover:text-white transition-colors">
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="hover:text-white transition-colors">
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} {BRAND.name}, {BRAND.city}. All rights reserved.
          </p>
          <button
            onClick={() => scrollToId("home")}
            data-testid="footer-back-to-top"
            className="grid place-items-center h-11 w-11 border border-white/10 text-slate-400 hover:text-white hover:border-brand/60 transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="mt-12 select-none pointer-events-none mask-fade-x">
        <div className="font-display font-bold tracking-tighter text-center leading-none text-white/[0.04] text-[22vw] -mb-[4vw]">
          {BRAND.name}
        </div>
      </div>
    </footer>
  );
}
