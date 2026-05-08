"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";

const certificates = [
  { id: "cert-1", title: "Hackathon Participation", subtitle: "Project-based learning certificate", image: "/documents/certificates/certificate-1.jpg" },
  { id: "cert-2", title: "AI/ML Workshop", subtitle: "Hands-on workshop credential", image: "/documents/certificates/certificate-2.jpg" },
  { id: "cert-3", title: "Full Stack Development", subtitle: "Course completion certificate", image: "/documents/certificates/certificate-3.jpg" },
  { id: "cert-4", title: "Data Engineering Fundamentals", subtitle: "Foundational training certificate", image: "/documents/certificates/certificate-4.jpg" },
];

export default function Certificates() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="certificates" className="relative py-28 bg-base-900 overflow-hidden">
      <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-glow-pink/15 to-transparent blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Certificate Vault"
          title="A gallery of evidence for focused learning and development."
          subtitle="Scroll through certificates from workshops, hackathons, and full stack development coursework."
        />

        <div className="relative overflow-hidden">
          <div className="space-y-8">
            <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 scroll-smooth">
              {certificates.map((certificate) => (
                <motion.button
                  key={certificate.id}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 160, damping: 14 }}
                  onClick={() => setActive(certificate.id)}
                  className="snap-center min-w-[280px] rounded-[2rem] border border-white/10 bg-white/5 p-6 text-left shadow-[0_40px_80px_-60px_rgba(236,72,153,0.25)] transition hover:border-glow-pink/40"
                >
                  <div className="h-48 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden mb-6 relative">
                    <div className="absolute inset-0 bg-gradient-to-tr from-glow-pink/20 via-transparent to-transparent" />
                    <span className="text-white/25 uppercase tracking-[0.35em]">Certificate</span>
                  </div>
                  <p className="text-sm uppercase tracking-[0.35em] text-glow-purple/80 mb-2">{certificate.subtitle}</p>
                  <h3 className="text-2xl font-bold text-white">{certificate.title}</h3>
                </motion.button>
              ))}
            </div>
          </div>

          <AnimatePresence>
            {active && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6"
              >
                <motion.div
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 40, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full max-w-4xl rounded-[2rem] border border-white/10 bg-base-900/95 p-8 backdrop-blur-3xl shadow-[0_60px_180px_-80px_rgba(139,92,246,0.45)]"
                >
                  <button
                    onClick={() => setActive(null)}
                    className="absolute right-6 top-6 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:bg-white/10"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <div className="rounded-[1.8rem] border border-white/10 bg-white/5 overflow-hidden h-[420px]">
                    <div className="flex h-full items-center justify-center text-white/30 text-2xl font-semibold">
                      Certificate preview placeholder
                    </div>
                  </div>
                  <div className="mt-6 text-white/70">
                    <p className="text-sm uppercase tracking-[0.35em] text-glow-cyan/70 mb-2">Certificate detail</p>
                    <p className="text-lg font-semibold text-white">
                      {certificates.find((item) => item.id === active)?.title}
                    </p>
                    <p className="mt-4 leading-relaxed text-white/60">
                      This placeholder represents the certificate preview system. Replace with actual image assets and metadata when the real credentials are ready.
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
