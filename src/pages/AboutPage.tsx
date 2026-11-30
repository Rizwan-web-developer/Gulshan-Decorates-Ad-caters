import { ArrowRight, Check, MapPin, MessageCircle } from 'lucide-react';
import {
  BUSINESS_INFO,
  IMAGES,
  PageRoute,
  WHY_CHOOSE_PILLARS,
  buildWhatsAppLink,
} from '../data/siteData';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      <PageBanner
        kicker="About Us"
        title="Making Every Celebration Extraordinary"
        subtitle="Bringing refined wedding decorations, hospitable catering, and seamless event arrangements together for families in Gulshan-e-Iqbal and across Karachi."
      />

      <section className="bg-[#FFF9F0] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[380px] overflow-hidden rounded-sm border border-[#EDE2D2]">
                <SafeImage
                  src={IMAGES.heroStage}
                  alt="Grand Pakistani wedding stage styling by Gulshan Decorators & Caterers"
                  loading="eager"
                  fallbackTitle="Gulshan Decorators & Caterers"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#541B2B] uppercase">
                Who We Are
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-[#252020] sm:text-4xl">
                Unified Event Design &amp; Pakistani Catering in Karachi
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#252020]/80 sm:text-base">
                Planning a Pakistani wedding or milestone family gathering means balancing dozens of
                moving parts—stage design, floral selection, guest seating, lighting, buffet flow,
                and culinary standards. At Gulshan Decorators &amp; Caterers, we bring decoration
                and catering together under one roof so the visual setting and dining experience
                feel effortlessly unified.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#252020]/80 sm:text-base">
                From our office at Shop #1, Memon Arcade on Main University Road in Gulshan 13-B,
                our team works closely with hosts to understand venue layout, family preferences,
                and guest expectations—ensuring thoughtful execution without unnecessary complexity.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {[
                  'Beautiful event arrangements',
                  'Elegant decoration concepts',
                  'Catering services',
                  'Attention to presentation',
                  'Event coordination',
                  'Customer satisfaction',
                ].map((highlight) => (
                  <div key={highlight} className="flex items-center gap-2.5 text-sm text-[#252020]">
                    <Check className="h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact', 'booking-quote')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#541B2B] px-6 py-3 text-xs font-semibold tracking-wider text-[#FFF9F0] uppercase transition-colors hover:bg-[#3B101C]"
                >
                  <span>Book a Consultation</span>
                  <ArrowRight className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
                </button>
                <a
                  href={buildWhatsAppLink(
                    'Assalam-o-Alaikum! I would like to visit your Gulshan-e-Iqbal office or discuss an upcoming event.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#541B2B]/40 px-5 py-3 text-xs font-semibold tracking-wider text-[#541B2B] uppercase transition-colors hover:bg-[#541B2B] hover:text-[#FFF9F0]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="border-t border-[#EDE2D2] bg-[#EDE2D2]/35 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#541B2B] uppercase">
              Our Standards
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#252020] sm:text-4xl">
              Why Choose Gulshan Decorators &amp; Caterers?
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-sm border border-[#EDE2D2] bg-[#FFF9F0] p-6"
              >
                <span className="font-display text-2xl font-semibold text-[#C9A45C]">
                  {pillar.number}
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold text-[#541B2B]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#252020]/80">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-sm border border-[#C9A45C]/40 bg-[#541B2B] p-8 text-[#FFF9F0] sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#C9A45C]" aria-hidden="true" />
              <div>
                <h3 className="font-display text-2xl font-semibold">Visit Our Karachi Office</h3>
                <p className="mt-1 text-sm text-[#EDE2D2]/90">{BUSINESS_INFO.addressFull}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-sm bg-[#C9A45C] px-6 py-3 text-xs font-semibold tracking-wider text-[#252020] uppercase transition-colors hover:bg-[#b89249]"
            >
              <span>Contact &amp; Directions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
