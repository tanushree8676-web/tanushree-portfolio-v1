"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 bg-base-900 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-glow-pink/15 to-transparent blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s build the next AI-driven product together."
          subtitle="Reach out with a quick note or connect through GitHub, LinkedIn, and email for collaboration opportunities."
        />

        <div className="grid gap-12 lg:grid-cols-[0.9fr_0.8fr] items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-[2rem] border border-white/10 bg-white/5 p-10 backdrop-blur-2xl shadow-[0_60px_140px_-90px_rgba(236,72,153,0.25)]"
          >
            <div className="space-y-6">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-glow-pink/80">Get in touch</p>
                <h3 className="mt-4 text-3xl font-bold text-white">Say hello or request a demo.</h3>
              </div>
              <div className="space-y-4 text-white/70">
                <p>Send a message about product partnerships, AI engineering roles, or startup collaborations.</p>
                <p>Fast responses, clean communication, and high-empathy engineering delivery.</p>
              </div>
              <div className="grid gap-4">
                {[
                  { label: "GitHub", value: "github.com/tanushree", link: "#" },
                  { label: "LinkedIn", value: "linkedin.com/in/tanushree", link: "#" },
                  { label: "Email", value: "hello@tanushree.ai", link: "mailto:hello@tanushree.ai" },
                ].map((item) => (
                  <a key={item.label} href={item.link} className="rounded-3xl border border-white/10 bg-base-900/70 p-5 transition hover:border-glow-cyan/40">
                    <p className="text-sm uppercase tracking-[0.35em] text-white/50">{item.label}</p>
                    <p className="mt-2 text-white font-semibold">{item.value}</p>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.form
            action="#"
            className="rounded-[2rem] border border-white/10 bg-base-900/80 p-8 backdrop-blur-2xl shadow-[0_40px_90px_-60px_rgba(139,92,246,0.35)] space-y-6"
          >
            <div className="grid gap-4">
              <label className="block text-sm font-medium uppercase tracking-[0.25em] text-white/50">Name</label>
              <input className="w-full rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition focus:border-glow-cyan/50" placeholder="Your name" />
            </div>
            <div className="grid gap-4">
              <label className="block text-sm font-medium uppercase tracking-[0.25em] text-white/50">Email</label>
              <input className="w-full rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition focus:border-glow-purple/50" placeholder="you@example.com" />
            </div>
            <div className="grid gap-4">
              <label className="block text-sm font-medium uppercase tracking-[0.25em] text-white/50">Message</label>
              <textarea rows={6} className="w-full rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition focus:border-glow-cyan/50" placeholder="Tell me about your project or opportunity..." />
            </div>
            <button type="submit" className="inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-glow-cyan to-glow-pink px-8 py-4 text-sm font-semibold text-base-900 transition hover:-translate-y-0.5">
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
