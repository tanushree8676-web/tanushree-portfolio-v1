"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, Shield, X } from "lucide-react";

const projects = [
  {
    title: "LifeLink",
    type: "FLAGSHIP PROJECT",
    description: "Developed and contributed to a healthcare integration platform focused on structured data management and communication workflows. Built role-based access, REST APIs, and database handling while supporting the project’s research publication and GitHub development.",
    tech: ["React", "Node.js", "MongoDB", "REST APIs"],
    link: "#",
    github: "#",
    image: "/documents/projects/lifelink/preview.jpg",
    featured: true,
  },
  {
    title: "CyberRakshak",
    type: "DATA ENGINEERING",
    description: "Built a cybersecurity-focused platform integrating backend workflows and data processing concepts for monitoring and organizing system-related information.",
    tech: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
    link: "#",
    github: "#",
    image: "/documents/projects/cyberrakshak/preview.jpg",
    featured: false,
  },
  {
    title: "AllAble",
    type: "ACCESSIBILITY PLATFORM",
    description: "Created a voice-controlled accessibility platform to improve interaction for differently-abled users using automation, NLP-based responses, and foundational computer vision exploration.",
    tech: ["React", "Node.js", "MongoDB", "NLP"],
    link: "#",
    github: "#",
    image: "/documents/projects/allable/preview.jpg",
    featured: false,
  },
  {
    title: "HomeStays",
    type: "MERN BOOKING APP",
    description: "Built a responsive booking platform with user authentication, listing management, and booking workflows for an intuitive accommodation experience.",
    tech: ["React", "Node.js", "Express.js", "MySQL"],
    link: "#",
    github: "#",
    image: "/documents/projects/homestays/preview.jpg",
    featured: false,
  },
];

export default function Projects() {
  const [selected, setSelected] = useState<string | null>(null);
  const current = projects.find((project) => project.title === selected);

  return (
    <section id="projects" className="relative py-32 bg-base-900 z-10 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-glow-purple/15 to-transparent blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            <span className="text-white">Project </span>
            <span className="text-gradient">Portfolio</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl">
            Practical full stack and AI learning projects with a focus on backend workflows, data handling, and accessible user experiences.
          </p>
        </motion.div>

        <div className="grid gap-12">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              className={`group relative rounded-[2rem] glass-card overflow-hidden transition-all duration-500 hover:border-glow-purple/50 hover:shadow-[0_0_60px_rgba(139,92,246,0.2)] ${
                project.featured ? "p-1 bg-gradient-to-br from-glow-purple/20 via-transparent to-glow-cyan/20" : ""
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />

              <div className={`relative z-10 flex flex-col lg:flex-row gap-8 ${project.featured ? "bg-base-900/90 rounded-[1.8rem] p-8 lg:p-12" : "p-8 lg:p-12"}`}>
                <div className="flex-1 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      {project.featured ? (
                        <span className="px-3 py-1 rounded-full bg-glow-purple/10 text-glow-purple text-xs font-bold tracking-wider border border-glow-purple/20 flex items-center gap-1.5">
                          <Shield className="w-3 h-3" /> {project.type}
                        </span>
                      ) : (
                        <span className="text-glow-cyan text-xs font-bold tracking-wider uppercase">{project.type}</span>
                      )}
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 group-hover:text-glow-cyan transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-white/60 text-lg leading-relaxed">{project.description}</p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4">
                    {project.tech.map((tech, index) => (
                      <span key={index} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/80 text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-4">
                    <button onClick={() => setSelected(project.title)} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-glow-cyan to-glow-purple px-6 py-3 text-sm font-semibold text-base-900 transition hover:-translate-y-0.5">
                      View Details <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <a href={project.github} className="inline-flex items-center justify-center w-12 h-12 rounded-full glass-card hover:bg-white/10 hover:border-white/30 transition-colors text-white">
                      <Github className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                <div className="flex-1 relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10 bg-base-800/80 shadow-[0_40px_80px_-60px_rgba(59,130,246,0.25)]">
                  <div className="absolute inset-0 bg-gradient-to-tr from-base-800 to-base-700" />
                  <div className="absolute left-6 top-6 h-16 w-16 rounded-full bg-glow-purple/20 blur-3xl" />
                  <div className="absolute right-8 bottom-8 h-24 w-24 rounded-full bg-glow-cyan/20 blur-3xl" />
                  <div className="absolute inset-0 flex items-center justify-center text-white/20 text-xl font-semibold tracking-[0.35em] uppercase">
                    Preview placeholder
                  </div>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.04),_transparent_60%)]" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && current && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6"
          >
            <motion.div
              initial={{ y: 40, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-4xl rounded-[2rem] border border-white/10 bg-base-900/95 p-8 backdrop-blur-3xl shadow-[0_70px_150px_-80px_rgba(139,92,246,0.5)]"
            >
              <button onClick={() => setSelected(null)} className="absolute right-6 top-6 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:bg-white/10">
                <X className="w-5 h-5" />
              </button>
              <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="space-y-6">
                  <div className="rounded-[1.8rem] border border-white/10 bg-white/5 p-6">
                    <p className="text-xs uppercase tracking-[0.35em] text-glow-cyan/80">{current.type}</p>
                    <h3 className="mt-4 text-3xl font-bold text-white">{current.title}</h3>
                    <p className="mt-4 text-white/60 leading-relaxed">{current.description}</p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {current.tech.map((tech) => (
                      <div key={tech} className="rounded-3xl border border-white/10 bg-base-800/70 px-5 py-4 text-white/80">
                        {tech}
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-4">
                    <a href={current.link} className="inline-flex items-center gap-2 rounded-full bg-glow-cyan px-6 py-3 text-sm font-semibold text-base-900 transition hover:-translate-y-0.5">
                      Visit demo
                    </a>
                    <a href={current.github} className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm text-white transition hover:border-glow-purple/30">
                      View Code
                    </a>
                  </div>
                </div>
                <div className="rounded-[1.8rem] border border-white/10 bg-base-800/90 p-6 overflow-hidden">
                  <div className="h-full rounded-[1.4rem] bg-white/5 border border-white/10 grid place-items-center text-white/25">
                    <div className="text-center space-y-3">
                      <p className="text-2xl uppercase tracking-[0.35em]">{current.title}</p>
                      <p className="text-sm text-white/50">Project preview placeholder</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
