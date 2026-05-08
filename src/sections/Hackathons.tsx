"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";

const hackathons = [
  {
    title: "Hackathon Participation",
    achievement: "Participated in multiple coding challenges focused on healthcare, accessibility, and cybersecurity solutions.",
    highlight: "Rapid prototyping and teamwork",
  },
  {
    title: "Project Sprints",
    achievement: "Built practical prototypes during ideathons to explore full stack workflows and user-centered design.",
    highlight: "Backend and frontend integration",
  },
];

export default function Hackathons() {
  return (
    <section id="hackathons" className="relative py-28 bg-base-900 overflow-hidden">
      <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-glow-cyan/15 to-transparent blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Hackathon Journey"
          title="Learning in fast-paced build cycles and collaborative development events."
          subtitle="Participated in multiple hackathons and ideathons to build practical projects, sharpen skills, and learn new web and AI workflows."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {hackathons.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl shadow-[0_40px_90px_-60px_rgba(6,182,212,0.3)]"
            >
              <p className="text-sm uppercase tracking-[0.35em] text-glow-cyan/80 mb-4">{item.title}</p>
              <h3 className="text-2xl font-bold text-white mb-4">{item.achievement}</h3>
              <p className="text-white/60 leading-relaxed">Focus area: <span className="text-glow-cyan">{item.highlight}</span></p>
              <div className="mt-8 h-52 rounded-3xl bg-base-900/70 border border-white/10 grid place-items-center text-white/25">
                Visual placeholder
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
