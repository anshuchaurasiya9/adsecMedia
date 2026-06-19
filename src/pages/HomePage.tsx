import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  BarChart3, ShieldCheck, Gamepad2, MonitorPlay, Globe,
  ArrowUpRight, CheckCircle2, ChevronRight, Zap, TrendingUp, Sparkles
} from "lucide-react";
import { services, stats, caseStudies } from "../data";

const iconMap: Record<string, React.ReactNode> = {
  BarChart3:   <BarChart3   className="w-6 h-6" />,
  TrendingUp:  <TrendingUp  className="w-6 h-6" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6" />,
  MonitorPlay: <MonitorPlay className="w-6 h-6" />,
  Globe:       <Globe       className="w-6 h-6" />,
  Gamepad2:    <Gamepad2    className="w-6 h-6" />,
};

const accentStyle: Record<string, string> = {
  cyan:    "text-cyan-400",
  emerald: "text-emerald-400",
  red:     "text-red-400",
  purple:  "text-purple-400",
  blue:    "text-blue-400",
  yellow:  "text-yellow-400",
};

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, ease: "easeOut" },
};

export default function HomePage() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative pt-14 pb-28 overflow-hidden">
        {/* Grid background */}
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
          <div className="grid items-center gap-16 lg:grid-cols-[1fr_400px]">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: "easeOut" }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="professional-pill"
              >
                <Sparkles className="w-3 h-3" />
                Media · Monetisation · Cybersecurity
              </motion.div>

              <h1 className="text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-[72px] font-display mb-6">
                Build visibility.{" "}
                <span className="text-gradient-polish block mt-1">Increase revenue.</span>{" "}
                <span className="text-white/85 block mt-1">Strengthen security.</span>
              </h1>

              <p className="max-w-xl text-lg leading-relaxed text-text-muted mb-10">
                We help digital businesses scale through advanced programmatic strategy, app
                monetisation, and enterprise-grade vulnerability management — all under one roof.
              </p>

              <div className="flex flex-wrap gap-4 mb-14">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-cyan-accent text-bg-main font-bold text-sm rounded-xl hover:opacity-90 hover:shadow-[0_0_25px_rgba(34,211,238,0.35)] transition-all"
                >
                  Start a Conversation
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/10 text-white font-medium text-sm rounded-xl hover:bg-white/5 hover:border-white/20 transition-all"
                >
                  Explore Services
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 max-w-md">
                {stats.map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45 + idx * 0.08 }}
                    className="professional-stat-card"
                  >
                    <div className="text-2xl font-bold text-cyan-accent font-display">{item.value}</div>
                    <div className="mt-1 text-[11px] text-text-dim font-medium leading-tight">{item.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: "easeOut" }}
              className="flex flex-col gap-4"
            >
              {/* Services preview panel */}
              <div className="professional-panel">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-accent font-mono">
                    Core Services
                  </span>
                  <Link to="/services" className="text-[11px] text-text-dim hover:text-cyan-accent transition-colors flex items-center gap-1">
                    View all <ArrowUpRight className="w-3 h-3" />
                  </Link>
                </div>
                <div className="space-y-2">
                  {services.slice(0, 5).map((s) => (
                    <motion.div
                      key={s.id}
                      whileHover={{ x: 3 }}
                      className="flex items-center gap-3 p-2.5 bg-black/20 rounded-xl border border-white/5 hover:border-white/10 transition-all cursor-default"
                    >
                      <span className={accentStyle[s.color]}>{iconMap[s.icon]}</span>
                      <span className="text-[13px] font-medium text-text-main/90">{s.title}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Case study teaser */}
              <div className="professional-panel bg-gradient-to-br from-cyan-accent/8 to-transparent border-cyan-accent/15">
                <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-accent font-mono mb-2">
                  Latest Result
                </div>
                <div className="text-base font-bold font-display mb-1.5">Revenue Optimization</div>
                <p className="text-[12px] leading-relaxed text-text-muted mb-4">
                  22% uplift in eCPM within 60 days through refined ad stack setup and demand alignment.
                </p>
                <Link
                  to="/case-studies"
                  className="inline-flex items-center gap-1.5 text-[12px] font-bold text-cyan-accent hover:opacity-80 transition-opacity"
                >
                  Read Case Studies <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── DIVIDER ─── */}
      <div className="section-divider" />

      {/* ─── WHY ADSEC ─── */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-cyan-accent font-mono mb-3">
              Why Adsec Media
            </div>
            <h2 className="text-4xl font-bold tracking-tight font-display sm:text-5xl max-w-2xl mx-auto">
              A different kind of growth partner.
            </h2>
            <p className="mt-4 text-text-muted max-w-xl mx-auto leading-relaxed">
              We don't just advise — we operate alongside your team to drive measurable outcomes
              across media, monetisation, and security.
            </p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                icon: <Zap className="w-5 h-5 text-cyan-accent" />,
                title: "Execution-first model",
                desc: "We're practitioners who get things done — not consultants who hand over slide decks.",
              },
              {
                icon: <TrendingUp className="w-5 h-5 text-emerald-400" />,
                title: "Revenue-obsessed",
                desc: "Every recommendation we make is anchored to a measurable impact on your revenue or risk profile.",
              },
              {
                icon: <ShieldCheck className="w-5 h-5 text-blue-400" />,
                title: "Dual expertise",
                desc: "The only firm blending ad monetisation and cybersecurity — so your growth doesn't come at the cost of security.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                {...fadeInUp}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="professional-panel text-center"
              >
                <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center mx-auto mb-4 border border-white/5">
                  {item.icon}
                </div>
                <h3 className="font-bold text-lg font-display mb-2">{item.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── DIVIDER ─── */}
      <div className="section-divider" />

      {/* ─── SERVICES PREVIEW ─── */}
      <section className="py-24 bg-white/[0.01]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
            <motion.div {...fadeInUp}>
              <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-cyan-accent font-mono mb-3">
                Our Services
              </div>
              <h2 className="text-4xl font-bold tracking-tight font-display sm:text-5xl">
                High-impact solutions.
              </h2>
            </motion.div>
            <motion.div {...fadeInUp} transition={{ delay: 0.15 }}>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm text-cyan-accent font-bold hover:opacity-80 transition-opacity border border-cyan-accent/20 px-5 py-2.5 rounded-xl hover:bg-cyan-accent/5"
              >
                All Services <ArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <motion.div
                key={s.id}
                {...fadeInUp}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="service-card"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center border mb-5"
                  style={{
                    background: `${s.accentColor}18`,
                    borderColor: `${s.accentColor}25`,
                  }}
                >
                  <span className={accentStyle[s.color]}>{iconMap[s.icon]}</span>
                </div>
                <h3 className="text-lg font-bold font-display mb-1">{s.title}</h3>
                {s.subtitle && (
                  <p className="text-[10px] font-bold uppercase tracking-widest mb-3 font-mono"
                     style={{ color: s.accentColor }}>
                    {s.subtitle}
                  </p>
                )}
                <p className="text-sm leading-relaxed text-text-muted">{s.description}</p>

                <div className="mt-5 pt-4 border-t border-white/5 flex items-center gap-1.5 text-[12px] font-medium"
                     style={{ color: s.accentColor }}>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {s.idealFor}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── DIVIDER ─── */}
      <div className="section-divider" />

      {/* ─── CASE STUDIES PREVIEW ─── */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
            <motion.div {...fadeInUp}>
              <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-cyan-accent font-mono mb-3">
                Case Studies
              </div>
              <h2 className="text-4xl font-bold tracking-tight font-display sm:text-5xl">
                Proven impact.
              </h2>
            </motion.div>
            <motion.div {...fadeInUp} transition={{ delay: 0.15 }}>
              <Link
                to="/case-studies"
                className="inline-flex items-center gap-2 text-sm text-cyan-accent font-bold hover:opacity-80 transition-opacity border border-cyan-accent/20 px-5 py-2.5 rounded-xl hover:bg-cyan-accent/5"
              >
                All Case Studies <ArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {caseStudies.map((cs, i) => (
              <motion.div
                key={cs.id}
                {...fadeInUp}
                transition={{ delay: i * 0.1 }}
                className="case-card"
              >
                <div
                  className="case-card-accent"
                  style={{ background: `linear-gradient(90deg, ${cs.accentColor}, transparent)` }}
                />
                <div className={`tag-badge ${cs.tagClass} mb-5`}>{cs.tag}</div>
                <h3 className="text-xl font-bold font-display leading-tight mb-3">{cs.title}</h3>
                <p className="text-[13px] text-text-muted leading-relaxed mb-5">{cs.result}</p>
                <div
                  className="text-sm font-bold"
                  style={{ color: cs.accentColor }}
                >
                  {cs.impact}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA BAND ─── */}
      <section className="py-20 pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            {...fadeInUp}
            className="professional-panel relative overflow-hidden text-center py-16 px-8 bg-gradient-to-br from-cyan-accent/8 via-blue-500/5 to-transparent"
          >
            {/* Decorative orbs */}
            <div className="absolute -top-12 -left-12 w-48 h-48 rounded-full bg-cyan-accent/8 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -right-12 w-48 h-48 rounded-full bg-blue-500/8 blur-3xl pointer-events-none" />

            <div className="relative">
              <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-cyan-accent font-mono mb-4">
                Ready to grow?
              </div>
              <h2 className="text-4xl font-bold tracking-tight font-display sm:text-5xl mb-5">
                Let's build your next growth engine.
              </h2>
              <p className="text-text-muted max-w-xl mx-auto mb-8 leading-relaxed">
                Whether you need stronger monetisation, sharper programmatic execution, or airtight
                vulnerability management — Adsec Media is your partner in growth.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-cyan-accent text-bg-main font-bold text-sm rounded-xl hover:opacity-90 hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] transition-all"
              >
                Get in Touch <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
