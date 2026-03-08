const clients = [
  "Stripe", "Linear", "Notion", "Vercel", "Loom",
  "Figma", "Raycast", "Arc", "Pitch", "Framer",
  "Stripe", "Linear", "Notion", "Vercel", "Loom",
  "Figma", "Raycast", "Arc", "Pitch", "Framer",
];

export default function LogoStrip() {
  return (
    <section className="border-t border-b border-border py-6 overflow-hidden">
      <div className="flex items-center gap-3 mb-4 px-6 md:px-10">
        <span className="font-inter text-xs text-muted tracking-widest uppercase">
          Trusted by teams at
        </span>
      </div>

      <div className="relative flex overflow-hidden">
        <div className="flex gap-12 animate-marquee whitespace-nowrap">
          {clients.map((name, i) => (
            <span
              key={i}
              className="font-syne font-semibold text-lg text-muted hover:text-light transition-colors duration-200 cursor-default select-none"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
