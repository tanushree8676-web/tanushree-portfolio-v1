"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const sections = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "resume", label: "Resume" },
  { id: "achievements", label: "Achievements" },
  { id: "experience", label: "Experience" },
  { id: "hackathons", label: "Hackathons" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      const offsets = sections.map((section) => {
        const el = document.getElementById(section.id);
        return {
          id: section.id,
          offset: el ? Math.abs(el.getBoundingClientRect().top) : Infinity,
        };
      });
      const closest = offsets.sort((a, b) => a.offset - b.offset)[0];
      if (closest?.id) {
        setActiveSection(closest.id);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (id: string) => {
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <motion.header
      initial={{ y: -120, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 pointer-events-auto"
    >
      <div className="backdrop-blur-2xl border-b border-white/10 bg-base-900/70 shadow-[0_25px_80px_rgba(0,0,0,0.25)]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <nav className="hidden lg:flex items-center gap-6">
            {sections.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => handleNav(section.id)}
                className={`text-sm font-medium transition ${
                  activeSection === section.id ? "text-glow-cyan" : "text-white/60 hover:text-white"
                }`}
              >
                {section.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => handleNav("contact")}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/90 transition hover:border-glow-cyan/40 hover:text-glow-cyan"
            >
              Say Hello <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:bg-white/10 lg:hidden"
            aria-label="Menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden border-t border-white/10 bg-base-900/95 backdrop-blur-2xl"
          >
            <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-4">
              {sections.map((section) => (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => handleNav(section.id)}
                  className="w-full text-left rounded-2xl px-4 py-3 text-sm font-medium text-white/80 transition hover:bg-white/5 hover:text-white"
                >
                  {section.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
