import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, ShieldCheck, Star } from "lucide-react";
import { BRAND, MEDIA } from "../data/site";
import { scrollToId } from "./SmoothScroll";
import { GearSpin } from "./Gears";

const easeOut = [0.22, 1, 0.36, 1];

const titleParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } },
};
const titleChild = {
  hidden: { y: "110%", opacity: 0 },
  show: { y: "0%", opacity: 1, transition: { duration: 0.9, ease: easeOut } },
};

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      data-testid="hero-section"
      className="relative min-h-screen w-full overflow-hidden bg-ink"
    >
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0"
      >
        <img
          src={MEDIA.heroBg}
          alt="Metallic blue luxury car in DD Motors detailing studio"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-ink/95 via-ink/55 to-ink/20" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-ink via-transparent to-ink/30" />
      <div className="absolute inset-0 z-[1] bg-[radial-gradient(circle_at_78%_45%,rgba(26,86,219,0.28),transparent_60%)]" />
      <div className="absolute inset-0 z-[1] bg-grid opacity-20 mask-fade-y" />

      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
        {[0, 1, 2, 3].map((i) => (
          <motion.span
            key={i}
            className="absolute h-px w-1/3 bg-gradient-to-r from-transparent via-brand-light/70 to-transparent"
            style={{ top: `${22 + i * 16}%` }}
            initial={{ x: "-120%", opacity: 0 }}
            animate={{ x: ["-120%", "260%"], opacity: [0, 1, 0] }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              delay: i * 0.7 + 1.2,
              ease: "easeIn",
            }}
          />
        ))}
      </div>

      <GearSpin
        size={460}
        duration={44}
        className="absolute -left-40 -top-24 z-[2] text-white/5 hidden lg:block"
      />

      <motion.div
        style={{ y: contentY }}
        className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 min-h-screen flex flex-col justify-center pt-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex items-center gap-3 mb-7"
        >
          <span className="flex items-center gap-2 px-4 py-2 glass rounded-full text-xs font-medium text-slate-200">
            <ShieldCheck className="h-4 w-4 text-brand-light" />
            {BRAND.city}'s most trusted car care
          </span>
          <span className="hidden sm:flex items-center gap-1.5 px-4 py-2 glass rounded-full text-xs font-medium text-slate-200">
            <Star className="h-3.5 w-3.5 fill-brand-light text-brand-light" />
            4.9 / 5 rated
          </span>
        </motion.div>

        <motion.h1
          variants={titleParent}
          initial="hidden"
          animate="show"
          className="font-display font-bold tracking-tighter leading-[0.92] text-white"
        >
          <span className="block overflow-hidden">
            <motion.span variants={titleChild} className="block text-chrome text-6xl sm:text-7xl lg:text-[8.5rem]">
              DD MOTORS
            </motion.span>
          </span>
          <span className="block overflow-hidden mt-1">
            <motion.span
              variants={titleChild}
              className="block text-3xl sm:text-5xl lg:text-6xl font-medium text-brand-light text-blue-glow"
            >
              Drive With Confidence
            </motion.span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-8 max-w-xl text-base sm:text-lg text-slate-300 leading-relaxed"
        >
          From everyday servicing to showroom-grade detailing — DD Motors blends
          master craftsmanship, genuine parts and obsessive care for every car
          that rolls into our Jodhpur workshop.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.05 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <button
            data-testid="hero-book-btn"
            onClick={() => scrollToId("contact")}
            className="shine group relative px-8 py-4 text-sm font-semibold text-white bg-brand hover:bg-brand-light transition-colors duration-300 shadow-glow overflow-hidden"
          >
            <span className="relative z-10">Book a Service</span>
          </button>
          <button
            data-testid="hero-services-btn"
            onClick={() => scrollToId("services")}
            className="px-8 py-4 text-sm font-medium text-white border border-white/20 hover:border-white/60 backdrop-blur-md transition-colors duration-300"
          >
            Explore Services
          </button>
        </motion.div>
      </motion.div>

      <motion.button
        onClick={() => scrollToId("services")}
        style={{ opacity: fade }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-slate-400"
        data-testid="hero-scroll-indicator"
        aria-label="Scroll down"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-5 w-5" />
        </motion.span>
      </motion.button>
    </section>
  );
}
