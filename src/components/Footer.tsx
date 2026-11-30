import { MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  PageRoute,
  SERVICE_CATEGORIES,
  buildWhatsAppLink,
} from '../data/siteData';

interface FooterProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
  onOpenCoordinator?: () => void;
}

const QUICK_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: '/' },
  { label: 'About Us', route: '/about' },
  { label: 'Services', route: '/services' },
  { label: 'Gallery', route: '/gallery' },
  { label: 'Videos', route: '/videos' },
  { label: 'Our Events', route: '/events' },
  { label: 'Contact Us', route: '/contact' },
];

export function Footer({ onNavigate, onOpenCoordinator }: FooterProps) {
  const whatsappGeneral = buildWhatsAppLink(
    'Assalam-o-Alaikum! I would like to enquire about event decoration and catering services with Gulshan Decorators & Caterers.'
  );

  return (
    <footer className="border-t border-[#C9A45C]/30 bg-[#541B2B] text-[#FFF9F0]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Column 1: Brand & Intro */}
          <div className="lg:col-span-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex flex-col leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A45C]"
            >
              <span className="font-display text-3xl font-bold tracking-[0.18em] text-[#FFF9F0]">
                {BUSINESS_INFO.shortName}
              </span>
              <span className="mt-1 text-[11px] font-semibold tracking-[0.26em] text-[#C9A45C]">
                {BUSINESS_INFO.subBrand}
              </span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#EDE2D2]/85">
              Bringing refined Pakistani wedding decoration, cohesive event coordination, and
              traditional hospitality together for celebrations across Gulshan-e-Iqbal and Karachi.
            </p>

            <p className="mt-5 font-display text-lg italic text-[#C9A45C]">
              "{BUSINESS_INFO.tagline}"
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={whatsappGeneral}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-[#C9A45C] px-4 py-2 text-xs font-semibold tracking-wider text-[#252020] uppercase transition-colors hover:bg-[#b89249]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
              <a
                href={BUSINESS_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-[#C9A45C]/50 px-4 py-2 text-xs font-semibold tracking-wider text-[#FFF9F0] uppercase transition-colors hover:border-[#C9A45C] hover:bg-[#C9A45C]/15"
              >
                <MapPin className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
                <span>Google Maps</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-lg font-semibold tracking-wide text-[#C9A45C]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.route}>
                  <a
                    href={link.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.route);
                    }}
                    className="text-sm text-[#EDE2D2]/85 transition-colors hover:text-[#C9A45C]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-lg font-semibold tracking-wide text-[#C9A45C]">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICE_CATEGORIES.map((service) => (
                <li key={service.id}>
                  <a
                    href="/services"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/services', service.id);
                    }}
                    className="text-sm text-[#EDE2D2]/85 transition-colors hover:text-[#C9A45C]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Consistent NAP & Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-lg font-semibold tracking-wide text-[#C9A45C]">
              Contact Details
            </h3>
            <div className="mt-4 space-y-4 text-sm text-[#EDE2D2]/90">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                <address className="not-italic leading-relaxed">
                  {BUSINESS_INFO.addressFull}
                </address>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-medium tabular-nums text-[#FFF9F0] transition-colors hover:text-[#C9A45C]"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                <a
                  href={whatsappGeneral}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium tabular-nums text-[#FFF9F0] transition-colors hover:text-[#C9A45C]"
                >
                  WhatsApp: {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#FFF9F0]/15 pt-8 text-xs text-[#EDE2D2]/75 sm:flex-row">
          <p>© 2026 {BUSINESS_INFO.name}. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <span>{BUSINESS_INFO.addressShort}</span>
            {onOpenCoordinator && (
              <>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={onOpenCoordinator}
                  className="text-xs text-[#EDE2D2]/80 underline-offset-4 transition-colors hover:text-[#C9A45C] hover:underline"
                >
                  Coordinator Desk
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
