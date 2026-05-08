"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";

export default function Resume() {
  return (
    <section id="resume" className="relative py-28 bg-base-900 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-glow-blue/15 to-transparent blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Career Snapshot"
          title="A realistic resume preview built for clear and confident review."
          subtitle="Download a polished PDF or inspect the glassmorphism preview that highlights skills, learning, and project experience."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl shadow-[0_60px_120px_-90px_rgba(59,130,246,0.35)]"
        >
          <div className="grid gap-10 lg:grid-cols-[0.85fr_0.45fr] items-start">
            <div className="space-y-6">
              <div className="rounded-[2rem] border border-white/10 bg-base-900/80 p-10 shadow-[0_40px_80px_-50px_rgba(96,165,250,0.25)]">
                <p className="text-sm uppercase tracking-[0.35em] text-glow-cyan/80 mb-4 font-semibold">Resume Preview</p>
                <div className="space-y-4">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <h3 className="text-xl font-bold text-white">Project Experience</h3>
                    <p className="mt-3 text-white/60 leading-relaxed">Project-based work in full stack development, AI integrations, and backend data workflows supported by academic collaboration and self-driven learning.</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <h3 className="text-xl font-bold text-white">Education & Certifications</h3>
                    <p className="mt-3 text-white/60 leading-relaxed">Ongoing coursework and workshops in web development, NLP, LLM integrations, and data engineering fundamentals.</p>
                  </div>
                </div>
              </div>

              <a
                href="/documents/resume/tanushree-resume.pdf"
                download
                className="inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-glow-cyan to-glow-purple px-8 py-4 text-sm font-semibold text-base-900 shadow-[0_25px_80px_rgba(6,182,212,0.25)] transition hover:-translate-y-0.5"
              >
                Download Resume
              </a>
            </div>

            <div className="relative rounded-[2rem] border border-white/10 bg-base-800/90 p-8 text-white shadow-[0_40px_80px_-60px_rgba(59,130,246,0.3)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(96,165,250,0.12),_transparent_35%)]" />
              <div className="relative z-10">
                <div className="mb-8 rounded-3xl border border-white/10 bg-white/5 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.35em] text-glow-cyan/70">Tanushree S</p>
                      <h3 className="text-2xl font-bold mt-2">Full Stack Developer</h3>
                    </div>
                    <div className="h-12 w-12 rounded-3xl bg-glow-cyan/10 grid place-items-center text-glow-cyan">TS</div>
                  </div>
                </div>
                <div className="space-y-4">
                  {[
                    "Full Stack Development",
                    "MERN Stack & Backend APIs",
                    "NLP & LLM Integrations",
                    "Data Processing Fundamentals",
                  ].map((item) => (
                    <div key={item} className="rounded-3xl bg-white/5 p-4 border border-white/10">
                      <p className="text-sm text-white/60">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
