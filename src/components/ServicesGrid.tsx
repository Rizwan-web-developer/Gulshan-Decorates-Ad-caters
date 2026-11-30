import { ArrowRight, Check, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  SERVICE_CATEGORIES,
  ServiceCategory,
  buildWhatsAppLink,
} from '../data/siteData';
import { SafeImage } from './SafeImage';

interface ServicesGridProps {
  onBookService?: (serviceTitle: string) => void;
}

export function ServicesGrid({ onBookService }: ServicesGridProps) {
  const [selectedService, setSelectedService] = useState<ServiceCategory | null>(null);

  useEffect(() => {
    if (!selectedService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedService]);

  return (
    <>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {SERVICE_CATEGORIES.map((service) => {
          const waHref = buildWhatsAppLink(
            `Assalam-o-Alaikum! I would like to enquire about ${service.title} services with Gulshan Decorators & Caterers.`
          );

          return (
            <article
              key={service.id}
              id={service.id}
              className="group flex scroll-mt-24 flex-col overflow-hidden rounded-sm border border-[#EDE2D2] bg-[#FFF9F0] transition-shadow duration-300 hover:shadow-md"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <SafeImage
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                  fallbackTitle={service.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#252020]/50 via-transparent to-transparent" />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#541B2B]/80">
                    {service.number}. {service.subtitle}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#252020]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#252020]/80">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-[#EDE2D2] pt-4">
                    {service.items.slice(0, 4).map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs text-[#252020]/85"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#EDE2D2] pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-sm bg-[#541B2B] px-4 py-2 text-xs font-semibold tracking-wider text-[#FFF9F0] uppercase whitespace-nowrap transition-colors hover:bg-[#3B101C]"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#C9A45C]" aria-hidden="true" />
                  </button>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center justify-center rounded-sm border border-[#C9A45C] px-4 py-2 text-xs font-semibold tracking-wider text-[#541B2B] uppercase whitespace-nowrap transition-colors hover:bg-[#C9A45C] hover:text-[#252020]"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedService.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#252020]/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-sm border border-[#C9A45C]/40 bg-[#FFF9F0] text-[#252020] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <SafeImage
                src={selectedService.image}
                alt={selectedService.imageAlt}
                loading="eager"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#252020]/80 text-[#FFF9F0] hover:bg-[#541B2B]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-wider text-[#541B2B]/80">
                {selectedService.number}. {selectedService.subtitle}
              </p>
              <h3 className="mt-1 font-display text-3xl font-semibold text-[#541B2B]">
                {selectedService.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#252020]/85">
                {selectedService.description}
              </p>

              <div className="mt-6 border-t border-[#EDE2D2] pt-5">
                <h4 className="font-display text-xl font-semibold text-[#252020]">
                  Available Arrangement Categories
                </h4>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {selectedService.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-[#252020]/90"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-5 rounded-sm bg-[#EDE2D2]/50 p-3.5 text-xs leading-relaxed text-[#252020]/80">
                {selectedService.enquiryNote}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppLink(
                    `Assalam-o-Alaikum! I would like to discuss ${selectedService.title} availability and custom options.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#25D366] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#111B21] uppercase hover:bg-[#20bd5a]"
                >
                  Enquire on WhatsApp
                </a>
                {onBookService && (
                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedService.title;
                      setSelectedService(null);
                      onBookService(title);
                    }}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#541B2B] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#FFF9F0] uppercase hover:bg-[#3B101C]"
                  >
                    Request Custom Quote
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
