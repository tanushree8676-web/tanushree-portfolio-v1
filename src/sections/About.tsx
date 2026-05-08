"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "@/components/AnimatedCounter";
import SectionHeading from "@/components/SectionHeading";

const timeline = [
  {
    year: "2022",
    title: "Programming Foundations",
    description: "Started learning programming fundamentals and modern web technologies with a focus on JavaScript and frontend development.",
  },
  {
    year: "2023",
    title: "MERN Stack Builder",
    description: "Built full stack web applications using React, Node.js, Express, and MongoDB while exploring user-centered product workflows.",
  },
  {
    year: "2024",
    title: "AI & Data Engineering Explorer",
    description: "Contributed to AI-integrated academic projects, NLP experiments, and backend data workflows with practical application focus.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 bg-base-900 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-glow-purple/20 to-transparent blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="About Tanushree"
          title="Emerging Full Stack Developer with AI and data engineering momentum."
          subtitle="Passionate Full Stack Developer exploring AI-driven systems, data engineering concepts, and modern web technologies across healthcare, accessibility, and cybersecurity domains."
        />

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="glass-card p-10 border border-white/10 shadow-[0_40px_120px_-60px_rgba(139,92,246,0.28)]">
              <p className="text-sm uppercase tracking-[0.4em] text-glow-cyan/70 mb-4">Introduction</p>
              <h3 className="text-3xl font-bold text-white mb-4">A practical developer shaping elegant web systems with learning-driven AI exposure.</h3>
              <p className="text-white/65 leading-relaxed text-lg">
                Passionate Full Stack Developer exploring AI-driven systems, data engineering concepts, and modern web technologies. Interested in building practical solutions across healthcare, accessibility, and cybersecurity domains through scalable backend systems and intuitive frontend experiences.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  "MERN Stack",
                  "NLP Exposure",
                  "LLM Integrations",
                  "Computer Vision Fundamentals",
                  "Data Engineering Interest",
                  "Problem Solving",
                ].map((item) => (
                  <div key={item} className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-2xl text-sm text-white/80">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-8 border border-white/10">
              <p className="text-sm uppercase tracking-[0.35em] text-glow-purple/80 mb-4 font-semibold">Learning Journey</p>
              <div className="grid gap-4 sm:grid-cols-2">
                {timeline.map((item) => (
                  <div key={item.year} className="rounded-3xl border border-white/10 bg-base-800/80 p-5 transition hover:border-glow-cyan/30">
                    <p className="text-sm text-glow-cyan font-semibold uppercase tracking-[0.25em]">{item.year}</p>
                    <h4 className="text-xl font-bold text-white mt-3">{item.title}</h4>
                    <p className="text-white/60 mt-3 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <AnimatedCounter value={8} title="Projects Built" />
              <AnimatedCounter value={5} title="Hackathons Participated" />
              <AnimatedCounter value={3} title="Domains Explored" />
              <AnimatedCounter value={100} title="Hours Learning" />
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl shadow-[0_50px_90px_-50px_rgba(109,40,217,0.35)]">
              <p className="text-sm uppercase tracking-[0.35em] text-glow-purple/80 mb-4 font-semibold">What drives the work</p>
              <ul className="space-y-4 text-white/70">
                <li className="flex gap-3 leading-relaxed"><span className="text-glow-cyan">•</span> Practical systems that are easy to maintain and extend.</li>
                <li className="flex gap-3 leading-relaxed"><span className="text-glow-cyan">•</span> User-friendly experiences built on clear backend logic.</li>
                <li className="flex gap-3 leading-relaxed"><span className="text-glow-cyan">•</span> Learning-led development with focus on AI, data, and web fundamentals.</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
