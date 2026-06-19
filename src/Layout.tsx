import React, { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Zap, Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Services", path: "/services" },
  { label: "Case Studies", path: "/case-studies" },
  { label: "Contact", path: "/contact" },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-bg-main text-text-main">
      {/* Global ambient lights */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[35%] h-[35%] rounded-full bg-cyan-accent/4 blur-[120px]" />
        <div className="absolute bottom-[15%] right-[5%] w-[30%] h-[30%] rounded-full bg-blue-accent/4 blur-[120px]" />
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[20%] h-[20%] rounded-full bg-indigo-accent/3 blur-[100px]" />
      </div>

      {/* Sticky header */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`sticky top-0 z-50 h-18 transition-all duration-300 ${
          scrolled
            ? "border-b border-border-subtle bg-bg-main/90 backdrop-blur-2xl shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
            : "bg-bg-main/60 backdrop-blur-md"
        }`}
        style={{ height: "72px" }}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6 lg:px-8">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ scale: 1.08, rotate: 5 }}
              className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-accent to-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.3)]"
            >
              <Zap className="w-5 h-5 text-bg-main fill-current" />
            </motion.div>
            <div className="leading-tight">
              <div className="text-xl font-bold tracking-tight font-display group-hover:text-white transition-colors">
                Adsec Media
              </div>
              <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-accent/70 font-mono">
                adsec.media
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden gap-1 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `nav-link-polish px-4 py-2 rounded-lg transition-colors ${
                    isActive ? "active text-white bg-white/5" : "hover:bg-white/[0.03]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <Link to="/contact" className="btn-cta-polish hidden md:inline-flex items-center gap-1.5">
              Book a Call
            </Link>
            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="md:hidden p-2 rounded-lg hover:bg-white/5 transition-colors"
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {mobileOpen ? (
                  <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <X className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Menu className="w-5 h-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden border-t border-border-subtle bg-bg-main/95 backdrop-blur-xl overflow-hidden"
            >
              <nav className="px-4 py-4 space-y-1">
                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/"}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-cyan-accent/10 text-cyan-accent"
                          : "text-text-muted hover:bg-white/5 hover:text-white"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <div className="pt-2">
                  <Link to="/contact" className="btn-cta-polish w-full text-center block">
                    Book a Call
                  </Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Page content */}
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          {children}
        </motion.main>
      </AnimatePresence>

      {/* Footer */}
      <footer className="border-t border-border-subtle">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-accent to-blue-600 flex items-center justify-center">
              <Zap className="w-4 h-4 text-bg-main fill-current" />
            </div>
            <span className="text-sm font-bold font-display">Adsec Media</span>
          </div>
          <div className="flex gap-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="text-[12px] text-text-dim hover:text-text-muted transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="text-[12px] text-text-dim text-center">
            © {new Date().getFullYear()} Adsec Media ·{" "}
            <span className="text-cyan-accent/70 font-mono">adsec.media</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
