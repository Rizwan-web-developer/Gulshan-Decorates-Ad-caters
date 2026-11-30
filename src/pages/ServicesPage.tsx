import { PageRoute } from '../data/siteData';
import { CateringShowcase } from '../components/CateringShowcase';
import { PageBanner } from '../components/PageBanner';
import { ServicesGrid } from '../components/ServicesGrid';

interface ServicesPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

export function ServicesPage({
  onNavigate,
  onSelectServiceForBooking,
}: ServicesPageProps) {
  return (
    <div>
      <PageBanner
        kicker="Our Services"
        title="Wedding Decoration, Event Styling &amp; Catering"
        subtitle="Explore our six core event categories across Karachi. Availability, custom floral designs, and tailored menu details are confirmed directly with our team."
      />

      <section className="bg-[#FFF9F0] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold text-[#252020] sm:text-4xl">
              Complete Celebration Categories
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#252020]/75 sm:text-base">
              Select any category below to view included arrangement options or send an enquiry
              directly on WhatsApp.
            </p>
          </div>

          <ServicesGrid onBookService={onSelectServiceForBooking} />
        </div>
      </section>

      <CateringShowcase />

      <section className="bg-[#FFF9F0] py-16 text-center">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-[#541B2B] sm:text-4xl">
            Need a Combined Decor &amp; Catering Proposal?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#252020]/80 sm:text-base">
            Share your event date, Karachi venue, and expected guest count to receive a personalized
            consultation.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/contact', 'booking-quote')}
            className="mt-6 inline-flex min-h-[46px] items-center justify-center rounded-sm bg-[#541B2B] px-7 py-3 text-xs font-semibold tracking-wider text-[#FFF9F0] uppercase transition-colors hover:bg-[#3B101C]"
          >
            Request Your Event Quote
          </button>
        </div>
      </section>
    </div>
  );
}
