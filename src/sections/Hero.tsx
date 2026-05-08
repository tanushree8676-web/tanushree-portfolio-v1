"use client";

import { motion } from "framer-motion";
import Scene from "../three/Scene";
import { ArrowRight, Terminal } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-base-900 pt-20">
      <Scene />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* LEFT SIDE */}
        <div className="flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full  w-fit border-glow-cyan/30"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-glow-cyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-glow-cyan"></span>
            </span>
            <span className="text-sm font-medium text-white/80 tracking-wide uppercase">Full Stack Developer & AI Enthusiast</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-6xl md:text-8xl font-black tracking-tight leading-tight"
          >
            <span className="block text-white">Tanushree</span>
            <span className="block text-gradient">S</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-white/60 max-w-lg leading-relaxed"
          >
            Passionate Full Stack Developer exploring AI-driven systems, data engineering concepts, and modern web technologies. Interested in building practical solutions across healthcare, accessibility, and cybersecurity domains.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4 mt-4"
          >
            <button className="group relative px-8 py-4 bg-white text-base-900 font-bold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95">
              <span className="relative z-10 flex items-center gap-2">
                Explore Projects <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-glow-cyan to-glow-purple opacity-0 group-hover:opacity-20 transition-opacity" />
            </button>
            <button className="px-8 py-4 rounded-full  text-white font-medium hover:bg-white/10 transition-all border-white/20 hover:border-glow-purple/50 flex items-center gap-2">
              <Terminal className="w-5 h-5" /> View Resume
            </button>
          </motion.div>
        </div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, type: "spring", stiffness: 50 }}
          className="relative lg:ml-auto w-full max-w-md aspect-square flex items-center justify-center animate-float"
        >
          {/* Outer glowing rings */}
          <div className="absolute inset-0 rounded-full border border-glow-cyan/20 animate-spin-slow" />
          <div className="absolute inset-[-20px] rounded-full border border-glow-purple/10 animate-[spin_15s_linear_infinite_reverse]" />
          
          {/* Glassmorphism Container */}
          <div className="relative w-full h-full rounded-full  overflow-hidden p-2 backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] bg-white/5 border-glow-purple/30 bg-gradient-to-br from-white/10 to-transparent">
            {/* Inner abstract visual representation - glowing core */}
            <div className="w-full h-full rounded-full bg-base-800 flex items-center justify-center relative overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-tr from-glow-purple/40 via-transparent to-glow-cyan/40 mix-blend-screen" />
               <div className="w-32 h-32 rounded-full bg-white blur-3xl opacity-20 animate-pulse-glow" />
               <span className="text-8xl font-black text-white/5 drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">TS</span>
            </div>
          </div>
          
          {/* Floating UI Elements */}
          <motion.div 
            animate={{ y: [0, -10, 0] }} 
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            className="absolute -right-8 top-1/4  px-4 py-2 rounded-xl text-sm font-mono text-glow-cyan border-glow-cyan/30"
          >
            SYS.READY
          </motion.div>
          <motion.div 
            animate={{ y: [0, 10, 0] }} 
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
            className="absolute -left-8 bottom-1/4  px-4 py-2 rounded-xl text-sm font-mono text-glow-purple border-glow-purple/30"
          >
            DEVE.LOP
          </motion.div>

        </motion.div>
      </div>

      {/* Bottom gradient fade to connect with next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-base-900 to-transparent z-20 pointer-events-none" />
    </section>
  );
}
