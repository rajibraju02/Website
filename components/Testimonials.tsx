const testimonials = [
  {
    quote:
      "Reptos completely transformed how our brand looks and feels. Within two weeks of launching the new site, our inbound leads doubled. They don't just design — they think about outcomes.",
    name: "Sarah Kim",
    role: "CEO, Flowbase",
    initials: "SK",
    accentColor: "#00d4ff",
  },
  {
    quote:
      "Working with Reptos was the best decision we made in 2024. They nailed our brand on the first round and delivered the website three days ahead of schedule. Absolutely recommend.",
    name: "Marcus Reed",
    role: "Founder, Kova Studio",
    initials: "MR",
    accentColor: "#e94560",
  },
  {
    quote:
      "The attention to detail is insane. Every hover state, every animation, every pixel — it all felt intentional. Our users keep complimenting the design and it makes us look world-class.",
    name: "Priya Nair",
    role: "Head of Product, Axon Labs",
    initials: "PN",
    accentColor: "#bf7fff",
  },
];

export default function Testimonials() {
  return (
    <section className="px-6 md:px-10 py-24 md:py-32 border-t border-border">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <p className="font-inter text-xs text-muted tracking-widest uppercase mb-3">
            What Clients Say
          </p>
          <h2 className="font-syne font-bold text-4xl md:text-5xl lg:text-6xl leading-tight">
            Don&apos;t Take Our
            <br />
            <span className="italic text-accent">Word</span> for It.
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-surface border border-border rounded-2xl p-7 flex flex-col gap-6 hover:border-accent/20 transition-all duration-300"
            >
              {/* Quote marks */}
              <span className="font-syne text-5xl text-border leading-none select-none">
                &ldquo;
              </span>
              <p className="font-inter text-sm text-muted leading-relaxed flex-1">
                {t.quote}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-syne font-bold text-bg"
                  style={{ backgroundColor: t.accentColor }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-syne font-semibold text-sm text-light">
                    {t.name}
                  </p>
                  <p className="font-inter text-xs text-muted">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
