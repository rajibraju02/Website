const steps = [
  {
    step: "01",
    title: "Discover",
    description:
      "We start with a deep-dive into your brand, your audience, and your goals. No templates — every project starts with understanding.",
  },
  {
    step: "02",
    title: "Define",
    description:
      "We map the strategy, set the creative direction, and align on scope. You know exactly what's coming before a single pixel is moved.",
  },
  {
    step: "03",
    title: "Design",
    description:
      "This is where it comes to life. Iterative, collaborative, and fast. You give feedback, we refine until it's exactly right.",
  },
  {
    step: "04",
    title: "Deliver",
    description:
      "Final files, handoff docs, and ongoing support. Your project is production-ready and your team knows how to use it.",
  },
];

export default function Process() {
  return (
    <section className="px-6 md:px-10 py-24 md:py-32 bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 md:mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="font-inter text-xs text-muted tracking-widest uppercase mb-3">
              How We Work
            </p>
            <h2 className="font-syne font-bold text-4xl md:text-5xl lg:text-6xl leading-tight">
              A Process That
              <br />
              <span className="italic text-accent">Always</span> Delivers.
            </h2>
          </div>
          <p className="font-inter text-sm text-muted max-w-xs leading-relaxed">
            Four clear steps. Zero surprises. Every project runs through the same proven system.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border rounded-2xl overflow-hidden">
          {steps.map((item, i) => (
            <div
              key={i}
              className="bg-surface p-8 flex flex-col gap-4 hover:bg-bg transition-colors duration-200 group"
            >
              <span className="font-syne font-extrabold text-5xl text-border group-hover:text-accent/20 transition-colors duration-300">
                {item.step}
              </span>
              <h3 className="font-syne font-bold text-xl text-light group-hover:text-accent transition-colors duration-200">
                {item.title}
              </h3>
              <p className="font-inter text-sm text-muted leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
