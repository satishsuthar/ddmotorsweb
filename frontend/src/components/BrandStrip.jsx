import Marquee from "react-fast-marquee";
import { Cog } from "lucide-react";
import { BRANDS } from "../data/site";

export default function BrandStrip() {
  return (
    <section
      data-testid="brand-strip"
      className="relative border-y border-white/10 bg-panel/60 py-7"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-5">
        <p className="text-center text-[11px] font-semibold uppercase tracking-[0.32em] text-slate-500">
          Servicing every brand on Indian roads
        </p>
      </div>
      <Marquee speed={42} gradient={false} pauseOnHover className="mask-fade-x">
        {BRANDS.map((b) => (
          <span key={b} className="inline-flex items-center gap-9 mx-9">
            <span className="font-display text-xl sm:text-2xl font-medium text-slate-500 hover:text-white transition-colors duration-300">
              {b}
            </span>
            <Cog className="h-4 w-4 text-brand/50 animate-spin-slow" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
