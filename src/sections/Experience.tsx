"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";

const experiences = [
  {
    period: "2022",
    role: "Programming Foundations",
    company: "Personal Learning",
    details: "Started learning programming fundamentals, JavaScript, HTML, and CSS while building foundational web interfaces.",
  },
  {
    period: "2023",
    role: "MERN Stack Projects",
    company: "Academic & Personal Work",
    details: "Built full stack applications with React, Node.js, Express, and MongoDB while refining product workflows and responsive design.",
  },
  {
    period: "2024",
    role: "AI & Data Engineering Explorer",
    company: "Project-Based Development",
    details: "Contributed to projects with NLP integrations, data processing workflows, and accessibility-focused interfaces in hackathon settings.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 bg-base-900 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-glow-cyan/15 to-transparent blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Development Timeline"
          title="A candid progression from learning fundamentals to practical full stack development."
          subtitle="The timeline highlights personal milestone projects, hackathon work, and AI/data engineering exploration."
        />

        <div className="relative mx-auto max-w-3xl space-y-10">
          <div className="absolute left-5 top-0 bottom-0 w-1 rounded-full bg-gradient-to-b from-glow-cyan to-glow-purple" />
          {experiences.map((item, index) => (
            <motion.div
              key={item.period}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
              className="relative rounded-[2rem] border border-white/10 bg-white/5 p-8 pl-16 backdrop-blur-2xl shadow-[0_40px_80px_-60px_rgba(6,182,212,0.25)]"
            >
              <span className="absolute left-[-22px] top-10 h-10 w-10 rounded-full bg-base-900 border border-glow-cyan/30 shadow-[0_0_30px_rgba(6,182,212,0.15)] grid place-items-center text-glow-cyan text-lg font-bold">
                {index + 1}
              </span>
              <p className="text-sm uppercase tracking-[0.35em] text-glow-purple/90">{item.period}</p>
              <h3 className="mt-4 text-2xl font-bold text-white">{item.role}</h3>
              <p className="text-glow-cyan font-semibold mt-2">{item.company}</p>
              <p className="mt-4 text-white/60 leading-relaxed">{item.details}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
