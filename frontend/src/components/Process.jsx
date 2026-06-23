import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Car } from "lucide-react";
import { PROCESS } from "../data/site";
import { Reveal, Overline } from "./Reveal";
import { GearSpin } from "./Gears";

export default function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 65%", "end 60%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const carTop = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" data-testid="process-section" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_50%,rgba(26,86,219,0.12),transparent_50%)]" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-16">
          <Overline>How it works</Overline>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.02]">
            Four steps to a <span className="text-chrome">flawless drive</span>
          </h2>
        </Reveal>

        <div ref={ref} className="relative">
          <div className="absolute left-[27px] md:left-1/2 top-2 bottom-2 w-px bg-white/10 md:-translate-x-px" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-[27px] md:left-1/2 top-2 bottom-2 w-px bg-gradient-to-b from-brand-light to-brand origin-top md:-translate-x-px shadow-[0_0_14px_rgba(26,86,219,0.7)]"
          />

          <GearSpin
            size={300}
            duration={50}
            className="pointer-events-none absolute -right-10 -top-10 z-0 text-white/[0.03] hidden lg:block"
          />

          <motion.div
            style={{ top: carTop }}
            className="absolute left-[27px] md:left-1/2 -translate-x-1/2 z-20"
            data-testid="process-driver"
          >
            <span className="grid place-items-center h-9 w-9 rounded-full bg-brand text-white shadow-glow ring-4 ring-brand/20">
              <Car className="h-5 w-5" />
            </span>
          </motion.div>

          <div className="space-y-10 md:space-y-0">
            {PROCESS.map((p, i) => {
              const left = i % 2 === 0;
              return (
                <div
                  key={p.no}
                  data-testid={`process-step-${i}`}
                  className={`relative md:grid md:grid-cols-2 md:gap-12 md:items-center ${
                    i > 0 ? "md:-mt-10" : ""
                  }`}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.7 }}
                    className={`pl-20 md:pl-0 ${
                      left ? "md:text-right md:pr-12" : "md:col-start-2 md:pl-12"
                    }`}
                  >
                    <div className="font-display text-6xl sm:text-7xl font-semibold text-white/5 leading-none">
                      {p.no}
                    </div>
                    <h3 className="-mt-8 font-display text-2xl sm:text-3xl font-medium text-white">
                      {p.title}
                    </h3>
                    <p className={`mt-3 text-slate-400 leading-relaxed ${left ? "md:ml-auto" : ""} max-w-md`}>
                      {p.desc}
                    </p>
                  </motion.div>

                  <div
                    className={`absolute top-1 left-[15px] md:left-1/2 md:-translate-x-1/2 ${
                      i > 0 ? "md:top-1/2 md:-translate-y-1/2" : ""
                    }`}
                  >
                    <span className="relative grid place-items-center h-7 w-7 rounded-full bg-ink border border-brand">
                      <span className="h-2.5 w-2.5 rounded-full bg-brand-light animate-pulse-ring" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
