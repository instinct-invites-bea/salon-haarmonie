import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#start', label: 'Start' },
  { href: '#leistungen', label: 'Leistungen' },
  { href: '#galerie', label: 'Galerie' },
  { href: '#anfahrt', label: 'Anfahrt' },
  { href: '#kontakt', label: 'Kontakt' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ${
        isScrolled
          ? 'border-[#DDD5CA]/85 bg-[#FAF7F2]/85 shadow-[0_6px_28px_-12px_rgba(36,31,28,0.12)] backdrop-blur-md'
          : 'border-[#E6DFD5]/60 bg-[#FAF7F2]/75 backdrop-blur-xs'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4 sm:px-10">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#start"
          className="font-serif text-2xl font-semibold tracking-tight text-[#241F1C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7E5C2E]"
        >
          Salon Haarmonie
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Hauptnavigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#5A524B]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#241F1C] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1px] after:origin-left after:scale-x-0 after:bg-[#7E5C2E] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7E5C2E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#kontakt"
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#7E5C2E] px-5 py-2 text-xs font-medium tracking-wide text-white transition-colors duration-200 hover:bg-[#694C24] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E5C2E]"
          >
            Termin vereinbaren
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={mobileMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#DDD5CA] text-[#241F1C] transition-colors duration-150 hover:bg-[#F2ECE3] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E5C2E]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile Navigation"
          className="border-t border-[#E6DFD5] bg-[#FAF7F2]/95 px-6 py-4 backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex min-h-[44px] items-center rounded-md px-2 text-base font-medium text-[#3A332E] transition-colors duration-150 hover:bg-[#F2ECE3] hover:text-[#241F1C]"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#kontakt"
                onClick={handleLinkClick}
                className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#7E5C2E] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#694C24]"
              >
                Termin vereinbaren
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
