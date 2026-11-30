import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../data/siteData';
import { GallerySection } from '../components/GallerySection';
import { PageBanner } from '../components/PageBanner';

export function GalleryPage() {
  return (
    <div>
      <PageBanner
        kicker="Our Portfolio"
        title="Visual Gallery &amp; Design Concepts"
        subtitle="Browse curated stage backdrops, floral walkways, Mehndi lounges, Walima seating, and traditional catering concepts."
      />

      <section className="bg-[#FFF9F0] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 rounded-sm border border-[#EDE2D2] bg-[#EDE2D2]/35 p-5 sm:flex-row sm:items-center">
            <p className="text-xs leading-relaxed text-[#252020]/80 sm:text-sm">
              <strong className="font-semibold text-[#541B2B]">Portfolio Note:</strong> The
              images below serve as sample showcase concepts illustrating our aesthetic direction.
              Genuine setup photographs from our Gulshan-e-Iqbal team are shared directly during
              WhatsApp or in-office consultations.
            </p>
            <a
              href={buildWhatsAppLink(
                'Assalam-o-Alaikum! Please share recent original setup photographs from Gulshan Decorators & Caterers.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-sm bg-[#541B2B] px-4 py-2 text-xs font-semibold tracking-wider text-[#FFF9F0] uppercase whitespace-nowrap hover:bg-[#3B101C]"
            >
              <MessageCircle className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
              <span>Request Recent Photos</span>
            </a>
          </div>

          <GallerySection showAllFilters={true} />
        </div>
      </section>
    </div>
  );
}
