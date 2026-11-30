import { ExternalLink, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppLink } from '../data/siteData';

export function TestimonialsSection() {
  return (
    <section className="border-y border-[#EDE2D2] bg-[#EDE2D2]/35 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          {/* Left Narrative */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#541B2B] uppercase">
              Verified Client Trust
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[#252020] sm:text-4xl">
              Authentic Client Reviews &amp; Direct Transparency
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#252020]/80 sm:text-base">
              We believe families deserve genuine, unedited feedback rather than scripted quotes.
              Explore verified public reviews directly on our Google Maps listing or speak with our
              Gulshan-e-Iqbal office for real setup walkthroughs before you book.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#541B2B] px-6 py-3 text-xs font-semibold tracking-wider text-[#FFF9F0] uppercase transition-colors hover:bg-[#3B101C]"
              >
                <span>View Google Reviews</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#C9A45C]" aria-hidden="true" />
              </a>
              <a
                href={buildWhatsAppLink(
                  'Assalam-o-Alaikum! I would like to discuss my event requirements and request a consultation.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#541B2B]/40 px-5 py-3 text-xs font-semibold tracking-wider text-[#541B2B] uppercase transition-colors hover:bg-[#541B2B] hover:text-[#FFF9F0]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Commitment Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            <div className="flex flex-col justify-between rounded-sm border border-[#EDE2D2] bg-[#FFF9F0] p-6">
              <div>
                <ShieldCheck className="h-6 w-6 text-[#C9A45C]" aria-hidden="true" />
                <h3 className="mt-4 font-display text-2xl font-semibold text-[#541B2B]">
                  In-Person &amp; WhatsApp Consultations
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#252020]/80">
                  Review floral concepts, stage layouts, and tailored Pakistani catering menus
                  directly with our event coordinators before finalizing any commitment.
                </p>
              </div>
              <p className="mt-5 text-xs font-medium text-[#541B2B]/80">
                Shop #1, Memon Arcade · Gulshan 13-B
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-sm border border-[#EDE2D2] bg-[#FFF9F0] p-6">
              <div>
                <MapPin className="h-6 w-6 text-[#C9A45C]" aria-hidden="true" />
                <h3 className="mt-4 font-display text-2xl font-semibold text-[#541B2B]">
                  Verified Google Business Profile
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#252020]/80">
                  Check public client ratings, directions to our Main University Road office, and
                  recent community feedback straight on Google Maps.
                </p>
              </div>
              <a
                href={BUSINESS_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#541B2B] underline-offset-4 hover:underline"
              >
                <span>Open Google Maps Profile</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
