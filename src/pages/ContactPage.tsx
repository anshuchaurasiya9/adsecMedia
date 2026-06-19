import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Send, AlertCircle, CheckCircle, Mail, Globe, Clock, Sparkles, MessageSquare, Building2, User
} from "lucide-react";
import { sendViaEmailJS, EJS_PUBLIC_KEY } from "../data";

const serviceOptions = [
  "Programmatic Advertising",
  "Web & App Monetisation",
  "Cybersecurity",
  "Traditional Advertising",
  "DOOH & OOH",
  "Game Development",
  "General Enquiry",
];

const faqs = [
  {
    q: "What types of businesses do you work with?",
    a: "We work primarily with digital publishers, adtech platforms, app developers, and technology companies — from growth-stage startups to established enterprises.",
  },
  {
    q: "How quickly can you start delivering results?",
    a: "Most clients see measurable impact within 30–60 days of engagement start, depending on the service scope and existing setup.",
  },
  {
    q: "Do you work on retainer or project basis?",
    a: "We offer both models. Project-based engagements work well for audits and migrations; retainer models suit ongoing operations and optimisation.",
  },
  {
    q: "Do you handle both media and security simultaneously?",
    a: "Yes — our integrated model means a single partner manages both your revenue growth and security posture, eliminating coordination overhead.",
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, ease: "easeOut" },
};

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "", email: "", company: "", service: "Select Service", message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const resetForm = () => {
    setSubmitStatus("idle");
    setErrorMsg("");
    setFormState({ name: "", email: "", company: "", service: "Select Service", message: "" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");
    try {
      await sendViaEmailJS({
        from_name: formState.name,
        from_email: formState.email,
        company: formState.company || "Not provided",
        service: formState.service,
        message: formState.message,
      });
      setSubmitStatus("success");
    } catch {
      setSubmitStatus("error");
      setErrorMsg(
        EJS_PUBLIC_KEY === "YOUR_PUBLIC_KEY"
          ? "EmailJS not configured yet."
          : "Failed to send. Please try again or email us at anandabhijeet2001@gmail.com"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative pt-14 pb-16 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[250px] bg-cyan-accent/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="professional-pill mx-auto w-fit">
              <Sparkles className="w-3 h-3" />
              Get In Touch
            </div>
            <h1 className="text-5xl font-bold tracking-tight font-display sm:text-6xl lg:text-[68px] leading-[1.08] mb-5">
              Let's build your{" "}
              <span className="text-gradient-polish">growth engine.</span>
            </h1>
            <p className="text-lg text-text-muted max-w-xl mx-auto leading-relaxed">
              Tell us about your goals. We'll respond within 24 hours with a clear path forward.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── MAIN CONTENT ─── */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_420px]">

            {/* ── Left: Info + FAQ ── */}
            <div className="space-y-6">
              {/* Info cards */}
              <motion.div
                {...fadeInUp}
                className="professional-panel bg-gradient-to-br from-cyan-accent/6 via-blue-500/4 to-transparent"
              >
                <h2 className="text-2xl font-bold font-display mb-2">
                  Why work with Adsec Media?
                </h2>
                <p className="text-text-muted text-sm leading-relaxed mb-6">
                  Whether you need stronger monetisation, better campaign execution, or operational
                  vulnerability management — Adsec Media is built for serious business growth.
                </p>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: <Clock className="w-4 h-4" />, label: "Response Time", val: "< 24 hrs" },
                    { icon: <Globe className="w-4 h-4" />, label: "Domain", val: "adsec.media" },
                    { icon: <Building2 className="w-4 h-4" />, label: "Company", val: "Adsec Media" },
                    { icon: <Mail className="w-4 h-4" />, label: "Email", val: "via website" },
                  ].map((item) => (
                    <div key={item.label} className="professional-stat-card">
                      <div className="flex items-center gap-1.5 text-[10px] text-text-dim uppercase tracking-widest mb-2">
                        <span className="text-cyan-accent/60">{item.icon}</span>
                        {item.label}
                      </div>
                      <div className="text-sm font-bold text-text-main font-mono">{item.val}</div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* What to expect */}
              <motion.div {...fadeInUp} transition={{ delay: 0.1 }} className="professional-panel">
                <h3 className="text-lg font-bold font-display mb-4 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-cyan-accent" />
                  What happens next?
                </h3>
                <ol className="space-y-4">
                  {[
                    { n: "1", t: "We review your enquiry", d: "Within 24 hours of receiving your message, our team will review your requirements." },
                    { n: "2", t: "Discovery call", d: "We'll schedule a 30-minute call to understand your goals, existing setup, and timeline." },
                    { n: "3", t: "Proposal & next steps", d: "You receive a tailored proposal outlining scope, approach, and expected outcomes." },
                  ].map((step) => (
                    <li key={step.n} className="flex gap-4">
                      <div className="w-7 h-7 rounded-full bg-cyan-accent/10 border border-cyan-accent/20 text-cyan-accent text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                        {step.n}
                      </div>
                      <div>
                        <p className="font-semibold text-sm mb-0.5">{step.t}</p>
                        <p className="text-[13px] text-text-muted leading-relaxed">{step.d}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </motion.div>

              {/* FAQ */}
              <motion.div {...fadeInUp} transition={{ delay: 0.15 }} className="professional-panel">
                <h3 className="text-lg font-bold font-display mb-5">FAQs</h3>
                <div className="space-y-2">
                  {faqs.map((faq, i) => (
                    <div key={i} className="border border-white/5 rounded-xl overflow-hidden">
                      <button
                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                        className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
                      >
                        <span className="text-sm font-medium text-text-main">{faq.q}</span>
                        <motion.div
                          animate={{ rotate: openFaq === i ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="flex-shrink-0"
                        >
                          <svg className="w-4 h-4 text-text-dim" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                          </svg>
                        </motion.div>
                      </button>
                      <AnimatePresence initial={false}>
                        {openFaq === i && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 pb-4 text-sm text-text-muted leading-relaxed border-t border-white/5 pt-3">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* ── Right: Form ── */}
            <motion.div
              {...fadeInUp}
              transition={{ delay: 0.12 }}
              className="professional-panel relative overflow-hidden self-start sticky top-24"
            >
              {/* top accent */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-accent via-blue-400 to-cyan-accent" />

              <AnimatePresence mode="wait">
                {submitStatus === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ scale: 0.88, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.88, opacity: 0 }}
                    className="py-12 text-center"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.15, 1] }}
                      transition={{ duration: 0.5 }}
                      className="w-20 h-20 rounded-full bg-emerald-500/10 ring-2 ring-emerald-500/25 flex items-center justify-center mx-auto mb-5"
                    >
                      <CheckCircle className="w-10 h-10 text-emerald-400" />
                    </motion.div>
                    <h3 className="text-xl font-bold font-display mb-2 text-white">
                      Enquiry Sent! 🎉
                    </h3>
                    <p className="text-text-dim text-sm max-w-xs mx-auto">
                      We'll reply to{" "}
                      <span className="text-cyan-accent font-semibold">
                        {formState.email || "your email"}
                      </span>{" "}
                      within 24 hours.
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={resetForm}
                      className="mt-7 px-7 py-3 rounded-xl bg-cyan-accent text-bg-main text-sm font-bold hover:opacity-90 transition-opacity"
                    >
                      Send Another
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <h2 className="text-2xl font-bold font-display mb-1">Send an Enquiry</h2>
                    <p className="text-text-dim text-sm mb-7">
                      Start a conversation about your project.
                    </p>

                    <form className="space-y-4" onSubmit={handleSubmit} noValidate>
                      {/* Name */}
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 pointer-events-none" />
                        <motion.input
                          whileFocus={{ scale: 1.008 }}
                          type="text"
                          required
                          placeholder="Your Name"
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          className="form-input pl-11"
                        />
                      </div>

                      {/* Email */}
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 pointer-events-none" />
                        <motion.input
                          whileFocus={{ scale: 1.008 }}
                          type="email"
                          required
                          placeholder="Work Email"
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          className="form-input pl-11"
                        />
                      </div>

                      {/* Company */}
                      <div className="relative">
                        <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 pointer-events-none" />
                        <input
                          type="text"
                          placeholder="Company (optional)"
                          value={formState.company}
                          onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                          className="form-input pl-11"
                        />
                      </div>

                      {/* Service select */}
                      <select
                        required
                        value={formState.service}
                        onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                        className="form-input appearance-none cursor-pointer"
                        style={{ color: formState.service === "Select Service" ? "rgba(255,255,255,0.2)" : "inherit" }}
                      >
                        <option disabled value="Select Service">Select Service</option>
                        {serviceOptions.map((s) => (
                          <option key={s} value={s} style={{ color: "#f8fafc", background: "#0a1628" }}>
                            {s}
                          </option>
                        ))}
                      </select>

                      {/* Message */}
                      <textarea
                        rows={4}
                        required
                        placeholder="Tell us about your project…"
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        className="form-input resize-none"
                      />

                      {/* Error */}
                      <AnimatePresence>
                        {submitStatus === "error" && (
                          <motion.div
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
                          >
                            <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                            <span>{errorMsg}</span>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Submit */}
                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        whileHover={{ scale: isSubmitting ? 1 : 1.02, boxShadow: isSubmitting ? "none" : "0 0 28px rgba(34,211,238,0.3)" }}
                        whileTap={{ scale: 0.97 }}
                        className="w-full rounded-xl bg-cyan-accent px-6 py-4 text-sm font-bold text-bg-main transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        {isSubmitting ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }}
                              className="w-4 h-4 border-2 border-bg-main/30 border-t-bg-main rounded-full"
                            />
                            <span>Sending…</span>
                          </>
                        ) : (
                          <><Send className="w-4 h-4" /><span>Submit Enquiry</span></>
                        )}
                      </motion.button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
