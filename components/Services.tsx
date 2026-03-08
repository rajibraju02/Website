const services = [
  {
    number: "01",
    title: "Brand Identity",
    description:
      "Logos, color systems, typography, brand guidelines — everything you need to look like the brand you actually are.",
    tags: ["Logo Design", "Brand Guidelines", "Visual Systems"],
  },
  {
    number: "02",
    title: "UI/UX Design",
    description:
      "Interfaces that users love and products that convert. From wireframes to pixel-perfect handoff.",
    tags: ["Web Design", "Mobile Apps", "Design Systems"],
  },
  {
    number: "03",
    title: "Web Design & Dev",
    description:
      "Landing pages and full sites built to perform. Fast, clean, and built to convert visitors into customers.",
    tags: ["Landing Pages", "Next.js", "Webflow"],
  },
  {
    number: "04",
    title: "Motion & Interaction",
    description:
      "Micro-animations and interactive prototypes that breathe life into your product and delight your users.",
    tags: ["Animations", "Prototypes", "Interaction Design"],
  },
];

export default function Services() {
  return (
    <section id="services" className="px-6 md:px-10 py-24 md:py-32 border-t border-border">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <p className="font-inter text-xs text-muted tracking-widest uppercase mb-3">
            What We Do
          </p>
          <h2 className="font-syne font-bold text-4xl md:text-5xl lg:text-6xl leading-tight">
            Services Built for
            <br />
            <span className="italic text-accent">Real</span> Results.
          </h2>
        </div>

        {/* Services list */}
        <div className="divide-y divide-border">
          {services.map((service, i) => (
            <div
              key={i}
              className="group flex flex-col md:flex-row md:items-start gap-4 md:gap-12 py-8 md:py-10 hover:bg-surface/50 transition-colors duration-200 px-0 md:px-4 rounded-xl cursor-default"
            >
              {/* Number */}
              <span className="font-syne font-bold text-4xl md:text-5xl text-border group-hover:text-accent/30 transition-colors duration-300 min-w-[60px]">
                {service.number}
              </span>

              {/* Content */}
              <div className="flex-1">
                <h3 className="font-syne font-bold text-2xl md:text-3xl text-light mb-3 group-hover:text-accent transition-colors duration-200">
                  {service.title}
                </h3>
                <p className="font-inter text-sm md:text-base text-muted leading-relaxed max-w-xl">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-inter text-xs text-muted border border-border px-3 py-1 rounded-full group-hover:border-accent/30 transition-colors duration-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Arrow */}
              <div className="hidden md:flex items-center self-center">
                <span className="text-border group-hover:text-accent transition-all duration-200 text-2xl group-hover:translate-x-1 inline-block">
                  →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
