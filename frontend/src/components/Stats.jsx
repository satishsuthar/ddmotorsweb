import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { STATS } from "../data/site";
import { Reveal, Overline } from "./Reveal";

function Counter({ value, suffix = "", decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf;
    const start = performance.now();
    const duration = 1700;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString("en-IN");

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}

function Gauge({ pct = 0.75, children }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const r = 52;
  const c = 2 * Math.PI * r;
  const gap = 0.25;
  const sweep = c * (1 - gap);
  const offset = sweep * (1 - pct);

  return (
    <div ref={ref} className="relative h-32 w-32 sm:h-36 sm:w-36 grid place-items-center">
      <svg viewBox="0 0 120 120" className="h-full w-full rotate-[135deg]">
        <circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={`${sweep} ${c}`}
        />
        <motion.circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke="url(#gaugeGrad)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={`${sweep} ${c}`}
          initial={{ strokeDashoffset: sweep }}
          animate={inView ? { strokeDashoffset: offset } : {}}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        />
        <defs>
          <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1A56DB" />
            <stop offset="100%" stopColor="#E2E8F0" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  );
}

export default function Stats() {
  return (
    <section data-testid="stats-section" className="relative py-24 sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(26,86,219,0.16),transparent_60%)]" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <Reveal className="text-center mb-14">
          <Overline className="justify-center">By the numbers</Overline>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white">
            A workshop drivers <span className="text-chrome">actually trust</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10 overflow-hidden">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              data-testid={`stat-card-${i}`}
              className="group relative bg-panel p-8 sm:p-10 hover:bg-[#0f1018] transition-colors duration-500 flex flex-col items-center text-center"
            >
              <div className="absolute top-0 left-0 h-px w-0 bg-brand-light group-hover:w-full transition-all duration-700" />
              <Gauge pct={s.pct}>
                <span className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-white">
                  <Counter value={s.value} suffix={s.suffix} decimals={s.decimals || 0} />
                </span>
              </Gauge>
              <p className="mt-4 text-sm sm:text-base text-slate-400">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
