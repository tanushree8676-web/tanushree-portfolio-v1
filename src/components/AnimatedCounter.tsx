"use client";

import { useEffect, useState } from "react";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  title: string;
}

export default function AnimatedCounter({ value, suffix = "+", title }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame: number;
    const duration = 1200;
    const start = performance.now();

    const animate = (time: number) => {
      const progress = Math.min((time - start) / duration, 1);
      setCount(Math.round(progress * value));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-[0_50px_120px_-80px_rgba(56,189,248,0.45)] transition hover:border-glow-cyan/40">
      <p className="text-4xl font-semibold text-white">{count}{suffix}</p>
      <p className="mt-2 text-sm uppercase tracking-[0.25em] text-white/50">{title}</p>
    </div>
  );
}
