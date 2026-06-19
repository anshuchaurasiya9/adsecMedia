import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowUpRight, CheckCircle2, Clock, Building2, Filter, Sparkles } from "lucide-react";
import { caseStudies } from "../data";

const allTags = ["All", ...Array.from(new Set(caseStudies.map((c) => c.tag)))];

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, ease: "easeOut" },
};

export default function CaseStudiesPage() {
  const [activeTag, setActiveTag] = useState("All");

  const filtered = activeTag === "All"
    ? caseStudies
    : caseStudies.filter((c) => c.tag === activeTag);

  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative pt-14 pb-20 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-accent/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="professional-pill mx-auto w-fit">
              <Sparkles className="w-3 h-3" />
              Results We've Delivered
            </div>
            <h1 className="text-5xl font-bold tracking-tight font-display sm:text-6xl lg:text-[68px] leading-[1.08] mb-5">
              Work that speaks{" "}
              <span className="text-gradient-polish">for itself.</span>
            </h1>
            <p className="text-lg text-text-muted max-w-2xl mx-auto leading-relaxed">
              Real outcomes for real businesses — across monetisation, adtech infrastructure,
              and cybersecurity transformation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── FILTER TABS ─── */}
      <section className="pb-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-1.5 text-[11px] text-text-dim font-mono mr-2">
              <Filter className="w-3.5 h-3.5" /> Filter
            </div>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`px-4 py-1.5 rounded-full text-[12px] font-bold border transition-all ${
                  activeTag === tag
                    ? "bg-cyan-accent/15 border-cyan-accent/30 text-cyan-accent"
                    : "bg-white/3 border-white/8 text-text-dim hover:border-white/15 hover:text-text-muted"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CASE STUDY CARDS ─── */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-1">
            {filtered.map((cs, i) => (
              <motion.article
                key={cs.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="case-card"
                style={{
                  background: `linear-gradient(135deg, ${cs.accentColor}06, transparent)`,
                }}
              >
                {/* top accent bar */}
                <div
                  className="case-card-accent"
                  style={{ background: `linear-gradient(90deg, ${cs.accentColor}, ${cs.accentColor}00)` }}
                />

                <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
                  {/* Left */}
                  <div>
                    <div className="flex items-center gap-3 mb-5 flex-wrap">
                      <span className={`tag-badge ${cs.tagClass}`}>{cs.tag}</span>
                      <span className="flex items-center gap-1 text-[11px] text-text-dim">
                        <Building2 className="w-3.5 h-3.5" /> {cs.sector}
                      </span>
                      <span className="flex items-center gap-1 text-[11px] text-text-dim">
                        <Clock className="w-3.5 h-3.5" /> {cs.duration}
                      </span>
                    </div>

                    <h2 className="text-2xl font-bold font-display mb-1.5">{cs.title}</h2>
                    <p
                      className="text-[11px] font-bold uppercase tracking-widest font-mono mb-4"
                      style={{ color: cs.accentColor }}
                    >
                      {cs.subtitle}
                    </p>

                    <div className="mb-5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-text-dim mb-2">Challenge</p>
                      <p className="text-sm text-text-muted leading-relaxed">{cs.challenge}</p>
                    </div>

                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-text-dim mb-2">Solution</p>
                      <p className="text-sm text-text-muted leading-relaxed">{cs.solution}</p>
                    </div>
                  </div>

                  {/* Right */}
                  <div className="flex flex-col gap-5">
                    {/* Impact highlight */}
                    <div
                      className="rounded-2xl p-5 border"
                      style={{
                        background: `${cs.accentColor}10`,
                        borderColor: `${cs.accentColor}25`,
                      }}
                    >
                      <p className="text-[10px] font-bold uppercase tracking-widest font-mono text-text-dim mb-2">
                        Key Impact
                      </p>
                      <p
                        className="text-xl font-bold font-display"
                        style={{ color: cs.accentColor }}
                      >
                        {cs.impact}
                      </p>
                    </div>

                    {/* Outcomes */}
                    <div className="professional-panel flex-1">
                      <p className="text-[10px] font-bold uppercase tracking-widest font-mono text-text-dim mb-4">
                        Outcomes
                      </p>
                      <ul className="space-y-2.5">
                        {cs.outcomes.map((o) => (
                          <li key={o} className="flex items-start gap-2.5 text-sm text-text-muted">
                            <CheckCircle2
                              className="w-4 h-4 flex-shrink-0 mt-0.5"
                              style={{ color: cs.accentColor }}
                            />
                            {o}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── DIVIDER ─── */}
      <div className="section-divider" />

      {/* ─── BOTTOM STATS ─── */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            {...fadeInUp}
            className="professional-panel bg-gradient-to-br from-white/[0.03] to-transparent py-12 px-10"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { value: "40%+", label: "Avg revenue uplift", color: "#22d3ee" },
                { value: "0%", label: "Client churn rate", color: "#10b981" },
                { value: "3+", label: "Industries served", color: "#60a5fa" },
                { value: "60d", label: "Avg time-to-impact", color: "#a78bfa" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div
                    className="text-3xl font-bold font-display mb-1"
                    style={{ color: stat.color }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-sm text-text-dim">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="pb-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-8 text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-3xl font-bold font-display sm:text-4xl mb-4">
              Want results like these?
            </h2>
            <p className="text-text-muted mb-8">
              Let's explore how Adsec Media can drive measurable impact for your business.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-cyan-accent text-bg-main font-bold text-sm rounded-xl hover:opacity-90 hover:shadow-[0_0_30px_rgba(34,211,238,0.35)] transition-all"
            >
              Start a Conversation <ArrowUpRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
