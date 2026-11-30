import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppLink } from '../data/siteData';
import { BookingForm } from '../components/BookingForm';
import { PageBanner } from '../components/PageBanner';

interface ContactPageProps {
  preselectedEventType?: string;
}

export function ContactPage({ preselectedEventType }: ContactPageProps) {
  const whatsappDirect = buildWhatsAppLink(
    'Assalam-o-Alaikum! I would like to discuss an event decoration or catering booking with Gulshan Decorators & Caterers.'
  );

  return (
    <div>
      <PageBanner
        kicker="Contact Us"
        title="Let's Make Your Next Event Unforgettable"
        subtitle="Visit our office in Gulshan-e-Iqbal, call us directly, or send your celebration details on WhatsApp for a personalized consultation."
      />

      <section className="bg-[#FFF9F0] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Business Location Card + Map */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-sm border border-[#EDE2D2] bg-[#EDE2D2]/30 p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#541B2B] uppercase">
                  Office &amp; Consultation Desk
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-[#541B2B]">
                  {BUSINESS_INFO.name}
                </h2>

                <div className="mt-6 space-y-5 text-sm text-[#252020]">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#252020]">Address</p>
                      <address className="mt-1 not-italic leading-relaxed text-[#252020]/80">
                        {BUSINESS_INFO.addressFull}
                      </address>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-1 h-5 w-5 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#252020]">Phone</p>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="mt-1 inline-block font-medium tabular-nums text-[#541B2B] underline-offset-4 hover:underline"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageCircle
                      className="mt-1 h-5 w-5 shrink-0 text-[#C9A45C]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#252020]">WhatsApp</p>
                      <a
                        href={whatsappDirect}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block font-medium tabular-nums text-[#541B2B] underline-offset-4 hover:underline"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-1 h-5 w-5 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#252020]">Consultation Hours</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#252020]/80">
                        Office visits and consultation hours are confirmed directly upon phone or
                        WhatsApp enquiry prior to scheduling.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3 border-t border-[#EDE2D2] pt-6">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#541B2B] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#FFF9F0] uppercase whitespace-nowrap transition-colors hover:bg-[#3B101C]"
                  >
                    <Phone className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>

                  <a
                    href={whatsappDirect}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#25D366] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#111B21] uppercase whitespace-nowrap transition-colors hover:bg-[#20bd5a]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Embedded Google Map */}
              <div className="overflow-hidden rounded-sm border border-[#EDE2D2] bg-[#FFF9F0]">
                <div className="flex items-center justify-between border-b border-[#EDE2D2] px-5 py-3.5">
                  <span className="font-display text-lg font-semibold text-[#541B2B]">
                    Gulshan 13-B Location Map
                  </span>
                  <a
                    href={BUSINESS_INFO.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#541B2B] hover:underline"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
                <iframe
                  title="Gulshan Decorators & Caterers Location Map — Memon Arcade, Gulshan 13-B, Karachi"
                  src={BUSINESS_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-72 w-full border-0"
                />
              </div>
            </div>

            {/* Right Booking & Enquiry Form */}
            <div id="booking-quote" className="lg:col-span-7">
              <div className="mb-6">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#541B2B] uppercase">
                  Event Enquiry &amp; Quotation
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-[#252020] sm:text-4xl">
                  Request Your Event Quote
                </h2>
                <p className="mt-2 text-sm text-[#252020]/75">
                  Fill out your event specifications below to generate a complete WhatsApp quote
                  request.
                </p>
              </div>

              <BookingForm compact preselectedEventType={preselectedEventType} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
