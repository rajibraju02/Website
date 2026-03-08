export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-10 pt-20 max-w-7xl mx-auto">
      {/* Top label */}
      <div className="flex items-center gap-3 mb-8 md:mb-12">
        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
        <span className="font-inter text-xs text-muted tracking-widest uppercase">
          Design Agency — Est. 2024
        </span>
      </div>

      {/* Headline */}
      <h1 className="font-syne font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-[96px] leading-[1.0] tracking-tight max-w-5xl">
        We Design Brands
        <br />
        That{" "}
        <span className="italic text-accent">Mean</span>{" "}
        Business.
      </h1>

      {/* Sub row */}
      <div className="mt-10 md:mt-14 flex flex-col md:flex-row md:items-end gap-8 md:gap-0 md:justify-between max-w-5xl">
        <p className="font-inter text-base md:text-lg text-muted max-w-sm leading-relaxed">
          Reptos is a design studio crafting bold identities, clean interfaces,
          and high-converting digital experiences for startups and growing
          brands.
        </p>

        <div className="flex items-center gap-4">
          <a
            href="#work"
            className="inline-flex items-center gap-2 bg-accent text-bg font-syne font-bold text-sm px-6 py-3.5 rounded-full hover:bg-accent/90 transition-all duration-200 hover:scale-105"
          >
            View Our Work
            <span>↗</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border border-border text-light font-inter text-sm px-6 py-3.5 rounded-full hover:border-accent hover:text-accent transition-all duration-200"
          >
            Start a Project
          </a>
        </div>
      </div>

      {/* Bottom stats row */}
      <div className="mt-20 md:mt-28 grid grid-cols-3 gap-4 border-t border-border pt-8 max-w-5xl">
        {[
          { num: "40+", label: "Projects Delivered" },
          { num: "98%", label: "Client Satisfaction" },
          { num: "5★", label: "Average Rating" },
        ].map((stat) => (
          <div key={stat.label}>
            <p className="font-syne font-bold text-3xl md:text-4xl text-light">
              {stat.num}
            </p>
            <p className="font-inter text-xs text-muted mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Decorative grid dot */}
      <div className="absolute right-10 top-1/3 hidden lg:grid grid-cols-6 gap-3 opacity-20">
        {Array.from({ length: 36 }).map((_, i) => (
          <span key={i} className="w-1 h-1 rounded-full bg-muted" />
        ))}
      </div>
    </section>
  );
}
