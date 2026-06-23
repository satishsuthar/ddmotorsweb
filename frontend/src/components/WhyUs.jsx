import { motion } from "framer-motion";
import { Check, ArrowUpRight } from "lucide-react";
import { WHY, MEDIA } from "../data/site";
import { Reveal, Overline } from "./Reveal";
import { scrollToId } from "./SmoothScroll";

export default function WhyUs() {
  return (
    <section id="why" data-testid="why-section" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <Reveal className="relative">
          <div className="relative overflow-hidden border border-white/10">
            <img
              src={MEDIA.whyBg}
              alt="DD Motors workshop"
              className="w-full h-[440px] sm:h-[540px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-ink/80 via-transparent to-brand/20" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30, x: -20 }}
            whileInView={{ opacity: 1, y: 0, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="absolute -bottom-8 -right-4 sm:right-6 glass p-6 sm:p-7 w-[230px] shadow-glow-lg"
          >
            <div className="font-display text-5xl font-semibold text-white">98%</div>
            <p className="mt-2 text-sm text-slate-300">
              of our customers return for their next service.
            </p>
          </motion.div>
        </Reveal>

        <div>
          <Reveal>
            <Overline>Why DD Motors</Overline>
            <h2 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.02]">
              Engineering trust, <span className="text-chrome">one car at a time.</span>
            </h2>
            <p className="mt-6 text-slate-400 text-base sm:text-lg leading-relaxed max-w-xl">
              We treat every vehicle like it's our own. No surprises, no
              shortcuts — just honest advice, genuine parts and a finish that
              speaks for itself.
            </p>
          </Reveal>

          <div className="mt-9 grid sm:grid-cols-2 gap-x-8 gap-y-4">
            {WHY.map((w, i) => (
              <motion.div
                key={w}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                data-testid={`why-item-${i}`}
                className="flex items-center gap-3 py-3 border-b border-white/5"
              >
                <span className="grid place-items-center h-6 w-6 rounded-full bg-brand/15 text-brand-light shrink-0">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                <span className="text-slate-200">{w}</span>
              </motion.div>
            ))}
          </div>

          <Reveal delay={0.2}>
            <button
              data-testid="why-cta-btn"
              onClick={() => scrollToId("contact")}
              className="shine relative overflow-hidden mt-10 group inline-flex items-center gap-2 px-8 py-4 text-sm font-semibold text-white bg-brand hover:bg-brand-light transition-colors duration-300 shadow-glow"
            >
              Get a free estimate
              <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
