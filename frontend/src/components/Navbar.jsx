import { useEffect, useState } from "react";
import { Link } from "react-scroll";

const navItems = [
  { label: "About", target: "about" },
  { label: "Stack", target: "stack" },
  { label: "Projects", target: "projects" },
  { label: "Education", target: "experience" },
  { label: "Contact", target: "contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkClasses =
    "cursor-pointer font-mono text-sm text-textMuted transition-colors duration-200 hover:text-accent";

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isScrolled ? "border-b border-border bg-background/90 backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          to="hero"
          smooth
          duration={500}
          offset={-64}
          className="cursor-pointer font-mono text-xl font-bold text-accent"
        >
          &lt;garv.soni /&gt;
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.target}
              to={item.target}
              smooth
              spy
              duration={500}
              offset={-64}
              activeClass="!text-accent"
              className={linkClasses}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="contact"
            smooth
            duration={500}
            offset={-64}
            className="cursor-pointer rounded bg-accent px-4 py-2 font-mono text-sm font-semibold text-black transition-colors hover:bg-accentHover"
          >
            Resume
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded border border-border text-textPrimary transition-colors hover:border-accent hover:text-accent md:hidden"
        >
          <span className="font-mono text-xl">{isMenuOpen ? "x" : "="}</span>
        </button>
      </div>

      {isMenuOpen && (
        <div className="border-t border-border bg-background/95 px-6 py-4 backdrop-blur md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.target}
                to={item.target}
                smooth
                duration={500}
                offset={-64}
                onClick={() => setIsMenuOpen(false)}
                className={linkClasses}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
