import { motion } from "framer-motion";
import { Wrench, Sparkles, Droplets, CircleDot, ArrowUpRight } from "lucide-react";
import { SERVICES } from "../data/site";
import { Reveal, Overline } from "./Reveal";
import { scrollToId } from "./SmoothScroll";
import Tilt from "./Tilt";

const ICONS = { Wrench, Sparkles, Droplets, CircleDot };

export default function Services() {
  return (
    <section id="services" data-testid="services-section" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <Reveal className="max-w-2xl">
            <Overline>What we do</Overline>
            <h2 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.02]">
              Complete care, <br />
              <span className="text-chrome">under one roof.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-slate-400 text-base sm:text-lg">
              Whatever your car needs — a quick wash, a major repair, or a
              jaw-dropping detail — our specialists deliver it with precision and
              genuine parts.
            </p>
          </Reveal>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 lg:gap-6">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.75, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="[perspective:1100px]"
              >
                <Tilt
                  data-testid={`service-card-${i}`}
                  className="group relative h-full overflow-hidden border border-white/10 bg-panel hover:border-brand/60 transition-colors duration-500"
                >
                  <div className="relative h-60 sm:h-64 overflow-hidden">
                    <img
                      src={s.img}
                      alt={s.title}
                      className="h-full w-full object-cover grayscale-[35%] group-hover:grayscale-0 scale-105 group-hover:scale-110 transition-all duration-[900ms] ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/40 to-transparent" />
                    <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-[1100ms] ease-out bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
                    <div className="absolute top-5 left-5 grid place-items-center h-12 w-12 bg-ink/70 backdrop-blur-md border border-white/10 text-brand-light group-hover:rotate-[360deg] transition-transform duration-700">
                      <Icon className="h-6 w-6" strokeWidth={1.5} />
                    </div>
                  </div>

                  <div className="p-7 sm:p-8 -mt-10 relative">
                    <h3 className="font-display text-2xl font-medium text-white">
                      {s.title}
                    </h3>
                    <p className="mt-3 text-slate-400 leading-relaxed">{s.desc}</p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {s.tags.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-medium uppercase tracking-wider text-slate-400 border border-white/10 px-3 py-1.5"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => scrollToId("contact")}
                      data-testid={`service-cta-${i}`}
                      className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white group/btn"
                    >
                      <span className="border-b border-transparent group-hover/btn:border-brand-light transition-colors">
                        Book this service
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-brand-light group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </button>
                  </div>
                </Tilt>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
