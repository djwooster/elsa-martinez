"use client";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Practice Areas", href: "#practice-areas" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const handleClick = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="pt-12 pb-8"
      style={{
        backgroundColor: "var(--charcoal)",
        borderTop: "1px solid var(--gold)",
      }}
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Main row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Firm name + tagline */}
          <div>
            <div
              className="text-xl font-light mb-2"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--gold)",
              }}
            >
              Law Offices of<br />
              <span className="font-semibold">Elsa Martinez, PLC</span>
            </div>
            <p
              className="text-xs leading-relaxed mt-3"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--cream-dim)",
              }}
            >
              California-licensed immigration attorneys dedicated to turning
              your American dream into reality.
            </p>
          </div>

          {/* Nav links */}
          <div className="flex flex-col gap-3 md:items-center">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleClick(link.href);
                }}
                className="text-sm transition-colors duration-200"
                style={{
                  fontFamily: "var(--font-body)",
                  color: "var(--cream-dim)",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "var(--gold)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "var(--cream-dim)")
                }
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Contact info */}
          <div className="flex flex-col gap-2 md:items-end">
            <a
              href="tel:8886004385"
              className="text-sm transition-colors duration-200"
              style={{ fontFamily: "var(--font-body)", color: "var(--cream-dim)" }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.color = "var(--gold)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.color =
                  "var(--cream-dim)")
              }
            >
              (888) 600-4385
            </a>
            <a
              href="mailto:info@elsamartinezlaw.com"
              className="text-sm transition-colors duration-200"
              style={{ fontFamily: "var(--font-body)", color: "var(--cream-dim)" }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.color = "var(--gold)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.color =
                  "var(--cream-dim)")
              }
            >
              info@elsamartinezlaw.com
            </a>
            <span
              className="text-sm"
              style={{ fontFamily: "var(--font-body)", color: "var(--cream-dim)" }}
            >
              Los Angeles, California
            </span>
          </div>
        </div>

        {/* Divider */}
        <hr style={{ borderColor: "rgba(201,168,76,0.15)" }} className="mb-6" />

        {/* Bottom row */}
        <div className="text-center space-y-2">
          <p
            className="text-xs font-light"
            style={{ fontFamily: "var(--font-body)", color: "var(--cream-dim)", opacity: 0.6 }}
          >
            &copy; {new Date().getFullYear()} Law Offices of Elsa Martinez, PLC. All rights reserved.
          </p>
          <p
            className="text-xs font-light leading-relaxed max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-body)", color: "var(--cream-dim)", opacity: 0.45 }}
          >
            Attorney Advertising. The information on this website is for general
            informational purposes only and does not constitute legal advice. Prior
            results do not guarantee a similar outcome.
          </p>
        </div>
      </div>
    </footer>
  );
}
