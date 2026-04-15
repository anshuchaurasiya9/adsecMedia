import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  BarChart3, 
  ShieldCheck, 
  Gamepad2, 
  MonitorPlay, 
  Globe, 
  ArrowUpRight, 
  CheckCircle2, 
  Mail, 
  Building2,
  ChevronRight,
  Zap,
  Lock,
  TrendingUp
} from "lucide-react";

const services = [
  {
    title: "Programmatic Advertising",
    description:
      "Advanced programmatic strategy, demand integrations, yield optimization, and campaign execution designed to maximize media performance and scalable revenue growth.",
    icon: <BarChart3 className="w-6 h-6 text-cyan-400" />,
    color: "from-cyan-500/20 to-blue-500/20",
  },
  {
    title: "Web & App Monetisation",
    description:
      "End-to-end monetisation support including GAM setup, header bidding, Prebid strategy, demand optimization, and ad revenue operations.",
    icon: <TrendingUp className="w-6 h-6 text-emerald-400" />,
    color: "from-emerald-500/20 to-cyan-500/20",
  },
  {
    title: "Cybersecurity",
    subtitle: "Vulnerability Management",
    description:
      "Operational vulnerability management support covering scanning, prioritisation, remediation coordination, reporting, and exposure reduction.",
    icon: <ShieldCheck className="w-6 h-6 text-red-400" />,
    color: "from-red-500/20 to-orange-500/20",
  },
  {
    title: "Traditional Advertising",
    description:
      "Strategic advertising solutions across established media channels to increase visibility, recall, and market reach for brands.",
    icon: <MonitorPlay className="w-6 h-6 text-purple-400" />,
    color: "from-purple-500/20 to-pink-500/20",
  },
  {
    title: "DOOH & OOH",
    description:
      "Integrated out-of-home and digital out-of-home campaign planning that extends brand presence beyond digital platforms.",
    icon: <Globe className="w-6 h-6 text-blue-400" />,
    color: "from-blue-500/20 to-indigo-500/20",
  },
  {
    title: "Game Development",
    description:
      "Interactive game development built for engagement, retention, monetisation opportunities, and digital product expansion.",
    icon: <Gamepad2 className="w-6 h-6 text-yellow-400" />,
    color: "from-yellow-500/20 to-orange-500/20",
  },
];

const stats = [
  { value: "40%+", label: "Revenue Growth Delivered" },
  { value: "0%", label: "Client Churn" },
  { value: "Global", label: "Market Perspective" },
  { value: "360°", label: "Media + Security Expertise" },
];

const caseStudies = [
  {
    title: "Publisher Revenue Optimisation",
    result: "Improved revenue performance through monetisation strategy, ad setup refinement, and performance-led execution.",
    tag: "Monetisation"
  },
  {
    title: "Ad Operations & Demand Strategy",
    result: "Supported better fill, improved ad efficiency, and stronger demand alignment across digital inventory.",
    tag: "AdTech"
  },
  {
    title: "Security Exposure Reduction",
    result: "Helped strengthen security posture through vulnerability assessment workflows, prioritisation, and remediation coordination.",
    tag: "Cybersecurity"
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1
    }
  },
  viewport: { once: true }
};
export default function App() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    service: "Select Service",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ success: boolean; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState)
      });

      const data = await response.json();
      if (data.success) {
        setSubmitStatus({ success: true, message: "Thank you! Your enquiry has been sent." });
        setFormState({ name: "", email: "", company: "", service: "Select Service", message: "" });
      } else {
        setSubmitStatus({ success: false, message: data.message || "Something went wrong. Please try again." });
      }
    } catch (error) {
      setSubmitStatus({ success: false, message: "Failed to connect to the server." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-main text-text-main selection:bg-cyan-accent selection:text-bg-main font-sans">
      {/* Background Gradients */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-5%] left-[-5%] w-[30%] h-[30%] rounded-full bg-cyan-accent/5 blur-[100px]" />
        <div className="absolute bottom-[10%] right-[5%] w-[25%] h-[25%] rounded-full bg-blue-500/5 blur-[100px]" />
      </div>

      <header className="sticky top-0 z-50 h-20 border-b border-border-subtle bg-bg-main/80 backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-accent to-blue-600 flex items-center justify-center">
              <Zap className="w-5 h-5 text-bg-main fill-current" />
            </div>
            <div className="leading-tight">
              <div className="text-xl font-bold tracking-tight font-display">Adsec Media</div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-cyan-accent font-mono">adsec.media</div>
            </div>
          </motion.div>

          <nav className="hidden gap-8 md:flex">
            {["Services", "Case Studies", "Contact"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(" ", "-")}`} 
                className="nav-link-polish"
              >
                {item}
              </a>
            ))}
          </nav>

          <motion.a
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            href="#contact"
            className="btn-cta-polish"
          >
            Book a Call
          </motion.a>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative pt-16 pb-24 overflow-hidden">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-[1fr_380px]">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <div className="professional-pill">
                  Media • Monetisation • Cybersecurity
                </div>

                <h1 className="text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl font-display mb-6">
                  Build visibility. <br />
                  <span className="text-gradient-polish">Increase revenue.</span> <br />
                  <span className="text-white/90">Strengthen security.</span>
                </h1>

                <p className="mt-8 max-w-2xl text-lg leading-relaxed text-text-muted mb-10">
                  We help digital businesses scale through advanced programmatic strategy, app monetisation, and enterprise-grade vulnerability management.
                </p>

                <div className="stats-grid grid grid-cols-2 gap-4">
                  {stats.map((item, idx) => (
                    <motion.div 
                      key={item.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + idx * 0.1 }}
                      className="professional-stat-card"
                    >
                      <div className="text-2xl font-bold text-cyan-accent font-display">{item.value}</div>
                      <div className="mt-1 text-[12px] text-text-dim font-medium">{item.label}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="sidebar flex flex-col gap-4"
              >
                <div className="professional-panel">
                  <div className="text-[10px] font-bold uppercase tracking-[0.15em] text-cyan-accent mb-4">Core Services</div>
                  <div className="space-y-2.5">
                    {services.slice(0, 5).map((service, i) => (
                      <div key={i} className="flex items-center gap-3 p-2.5 bg-black/20 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                        <div className="text-lg">{service.icon}</div>
                        <span className="text-[13px] font-medium text-text-main/90">{service.title}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="professional-panel bg-gradient-to-br from-cyan-accent/5 to-transparent border-cyan-accent/10">
                  <div className="text-[10px] font-bold uppercase tracking-[0.15em] text-cyan-accent mb-3">Latest Case Study</div>
                  <div className="text-lg font-bold font-display mb-2">Revenue Optimization</div>
                  <p className="text-[11px] leading-relaxed text-text-muted">
                    Improved revenue performance by 22% through refined ad stack setup and demand alignment for global publishing partner.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-24 bg-white/[0.01]" id="services">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <motion.div 
              {...fadeInUp}
              className="max-w-3xl mb-16"
            >
              <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-cyan-accent font-mono mb-4">Our Services</div>
              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-display">
                High-impact solutions for modern businesses.
              </h2>
            </motion.div>

            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {services.map((service) => (
                <motion.div
                  key={service.title}
                  variants={fadeInUp}
                  className="professional-panel group hover:border-cyan-accent/30 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 group-hover:scale-105 transition-transform">
                    {service.icon}
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-white font-display">{service.title}</h3>
                  {service.subtitle && (
                    <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-cyan-accent font-mono">{service.subtitle}</p>
                  )}
                  <p className="mt-4 text-sm leading-relaxed text-text-muted group-hover:text-text-main/80 transition-colors">{service.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Case Studies Section */}
        <section className="py-24" id="case-studies">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <motion.div {...fadeInUp} className="max-w-2xl mb-16">
              <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-cyan-accent font-mono mb-4">Case Studies</div>
              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-display">
                Proven impact.
              </h2>
            </motion.div>

            <div className="grid gap-6 lg:grid-cols-3">
              {caseStudies.map((item, i) => (
                <motion.div 
                  key={item.title}
                  {...fadeInUp}
                  transition={{ delay: i * 0.1 }}
                  className="professional-panel group hover:border-cyan-accent/20 transition-all bg-gradient-to-b from-white/[0.04] to-transparent"
                >
                  <div className="mb-4 inline-block rounded-full bg-cyan-accent/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-cyan-accent border border-cyan-accent/10">
                    {item.tag}
                  </div>
                  <h3 className="text-xl font-bold leading-tight mb-4 font-display">{item.title}</h3>
                  <p className="text-[13px] leading-relaxed text-text-muted">{item.result}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-24 pb-32" id="contact">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-[1fr_420px]">
              <motion.div 
                {...fadeInUp}
                className="professional-panel bg-gradient-to-br from-cyan-accent/5 via-blue-500/5 to-transparent p-10 lg:p-12"
              >
                <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-cyan-accent font-mono mb-6">Get In Touch</div>
                <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-display mb-6">
                  Let’s build your next growth engine.
                </h2>
                <p className="text-lg leading-relaxed text-text-muted mb-10">
                  Whether you need stronger monetisation, better campaign execution, or operational vulnerability management, Adsec Media is built to support serious business growth.
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="professional-stat-card">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-text-dim mb-2">Company</div>
                    <div className="text-lg font-bold font-display">Adsec Media</div>
                  </div>
                  <div className="professional-stat-card">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-text-dim mb-2">Domain</div>
                    <div className="text-lg font-bold text-cyan-accent font-mono">adsec.media</div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                {...fadeInUp}
                transition={{ delay: 0.2 }}
                className="professional-panel"
              >
                <h3 className="text-2xl font-bold font-display mb-2">Send an Enquiry</h3>
                <p className="text-text-dim text-sm mb-8">Start a conversation about your project requirements.</p>

                <form className="space-y-4" onSubmit={handleSubmit}>
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full rounded-xl border border-white/5 bg-black/20 px-5 py-3.5 text-sm outline-none focus:border-cyan-accent/30 transition-all placeholder:text-white/20"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Work Email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full rounded-xl border border-white/5 bg-black/20 px-5 py-3.5 text-sm outline-none focus:border-cyan-accent/30 transition-all placeholder:text-white/20"
                  />
                  <select 
                    required
                    value={formState.service}
                    onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                    className="w-full rounded-xl border border-white/5 bg-black/20 px-5 py-3.5 text-sm outline-none focus:border-cyan-accent/30 transition-all text-text-muted appearance-none"
                  >
                    <option disabled>Select Service</option>
                    <option>Programmatic Advertising</option>
                    <option>Web & App Monetisation</option>
                    <option>Cybersecurity</option>
                    <option>Traditional Advertising</option>
                    <option>DOOH & OOH</option>
                    <option>Game Development</option>
                  </select>
                  <textarea
                    rows={4}
                    required
                    placeholder="Message"
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full rounded-xl border border-white/5 bg-black/20 px-5 py-3.5 text-sm outline-none focus:border-cyan-accent/30 transition-all placeholder:text-white/20 resize-none"
                  />
                  
                  {submitStatus && (
                    <div className={`text-sm p-4 rounded-xl ${submitStatus.success ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                      <div className="font-bold mb-1">{submitStatus.success ? "Success" : "Error"}</div>
                      <div className="opacity-90 leading-relaxed">{submitStatus.message}</div>
                      {!submitStatus.success && submitStatus.message.includes("Auth Error") && (
                        <div className="mt-3 pt-3 border-t border-red-500/20 text-[11px] space-y-1">
                          <p>• Ensure you use a 16-character <strong>App Password</strong>.</p>
                          <p>• Regular Gmail passwords will not work.</p>
                          <p>• Check your <strong>Secrets</strong> panel in AI Studio.</p>
                        </div>
                      )}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-xl bg-cyan-accent px-6 py-4 text-sm font-bold text-bg-main transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Sending..." : "Submit Enquiry"}
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <footer className="h-[60px] border-t border-border-subtle flex items-center">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 w-full text-[12px] text-text-dim">
          © {new Date().getFullYear()} Adsec Media. Integrated execution model for growth and resilience.
        </div>
      </footer>
    </div>
  );
}
