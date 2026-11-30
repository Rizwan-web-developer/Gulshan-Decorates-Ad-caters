import { MessageCircle } from 'lucide-react';
import { CATERING_SHOWCASE_ITEMS, IMAGES, buildWhatsAppLink } from '../data/siteData';
import { SafeImage } from './SafeImage';

export function CateringShowcase() {
  const cateringWhatsapp = buildWhatsAppLink(
    'Assalam-o-Alaikum! I would like to discuss catering requirements and customized menu options for our upcoming event.'
  );

  return (
    <section className="bg-[#541B2B] py-20 text-[#FFF9F0] lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          {/* Left Photography Showcase */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-sm border border-[#C9A45C]/40">
              <SafeImage
                src={IMAGES.cateringFeast}
                alt="Traditional Pakistani wedding catering buffet with copper handis, saffron biryani, live BBQ, and desserts"
                loading="lazy"
                fallbackTitle="Pakistani Wedding Catering"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#252020]/90 via-[#252020]/45 to-transparent p-6">
                <p className="font-display text-2xl font-semibold text-[#FFF9F0]">
                  Traditional Hospitality &amp; Live Stations
                </p>
                <p className="mt-1 text-xs text-[#EDE2D2]/90">
                  Sample catering presentation concept · Custom menus confirmed during consultation.
                </p>
              </div>
            </div>
          </div>

          {/* Right Catering Capabilities */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#C9A45C] uppercase">
                Special Catering Showcase
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-[#FFF9F0] sm:text-4xl lg:text-5xl">
                Delicious Food. Beautiful Presentation. Happy Guests.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#EDE2D2]/90 sm:text-base">
                Great celebrations are remembered by the warmth of their table. Our culinary and
                buffet teams coordinate cooking, copper-handi styling, live grilling, and dining
                service tailored to your guest list.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {CATERING_SHOWCASE_ITEMS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-sm border border-[#C9A45C]/25 bg-[#3B101C]/70 p-4"
                  >
                    <h3 className="font-display text-xl font-semibold text-[#C9A45C]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#EDE2D2]/85">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#FFF9F0]/15 pt-6">
              <p className="max-w-xs text-xs text-[#EDE2D2]/75">
                Menu selections, dish counts, and per-head pricing are finalized directly upon
                enquiry.
              </p>
              <a
                href={cateringWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#C9A45C] px-6 py-3 text-xs font-semibold tracking-wider text-[#252020] uppercase whitespace-nowrap transition-colors hover:bg-[#b89249]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Discuss Your Catering Requirements</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
