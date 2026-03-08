const projects = [
  {
    title: "Kova Studio",
    category: "Brand Identity",
    description: "Full brand overhaul for a luxury interior design studio.",
    color: "#1a1a2e",
    accent: "#e94560",
    tag: "Branding",
  },
  {
    title: "Flowbase",
    category: "UI/UX Design",
    description: "Product design for a no-code workflow automation platform.",
    color: "#0d2137",
    accent: "#00d4ff",
    tag: "Product Design",
  },
  {
    title: "Verdant Co.",
    category: "Web Design",
    description: "E-commerce website redesign for a sustainable lifestyle brand.",
    color: "#0f1f0f",
    accent: "#7fff7f",
    tag: "Web Design",
  },
  {
    title: "Axon Labs",
    category: "Brand + Web",
    description: "Brand identity and marketing site for an AI startup.",
    color: "#1a0d2e",
    accent: "#bf7fff",
    tag: "Branding",
  },
];

export default function SelectedWork() {
  return (
    <section id="work" className="px-6 md:px-10 py-24 md:py-32 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-end justify-between mb-12 md:mb-16">
        <div>
          <p className="font-inter text-xs text-muted tracking-widest uppercase mb-3">
            Selected Work
          </p>
          <h2 className="font-syne font-bold text-4xl md:text-5xl lg:text-6xl leading-tight">
            Work That
            <br />
            <span className="italic text-accent">Speaks</span> for Itself.
          </h2>
        </div>
        <a
          href="#"
          className="hidden md:inline-flex items-center gap-2 font-inter text-sm text-muted hover:text-accent transition-colors duration-200"
        >
          View All Projects ↗
        </a>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.map((project, i) => (
          <div
            key={i}
            className="group relative rounded-2xl overflow-hidden border border-border hover:border-accent/30 transition-all duration-300 cursor-pointer"
            style={{ backgroundColor: project.color }}
          >
            {/* Visual area */}
            <div className="relative h-56 md:h-64 flex items-center justify-center overflow-hidden">
              {/* Abstract background shape */}
              <div
                className="absolute w-40 h-40 rounded-full opacity-20 blur-3xl transition-all duration-500 group-hover:opacity-40 group-hover:scale-125"
                style={{ backgroundColor: project.accent }}
              />
              <div
                className="absolute w-16 h-16 rounded-full opacity-40 blur-xl"
                style={{ backgroundColor: project.accent }}
              />
              {/* Project initials */}
              <span
                className="relative font-syne font-extrabold text-7xl opacity-10 select-none"
                style={{ color: project.accent }}
              >
                {project.title.slice(0, 2).toUpperCase()}
              </span>
            </div>

            {/* Content */}
            <div className="p-6 border-t border-white/5">
              <div className="flex items-center justify-between mb-2">
                <span className="font-inter text-xs text-muted tracking-widest uppercase">
                  {project.category}
                </span>
                <span
                  className="font-inter text-xs px-2.5 py-1 rounded-full border"
                  style={{
                    color: project.accent,
                    borderColor: `${project.accent}40`,
                  }}
                >
                  {project.tag}
                </span>
              </div>
              <h3 className="font-syne font-bold text-xl text-light mb-1">
                {project.title}
              </h3>
              <p className="font-inter text-sm text-muted">{project.description}</p>
            </div>

            {/* Hover arrow */}
            <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:bg-accent">
              <span className="text-xs text-bg font-bold">↗</span>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile view all */}
      <div className="mt-8 md:hidden text-center">
        <a
          href="#"
          className="inline-flex items-center gap-2 font-inter text-sm text-muted hover:text-accent transition-colors duration-200"
        >
          View All Projects ↗
        </a>
      </div>
    </section>
  );
}
