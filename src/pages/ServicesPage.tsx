import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  BarChart3, ShieldCheck, Gamepad2, MonitorPlay, Globe,
  TrendingUp, CheckCircle2, ArrowUpRight, ChevronDown, Sparkles
} from "lucide-react";
import { services } from "../data";

const iconMap: Record<string, React.ReactNode> = {
  BarChart3:   <BarChart3   className="w-7 h-7" />,
  TrendingUp:  <TrendingUp  className="w-7 h-7" />,
  ShieldCheck: <ShieldCheck className="w-7 h-7" />,
  MonitorPlay: <MonitorPlay className="w-7 h-7" />,
  Globe:       <Globe       className="w-7 h-7" />,
  Gamepad2:    <Gamepad2    className="w-7 h-7" />,
};

const process = [
  { num: "01", title: "Discovery & Audit", desc: "We analyse your current setup, identify gaps, and map opportunities specific to your business." },
  { num: "02", title: "Strategy Design", desc: "A tailored roadmap is built — prioritised by revenue or risk impact, aligned to your timeline." },
  { num: "03", title: "Execution & Integration", desc: "We operate hands-on, integrating with your team to implement, test, and refine." },
  { num: "04", title: "Monitor & Optimise", desc: "Continuous performance tracking ensures outcomes compound over time with transparent reporting." },
];

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, ease: "easeOut" },
};

export default function ServicesPage() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative pt-14 pb-20 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-accent/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="professional-pill mx-auto w-fit">
              <Sparkles className="w-3 h-3" />
              What We Do
            </div>
            <h1 className="text-5xl font-bold tracking-tight font-display sm:text-6xl lg:text-[68px] leading-[1.08] mb-5">
              Services built for{" "}
              <span className="text-gradient-polish">serious growth.</span>
            </h1>
            <p className="text-lg text-text-muted max-w-2xl mx-auto leading-relaxed">
              From programmatic advertising to enterprise cybersecurity — every service Adsec Media
              offers is execution-ready and outcome-focused.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── SERVICE CARDS (expanded) ─── */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {services.map((s, i) => {
              const isOpen = expanded === s.id;
              return (
                <motion.div
                  key={s.id}
                  {...fadeInUp}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className="service-card relative overflow-hidden"
                  style={{
                    borderColor: isOpen ? `${s.accentColor}35` : undefined,
                    background: isOpen ? `linear-gradient(135deg, ${s.accentColor}08, transparent)` : undefined,
                  }}
                >
                  {/* top gradient bar */}
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5 rounded-t-[24px] transition-opacity duration-300"
                    style={{
                      background: `linear-gradient(90deg, ${s.accentColor}, transparent)`,
                      opacity: isOpen ? 1 : 0,
                    }}
                  />

                  <div className="flex items-start gap-5">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center border flex-shrink-0 mt-0.5"
                      style={{ background: `${s.accentColor}18`, borderColor: `${s.accentColor}30` }}
                    >
                      <span style={{ color: s.accentColor }}>{iconMap[s.icon]}</span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h2 className="text-xl font-bold font-display">{s.title}</h2>
                          {s.subtitle && (
                            <p
                              className="text-[10px] font-bold uppercase tracking-widest font-mono mt-0.5"
                              style={{ color: s.accentColor }}
                            >
                              {s.subtitle}
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => setExpanded(isOpen ? null : s.id)}
                          className="flex-shrink-0 w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors"
                          aria-label={isOpen ? "Collapse" : "Expand"}
                        >
                          <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }}>
                            <ChevronDown className="w-4 h-4 text-text-muted" />
                          </motion.div>
                        </button>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-text-muted">{s.description}</p>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key="expanded"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                            className="overflow-hidden"
                          >
                            <div className="mt-5 pt-5 border-t border-white/5">
                              <p
                                className="text-[10px] font-bold uppercase tracking-widest font-mono mb-3"
                                style={{ color: s.accentColor }}
                              >
                                What's included
                              </p>
                              <ul className="space-y-2">
                                {s.features.map((f) => (
                                  <li key={f} className="flex items-center gap-2.5 text-sm text-text-muted">
                                    <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" style={{ color: s.accentColor }} />
                                    {f}
                                  </li>
                                ))}
                              </ul>
                              <div
                                className="mt-4 pt-4 border-t border-white/5 text-[12px] font-medium flex items-center gap-1.5"
                                style={{ color: s.accentColor }}
                              >
                                <span className="text-text-dim">Ideal for:</span> {s.idealFor}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── DIVIDER ─── */}
      <div className="section-divider" />

      {/* ─── PROCESS ─── */}
      <section className="py-24 bg-white/[0.01]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-cyan-accent font-mono mb-3">
              How We Work
            </div>
            <h2 className="text-4xl font-bold tracking-tight font-display sm:text-5xl">
              Our process.
            </h2>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {process.map((step, i) => (
              <motion.div
                key={step.num}
                {...fadeInUp}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="professional-panel relative"
              >
                <div className="text-[48px] font-bold font-display text-cyan-accent/8 leading-none mb-4 select-none">
                  {step.num}
                </div>
                <h3 className="font-bold text-lg font-display mb-2">{step.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{step.desc}</p>
                {i < process.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 text-border-subtle z-10">
                    <ArrowUpRight className="w-5 h-5 rotate-45 text-text-dim/30" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-20 pb-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-8 text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-3xl font-bold font-display sm:text-4xl mb-4">
              Ready to explore a partnership?
            </h2>
            <p className="text-text-muted mb-8">
              Tell us about your goals and we'll map out the right service mix for your stage.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-cyan-accent text-bg-main font-bold text-sm rounded-xl hover:opacity-90 hover:shadow-[0_0_30px_rgba(34,211,238,0.35)] transition-all"
            >
              Get in Touch <ArrowUpRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
