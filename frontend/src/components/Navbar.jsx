import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { BRAND, NAV_LINKS } from "../data/site";
import { scrollToId } from "./SmoothScroll";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <>
      <motion.header
        data-testid="main-navbar"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "glass" : "bg-transparent border-b border-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-8 h-[72px] flex items-center justify-between">
          <button
            data-testid="navbar-logo"
            onClick={() => go("home")}
            className="flex items-center gap-3 group"
          >
            <img
              src={BRAND.logoMark}
              alt="DD Motors logo"
              className="h-10 w-10 object-contain drop-shadow-[0_0_12px_rgba(26,86,219,0.5)] transition-transform duration-500 group-hover:rotate-[18deg]"
            />
            <span className="flex flex-col leading-none text-left">
              <span className="font-display text-lg font-semibold tracking-wide text-white">
                {BRAND.name}
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-[0.38em] text-brand-light">
                {BRAND.city}
              </span>
            </span>
          </button>

          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <button
                key={l.id}
                data-testid={`nav-link-${l.id}`}
                onClick={() => go(l.id)}
                className="relative px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors duration-300 group"
              >
                {l.label}
                <span className="absolute left-4 right-4 -bottom-0.5 h-px bg-brand-light scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <a
              data-testid="navbar-call-btn"
              href="tel:+919829000000"
              className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              <Phone className="h-4 w-4 text-brand-light" />
              +91 98290 00000
            </a>
            <button
              data-testid="navbar-book-btn"
              onClick={() => go("contact")}
              className="shine relative overflow-hidden px-6 py-3 text-sm font-semibold text-white bg-brand hover:bg-brand-light transition-colors duration-300 shadow-glow"
            >
              Book a Service
            </button>
          </div>

          <button
            data-testid="mobile-menu-toggle"
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden grid place-items-center h-11 w-11 text-white"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            data-testid="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-ink/90 backdrop-blur-xl"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 h-full w-[78%] max-w-sm bg-panel border-l border-white/10 pt-24 px-7"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((l, i) => (
                  <motion.button
                    key={l.id}
                    data-testid={`mobile-nav-${l.id}`}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 * i + 0.1 }}
                    onClick={() => go(l.id)}
                    className="text-left font-display text-2xl font-medium text-white/90 py-3 border-b border-white/5"
                  >
                    {l.label}
                  </motion.button>
                ))}
              </div>
              <button
                data-testid="mobile-book-btn"
                onClick={() => go("contact")}
                className="mt-8 w-full py-4 text-sm font-semibold text-white bg-brand hover:bg-brand-light transition-colors shadow-glow"
              >
                Book a Service
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
