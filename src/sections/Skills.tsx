"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";

const skillCategories = [
  {
    category: "Frontend",
    skills: ["React.js", "HTML", "CSS", "JavaScript"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs", "MERN Stack"],
  },
  {
    category: "Languages",
    skills: ["C", "Java", "Python", "JavaScript"],
  },
  {
    category: "Databases",
    skills: ["MongoDB", "MySQL", "Firebase", "Mongoose"],
  },
  {
    category: "AI / ML",
    skills: ["NLP", "LLM Integrations", "Computer Vision Fundamentals", "Prompt Design"],
  },
  {
    category: "Data Engineering",
    skills: ["ETL Concepts", "Data Processing", "Data Pipeline Fundamentals", "Data Validation"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 bg-base-900 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-glow-cyan/15 to-transparent blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Skill Set"
          title="Real-world technical strengths for modern web and AI exploration."
          subtitle="A focused skill map aligned with MERN development, NLP learning, and data engineering fundamentals."
        />

        <div className="grid gap-12 xl:grid-cols-[0.8fr_1.2fr] items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl shadow-[0_50px_120px_-70px_rgba(96,165,250,0.28)]"
          >
            <p className="text-sm uppercase tracking-[0.35em] text-glow-purple/80 mb-6 font-semibold">Skill Cloud</p>
            <div className="grid gap-4 text-white/70 text-sm leading-relaxed">
              <p>Skills are presented as a practical blend of frontend development, backend systems, and applied AI learning—grounded in real project exposure.</p>
              <p>Every category reflects a career trajectory focused on MERN development, NLP/LLM exploration, and data engineering concepts rather than exaggerated production claims.</p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {skillCategories.slice(0, 4).map((group) => (
                <div key={group.category} className="rounded-3xl border border-white/10 bg-base-900/70 p-5">
                  <p className="text-sm uppercase tracking-[0.25em] text-glow-cyan/80 mb-4 font-semibold">{group.category}</p>
                  <div className="space-y-3">
                    {group.skills.map((skill) => (
                      <div key={skill} className="rounded-2xl bg-white/5 px-4 py-3 text-sm text-white/80 border border-white/5 transition hover:border-glow-purple/35 hover:bg-white/10">
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(6,182,212,0.12),_transparent_40%)]" />
            <div className="absolute -left-16 top-20 h-80 w-80 rounded-full bg-glow-purple/10 blur-3xl" />
            <div className="absolute right-0 top-12 h-72 w-72 rounded-full bg-glow-cyan/10 blur-3xl" />

            <div className="relative z-10 grid gap-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {skillCategories.slice(4).flatMap((group) => group.skills.slice(0, 2)).map((skill) => (
                  <div key={skill} className="rounded-3xl border border-white/10 bg-base-900/70 p-6 shadow-[0_20px_60px_-40px_rgba(56,189,248,0.4)] transition hover:-translate-y-1 hover:border-glow-cyan/40">
                    <p className="text-sm uppercase tracking-[0.3em] text-white/50">{skill}</p>
                    <div className="mt-3 h-2 rounded-full bg-white/5">
                      <div className="h-2 w-full rounded-full bg-gradient-to-r from-glow-cyan to-glow-purple" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="relative h-[420px] rounded-[2rem] border border-white/10 bg-base-800/80 p-6 overflow-hidden shadow-[0_40px_80px_-60px_rgba(139,92,246,0.35)]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.05),_transparent_55%)]" />
                <div className="absolute left-8 top-8 h-16 w-16 rounded-full bg-glow-purple/30 blur-2xl" />
                <div className="absolute right-10 bottom-16 h-20 w-20 rounded-full bg-glow-cyan/30 blur-2xl" />
                <div className="absolute inset-0 flex items-center justify-center text-white/20 text-2xl font-semibold tracking-[0.25em]">
                  PRACTICAL STACK
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
