const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { label: "Twitter", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Dribbble", href: "#" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border px-6 md:px-10 py-12 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        {/* Logo + tagline */}
        <div>
          <a
            href="/"
            className="font-syne font-extrabold text-2xl tracking-tight text-light"
          >
            REPTOS<span className="text-accent">.</span>
          </a>
          <p className="font-inter text-xs text-muted mt-1.5">
            Design that means business.
          </p>
        </div>

        {/* Nav links */}
        <ul className="flex flex-wrap gap-6">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="font-inter text-sm text-muted hover:text-light transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Socials */}
        <ul className="flex gap-5">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                className="font-inter text-xs text-muted hover:text-accent transition-colors duration-200"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom bar */}
      <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <p className="font-inter text-xs text-muted">
          © {new Date().getFullYear()} Reptos. All rights reserved.
        </p>
        <p className="font-inter text-xs text-muted">
          Built with Next.js + Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
