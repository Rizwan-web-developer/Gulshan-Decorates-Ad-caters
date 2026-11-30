import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO, PageRoute } from '../data/siteData';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: string) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: '/' },
  { label: 'About Us', route: '/about' },
  { label: 'Services', route: '/services' },
  { label: 'Gallery', route: '/gallery' },
  { label: 'Videos', route: '/videos' },
  { label: 'Our Events', route: '/events' },
  { label: 'Contact', route: '/contact' },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (route: PageRoute, hash?: string) => {
    setMobileMenuOpen(false);
    onNavigate(route, hash);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#EDE2D2] bg-[#FFF9F0]/95 text-[#252020] shadow-sm backdrop-blur-md'
          : 'bg-gradient-to-b from-[#252020]/75 via-[#252020]/40 to-transparent text-[#FFF9F0]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-20 lg:px-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="group flex flex-col leading-none whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A45C]"
          aria-label="Gulshan Decorators & Caterers Home"
        >
          <span
            className={`font-display text-xl font-bold tracking-[0.18em] sm:text-2xl ${
              scrolled ? 'text-[#541B2B]' : 'text-[#FFF9F0]'
            }`}
          >
            {BUSINESS_INFO.shortName}
          </span>
          <span
            className={`mt-0.5 text-[9px] font-semibold tracking-[0.26em] sm:text-[10px] ${
              scrolled ? 'text-[#C9A45C]' : 'text-[#C9A45C]'
            }`}
          >
            {BUSINESS_INFO.subBrand}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A45C] ${
                  scrolled
                    ? isActive
                      ? 'text-[#541B2B]'
                      : 'text-[#252020]/80 hover:text-[#541B2B]'
                    : isActive
                      ? 'text-[#C9A45C]'
                      : 'text-[#FFF9F0]/90 hover:text-[#C9A45C]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#C9A45C] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Gold Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('/contact', 'booking-quote')}
            className="hidden sm:inline-flex items-center justify-center rounded-sm bg-[#C9A45C] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#252020] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#b89249] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A45C]"
          >
            Book Your Event
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-sm transition-colors lg:hidden focus-visible:outline-2 focus-visible:outline-[#C9A45C] ${
              scrolled
                ? 'text-[#541B2B] hover:bg-[#EDE2D2]/60'
                : 'text-[#FFF9F0] hover:bg-white/10'
            }`}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#EDE2D2] bg-[#FFF9F0] px-4 pb-6 pt-4 text-[#252020] shadow-lg lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.route);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between rounded-sm px-3 py-2 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#541B2B] text-[#FFF9F0]'
                      : 'text-[#252020] hover:bg-[#EDE2D2]/70 hover:text-[#541B2B]'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="mt-4 border-t border-[#EDE2D2] pt-4">
            <button
              type="button"
              onClick={() => handleLinkClick('/contact', 'booking-quote')}
              className="flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#C9A45C] px-5 py-3 text-sm font-semibold tracking-wider text-[#252020] uppercase transition-colors hover:bg-[#b89249]"
            >
              Book Your Event
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
