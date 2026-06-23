import Marquee from "react-fast-marquee";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "../data/site";
import { Reveal, Overline } from "./Reveal";

const half = Math.ceil(TESTIMONIALS.length / 2);
const rowA = TESTIMONIALS.slice(0, half);
const rowB = TESTIMONIALS.slice(half);

function Card({ t, i }) {
  return (
    <div
      data-testid={`testimonial-${i}`}
      className="w-[340px] sm:w-[420px] mx-3 shrink-0 border border-white/10 bg-panel p-7 hover:border-brand/50 transition-colors duration-500"
    >
      <div className="flex items-center justify-between">
        <Quote className="h-7 w-7 text-brand-light" />
        <div className="flex gap-0.5">
          {Array.from({ length: 5 }).map((_, k) => (
            <Star key={k} className="h-3.5 w-3.5 fill-brand-light text-brand-light" />
          ))}
        </div>
      </div>
      <p className="mt-5 text-slate-300 leading-relaxed">"{t.quote}"</p>
      <div className="mt-6 flex items-center gap-3">
        <span className="grid place-items-center h-10 w-10 rounded-full bg-brand/15 text-brand-light font-display font-medium">
          {t.name.charAt(0)}
        </span>
        <div>
          <div className="font-medium text-white">{t.name}</div>
          <div className="text-xs text-slate-500">{t.role}</div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section data-testid="testimonials-section" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-14 text-center">
        <Reveal>
          <Overline className="justify-center">Customer love</Overline>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white">
            Drivers across <span className="text-chrome">Jodhpur</span> trust us
          </h2>
        </Reveal>
      </div>

      <div className="space-y-5">
        <Marquee speed={32} gradient={false} pauseOnHover className="mask-fade-x">
          {rowA.map((t, i) => (
            <Card key={t.name} t={t} i={i} />
          ))}
        </Marquee>
        <Marquee speed={32} direction="right" gradient={false} pauseOnHover className="mask-fade-x">
          {rowB.map((t, i) => (
            <Card key={t.name} t={t} i={i + half} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
