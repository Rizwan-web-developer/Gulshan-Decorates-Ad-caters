import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { EVENT_EXPERIENCES, PageRoute, buildWhatsAppLink } from '../data/siteData';
import { CateringShowcase } from '../components/CateringShowcase';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';

interface EventsPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
  onSelectEventForBooking: (eventTitle: string) => void;
}

export function EventsPage({
  onSelectEventForBooking,
}: EventsPageProps) {
  return (
    <div>
      <PageBanner
        kicker="Our Events"
        title="Every Detail Matters. Every Moment Counts."
        subtitle="An editorial overview of the celebration styles we coordinate across Karachi—each crafted to honor Pakistani family hospitality and visual elegance."
      />

      <section className="bg-[#FFF9F0] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
          {EVENT_EXPERIENCES.map((exp, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={exp.id}
                className="grid items-stretch gap-10 border-b border-[#EDE2D2] pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12"
              >
                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
                  <div className="h-full min-h-[320px] overflow-hidden rounded-sm border border-[#EDE2D2]">
                    <SafeImage
                      src={exp.image}
                      alt={exp.imageAlt}
                      loading="lazy"
                      fallbackTitle={exp.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div
                  className={`flex flex-col justify-center lg:col-span-6 ${
                    isReversed ? 'lg:order-1' : ''
                  }`}
                >
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#541B2B] uppercase">
                    0{idx + 1}. {exp.kicker}
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-semibold text-[#252020] sm:text-4xl">
                    {exp.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#252020]/80 sm:text-base">
                    {exp.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-[#252020]">
                        <Check className="h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectEventForBooking(exp.title)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#541B2B] px-6 py-3 text-xs font-semibold tracking-wider text-[#FFF9F0] uppercase transition-colors hover:bg-[#3B101C]"
                    >
                      <span>Plan This Celebration</span>
                      <ArrowRight className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
                    </button>

                    <a
                      href={buildWhatsAppLink(
                        `Assalam-o-Alaikum! We are planning a ${exp.title} event in Karachi and would like to discuss arrangements.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#C9A45C] px-5 py-3 text-xs font-semibold tracking-wider text-[#541B2B] uppercase transition-colors hover:bg-[#C9A45C] hover:text-[#252020]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CateringShowcase />
    </div>
  );
}
