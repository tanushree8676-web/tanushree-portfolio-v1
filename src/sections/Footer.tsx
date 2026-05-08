export default function Footer() {
  return (
    <footer className="relative py-12 bg-base-900 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-6 md:flex-row items-center justify-between">
        <div className="space-y-2">
          <p className="text-sm uppercase tracking-[0.35em] text-white/50">Tanushree S</p>
          <p className="text-white/60 text-sm">© {new Date().getFullYear()} Crafted for AI engineering and cinematic product experiences.</p>
        </div>
        <div className="flex items-center gap-4">
          {[
            { label: "GitHub", href: "#" },
            { label: "LinkedIn", href: "#" },
            { label: "Email", href: "mailto:hello@tanushree.ai" },
          ].map((item) => (
            <a key={item.label} href={item.href} className="text-white/60 hover:text-glow-cyan transition">{item.label}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
