"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";

const achievements = [
  {
    title: "Hackathon Participation",
    description: "Joined multiple hackathons to explore healthcare, accessibility, and cybersecurity project ideas.",
    icon: "⚡",
  },
  {
    title: "Project Development",
    description: "Built academic and personal web applications using MERN and AI-inspired workflows.",
    icon: "🛠️",
  },
  {
    title: "Learning Momentum",
    description: "Continues to study NLP, LLM integration, and data engineering fundamentals through hands-on work.",
    icon: "📘",
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-28 bg-base-900 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-glow-magenta/15 to-transparent blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Achievement Ledger"
          title="Realistic milestones that reflect learning, projects, and technical growth."
          subtitle="Counters and stories that communicate steady progress in full stack development and AI learning."
        />

        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-10 backdrop-blur-2xl shadow-[0_60px_140px_-90px_rgba(236,72,153,0.3)]">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.35em] text-glow-pink/80 font-semibold">Milestones</p>
              <h3 className="text-3xl font-bold text-white">A grounded achievement story with premium polish.</h3>
              <p className="text-white/60 leading-relaxed">From hackathons to ongoing project work, the section highlights realistic progress and learning momentum.</p>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { value: 5, label: "Hackathons Participated" },
                  { value: 8, label: "Projects Built" },
                  { value: 3, label: "Domains Explored" },
                  { value: 100, label: "Hours Learning" },
                ].map((item) => (
                  <div key={item.label} className="rounded-3xl border border-white/10 bg-base-900/80 p-6 text-white/80">
                    <p className="text-3xl font-bold text-white">{item.value}+</p>
                    <p className="mt-3 text-sm uppercase tracking-[0.3em] text-white/50">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {achievements.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl shadow-[0_40px_80px_-60px_rgba(236,72,153,0.2)]"
              >
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-3xl bg-glow-pink/10 text-glow-pink grid place-items-center text-2xl shadow-[0_20px_60px_-40px_rgba(236,72,153,0.35)]">{item.icon}</div>
                  <div>
                    <h4 className="text-2xl font-bold text-white">{item.title}</h4>
                    <p className="mt-2 text-white/60 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
