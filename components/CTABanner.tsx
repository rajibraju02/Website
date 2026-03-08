export default function CTABanner() {
  return (
    <section
      id="contact"
      className="px-6 md:px-10 py-20 md:py-28 border-t border-border"
    >
      <div className="max-w-7xl mx-auto">
        <div className="bg-surface border border-border rounded-3xl px-8 md:px-16 py-16 md:py-24 relative overflow-hidden">
          {/* Decorative blob */}
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-accent/5 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-accent/5 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-10">
            <div className="max-w-xl">
              <p className="font-inter text-xs text-muted tracking-widest uppercase mb-4">
                Ready to Start?
              </p>
              <h2 className="font-syne font-extrabold text-4xl md:text-5xl lg:text-6xl leading-tight">
                Got a Project
                <br />
                in{" "}
                <span className="italic text-accent">Mind?</span>
                <br />
                Let&apos;s Build It.
              </h2>
            </div>

            <div className="flex flex-col gap-4">
              <a
                href="mailto:hello@reptos.com"
                className="inline-flex items-center justify-center gap-2 bg-accent text-bg font-syne font-bold text-base px-8 py-4 rounded-full hover:bg-accent/90 hover:scale-105 transition-all duration-200"
              >
                hello@reptos.com ↗
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 border border-border text-light font-inter text-sm px-8 py-4 rounded-full hover:border-accent/50 transition-all duration-200"
              >
                Book a Free Call
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
