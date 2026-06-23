import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, MessageCircle, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { CONTACT } from "../data/site";
import { Reveal, Overline } from "./Reveal";
import { GearSpin } from "./Gears";

const SERVICE_OPTIONS = [
  "General Servicing",
  "Detailing & Coating",
  "Car Wash",
  "Tyres / Batteries",
  "Other",
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", service: SERVICE_OPTIONS[0] });

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error("Please share your name and phone number.");
      return;
    }
    toast.success(`Thanks ${form.name.split(" ")[0]}! Our team will call you shortly.`);
    setForm({ name: "", phone: "", service: SERVICE_OPTIONS[0] });
  };

  const info = [
    { icon: MapPin, label: "Visit us", value: CONTACT.address },
    { icon: Phone, label: "Call", value: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s/g, "")}` },
    { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  ];

  return (
    <section id="contact" data-testid="contact-section" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(26,86,219,0.16),transparent_55%)]" />
      <GearSpin
        size={440}
        duration={60}
        reverse
        className="pointer-events-none absolute -left-32 bottom-4 z-0 text-white/[0.03] hidden lg:block"
      />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16">
        <div>
          <Reveal>
            <Overline>Get in touch</Overline>
            <h2 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.02]">
              Let's get your car <span className="text-chrome">road-ready</span>
            </h2>
            <p className="mt-6 text-slate-400 text-base sm:text-lg max-w-lg">
              Book a slot, request a callback, or just drop by our Jodhpur
              facility. We're happy to help with anything your car needs.
            </p>
          </Reveal>

          <div className="mt-10 space-y-5">
            {info.map((it) => (
              <Reveal key={it.label} delay={0.05}>
                <a
                  href={it.href || undefined}
                  className="flex items-start gap-4 group"
                  data-testid={`contact-${it.label.toLowerCase().replace(/\s/g, "-")}`}
                >
                  <span className="grid place-items-center h-11 w-11 border border-white/10 bg-panel text-brand-light shrink-0 group-hover:border-brand/60 transition-colors">
                    <it.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs uppercase tracking-[0.25em] text-slate-500">
                      {it.label}
                    </div>
                    <div className="mt-1 text-slate-200 group-hover:text-white transition-colors">
                      {it.value}
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}

            <Reveal delay={0.05}>
              <div className="flex items-start gap-4">
                <span className="grid place-items-center h-11 w-11 border border-white/10 bg-panel text-brand-light shrink-0">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-[0.25em] text-slate-500">
                    Working hours
                  </div>
                  {CONTACT.hours.map((h) => (
                    <div key={h.day} className="mt-1 text-slate-200 flex gap-3">
                      <span className="w-20 text-slate-400">{h.day}</span>
                      <span>{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.15}>
          <div className="relative border border-white/10 bg-panel p-7 sm:p-9">
            <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-brand-light to-transparent" />
            <h3 className="font-display text-2xl font-medium text-white">
              Request a callback
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Fill in your details and we'll reach out within working hours.
            </p>

            <form onSubmit={submit} className="mt-7 space-y-5" data-testid="contact-form">
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-slate-500 mb-2">
                  Full name
                </label>
                <input
                  data-testid="contact-name-input"
                  value={form.name}
                  onChange={update("name")}
                  placeholder="e.g. Rajveer Singh"
                  className="w-full bg-ink border border-white/10 px-4 py-3.5 text-white placeholder:text-slate-600 focus:outline-none focus:border-brand transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-slate-500 mb-2">
                  Phone number
                </label>
                <input
                  data-testid="contact-phone-input"
                  value={form.phone}
                  onChange={update("phone")}
                  placeholder="+91 9XXXX XXXXX"
                  className="w-full bg-ink border border-white/10 px-4 py-3.5 text-white placeholder:text-slate-600 focus:outline-none focus:border-brand transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-slate-500 mb-2">
                  Service needed
                </label>
                <div className="flex flex-wrap gap-2">
                  {SERVICE_OPTIONS.map((opt) => (
                    <button
                      type="button"
                      key={opt}
                      data-testid={`service-pill-${opt}`}
                      onClick={() => setForm((f) => ({ ...f, service: opt }))}
                      className={`px-4 py-2 text-sm border transition-colors ${
                        form.service === opt
                          ? "border-brand bg-brand/15 text-white"
                          : "border-white/10 text-slate-400 hover:border-white/30"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                data-testid="contact-submit-btn"
                className="shine relative overflow-hidden group w-full flex items-center justify-center gap-2 py-4 text-sm font-semibold text-white bg-brand hover:bg-brand-light transition-colors duration-300 shadow-glow"
              >
                Request Callback
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href={`https://wa.me/${CONTACT.whatsapp.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noreferrer"
                data-testid="contact-whatsapp-btn"
                className="w-full flex items-center justify-center gap-2 py-4 text-sm font-medium text-white border border-white/15 hover:border-white/40 transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-brand-light" />
                Chat on WhatsApp
              </a>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
