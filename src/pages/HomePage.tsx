import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import {
  BUSINESS_INFO,
  EVENT_EXPERIENCES,
  IMAGES,
  PageRoute,
  WHY_CHOOSE_PILLARS,
  buildWhatsAppLink,
} from '../data/siteData';
import { BookingForm } from '../components/BookingForm';
import { CateringShowcase } from '../components/CateringShowcase';
import { FaqAccordion } from '../components/FaqAccordion';
import { GallerySection } from '../components/GallerySection';
import { SafeImage } from '../components/SafeImage';
import { ServicesGrid } from '../components/ServicesGrid';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { VideoSection } from '../components/VideoSection';

interface HomePageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

export function HomePage({ onNavigate, onSelectServiceForBooking }: HomePageProps) {
  const heroWhatsapp = buildWhatsAppLink(
    'Assalam-o-Alaikum! I would like to book or enquire about an upcoming event with Gulshan Decorators & Caterers.'
  );

  return (
    <div>
      {/* 1. Full-Screen Hero Section */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-[#252020] pt-20 text-[#FFF9F0]">
        <div className="absolute inset-0 overflow-hidden">
          <SafeImage
            src={IMAGES.heroStage}
            alt="Royal Pakistani wedding stage decorated with ivory floral arches, chandeliers, and warm lighting by Gulshan Decorators & Caterers"
            loading="eager"
            className="animate-hero-zoom h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#252020]/75 via-[#252020]/55 to-[#252020]/85"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <p className="text-xs font-semibold tracking-[0.22em] text-[#C9A45C] uppercase">
              Gulshan-e-Iqbal · Karachi, Pakistan
            </p>

            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.1] text-[#FFF9F0] sm:text-5xl lg:text-6xl">
              Creating Beautiful Memories, One Celebration at a Time
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#EDE2D2]/95 sm:text-lg">
              From breathtaking wedding decorations to delicious catering experiences, we bring
              elegance, creativity and perfection to every celebration.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-[#C9A45C] px-7 py-3.5 text-xs font-semibold tracking-wider text-[#252020] uppercase whitespace-nowrap transition-colors duration-200 hover:bg-[#b89249] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A45C]"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={heroWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-sm border border-[#FFF9F0]/60 bg-[#541B2B]/80 px-7 py-3.5 text-xs font-semibold tracking-wider text-[#FFF9F0] uppercase whitespace-nowrap backdrop-blur-sm transition-colors duration-200 hover:border-[#C9A45C] hover:bg-[#541B2B]"
              >
                <MessageCircle className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
                <span>Book Your Event on WhatsApp</span>
              </a>
            </div>

            <p className="mt-10 border-t border-[#FFF9F0]/20 pt-5 font-display text-lg italic tracking-wide text-[#C9A45C] sm:text-xl">
              {BUSINESS_INFO.trustStatement}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. About Us & Why Choose Us */}
      <section className="bg-[#FFF9F0] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[340px] overflow-hidden rounded-sm border border-[#EDE2D2]">
                <SafeImage
                  src={IMAGES.floralEntrance}
                  alt="Floral rose walkway entrance tunnel lit with lanterns for a Karachi wedding"
                  loading="lazy"
                  fallbackTitle="Making Every Celebration Extraordinary"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#541B2B] uppercase">
                About Gulshan Decorators &amp; Caterers
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-[#252020] sm:text-4xl lg:text-5xl">
                Making Every Celebration Extraordinary
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#252020]/80 sm:text-base">
                Located in Gulshan-e-Iqbal, Karachi, Gulshan Decorators &amp; Caterers brings
                bespoke event decoration, curated catering services, and coordinated venue
                arrangements together under one dedicated team—making wedding planning calm,
                cohesive, and memorable for host families.
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  'Beautiful event arrangements',
                  'Elegant decoration concepts',
                  'Authentic catering services',
                  'Close attention to presentation',
                  'Coordinated event execution',
                  'Commitment to guest satisfaction',
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2.5 text-sm text-[#252020]/90">
                    <Check className="h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#541B2B] px-6 py-3 text-xs font-semibold tracking-wider text-[#FFF9F0] uppercase transition-colors hover:bg-[#3B101C]"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Why Choose Us Pillars */}
          <div className="mt-20 border-t border-[#EDE2D2] pt-16">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#541B2B] uppercase">
                Our Promise
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold text-[#252020] sm:text-4xl">
                Why Choose Gulshan Decorators &amp; Caterers?
              </h3>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_CHOOSE_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="rounded-sm border border-[#EDE2D2] bg-[#EDE2D2]/30 p-6"
                >
                  <span className="font-display text-2xl font-semibold text-[#C9A45C]">
                    {pillar.number}
                  </span>
                  <h4 className="mt-3 font-display text-2xl font-semibold text-[#541B2B]">
                    {pillar.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#252020]/80">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Showcase */}
      <section className="border-y border-[#EDE2D2] bg-[#EDE2D2]/35 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#541B2B] uppercase">
                Our Services
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#252020] sm:text-4xl lg:text-5xl">
                Thoughtful Design &amp; Catering for Every Occasion
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-sm border border-[#541B2B] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#541B2B] uppercase whitespace-nowrap transition-colors hover:bg-[#541B2B] hover:text-[#FFF9F0] md:self-auto"
            >
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-12">
            <ServicesGrid onBookService={onSelectServiceForBooking} />
          </div>
        </div>
      </section>

      {/* 4. Special Catering Showcase */}
      <CateringShowcase />

      {/* 5. Our Events Editorial Preview */}
      <section className="bg-[#FFF9F0] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#541B2B] uppercase">
                Event Experiences
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#252020] sm:text-4xl lg:text-5xl">
                Every Detail Matters. Every Moment Counts.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/events')}
              className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-sm border border-[#541B2B] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#541B2B] uppercase whitespace-nowrap transition-colors hover:bg-[#541B2B] hover:text-[#FFF9F0] md:self-auto"
            >
              <span>Explore Event Experiences</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {EVENT_EXPERIENCES.map((exp) => (
              <article
                key={exp.id}
                className="group overflow-hidden rounded-sm border border-[#EDE2D2] bg-[#FFF9F0]"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <SafeImage
                    src={exp.image}
                    alt={exp.imageAlt}
                    loading="lazy"
                    fallbackTitle={exp.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-medium text-[#541B2B]/80">{exp.kicker}</p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#252020]">
                    {exp.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#252020]/75">
                    {exp.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Gallery Portfolio Preview */}
      <section className="border-t border-[#EDE2D2] bg-[#EDE2D2]/30 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#541B2B] uppercase">
              Visual Portfolio
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#252020] sm:text-4xl lg:text-5xl">
              Curated Decor &amp; Catering Concepts
            </h2>
            <p className="mt-3 text-sm text-[#252020]/75">
              Sample showcase concepts illustrating stage proportions, floral styling, and buffet
              presentation. Contact us to view specific venue options in Karachi.
            </p>
          </div>

          <GallerySection
            limit={6}
            showAllFilters={true}
            onViewFullGallery={() => onNavigate('/gallery')}
          />
        </div>
      </section>

      {/* 7. Video Showcase Preview */}
      <section className="border-t border-[#EDE2D2] bg-[#FFF9F0] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#541B2B] uppercase">
              Video Gallery
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#252020] sm:text-4xl lg:text-5xl">
              Experience the Celebrations
            </h2>
            <p className="mt-3 text-sm text-[#252020]/75">
              Preview decoration concepts, Mehndi setups, Walima staging, and catering displays.
            </p>
          </div>

          <VideoSection
            limit={3}
            allowManagement={false}
            onViewAllVideos={() => onNavigate('/videos')}
          />
        </div>
      </section>

      {/* 8. Verified Reviews & Client Transparency */}
      <TestimonialsSection />

      {/* 9. Event Booking / Quotation Form */}
      <section id="booking-quote" className="bg-[#FFF9F0] py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#541B2B] uppercase">
              Request a Consultation
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#252020] sm:text-4xl lg:text-5xl">
              Request Your Event Quotation
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#252020]/80 sm:text-base">
              Share your event date, expected guest count, and requirements below to generate an
              instant WhatsApp enquiry directly to our Gulshan-e-Iqbal team.
            </p>
          </div>

          <div className="mt-10">
            <BookingForm />
          </div>
        </div>
      </section>

      {/* 10. FAQ Section */}
      <section className="border-t border-[#EDE2D2] bg-[#EDE2D2]/25 py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#541B2B] uppercase">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#252020] sm:text-4xl">
              Planning &amp; Booking Questions
            </h2>
          </div>

          <div className="mt-10">
            <FaqAccordion />
          </div>
        </div>
      </section>
    </div>
  );
}
