import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ eyebrow, title, subtitle }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mb-12 max-w-3xl"
    >
      <p className="text-sm uppercase tracking-[0.35em] text-glow-cyan/80 mb-4 font-semibold">{eyebrow}</p>
      <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
        {title}
      </h2>
      {subtitle ? <p className="mt-4 text-white/60 text-lg leading-relaxed">{subtitle}</p> : null}
    </motion.div>
  );
}
