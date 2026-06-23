import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SHOWCASE } from "../data/site";
import { Overline } from "./Reveal";

export default function Showcase() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["2%", "-72%"]);

  return (
    <section id="showcase" data-testid="showcase-section" ref={ref} className="relative h-[280vh]">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full mb-10">
          <Overline>Our work</Overline>
          <div className="mt-5 flex items-end justify-between gap-6">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.02]">
              The DD Motors <span className="text-chrome">showcase</span>
            </h2>
            <p className="hidden sm:block text-sm text-slate-500 max-w-xs text-right">
              A glimpse of the finishes, builds and transformations leaving our
              workshop.
            </p>
          </div>
        </div>

        <motion.div style={{ x }} className="flex gap-5 lg:gap-7 pl-6 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          {SHOWCASE.map((item, i) => (
            <div
              key={item.title}
              data-testid={`showcase-item-${i}`}
              className="group relative w-[78vw] sm:w-[58vw] lg:w-[40vw] xl:w-[34vw] shrink-0 aspect-[4/3] overflow-hidden border border-white/10"
            >
              <img
                src={item.img}
                alt={item.title}
                className="h-full w-full object-cover scale-105 group-hover:scale-110 transition-transform duration-[1100ms] ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
              <div className="absolute bottom-0 left-0 p-7">
                <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-brand-light">
                  {item.tag}
                </span>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-white">
                  {item.title}
                </h3>
              </div>
              <span className="absolute top-5 right-5 font-display text-sm text-white/40">
                0{i + 1}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
